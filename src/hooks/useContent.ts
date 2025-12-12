import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { ContentHistory, ContentType, UsageLimit } from '@/types/content';
import { useAuth } from './useAuth';
import { useUser } from './useUser';

export function useContentHistory() {
  const { user } = useAuth();
  const { isPremium, getPlanLimits } = useUser();
  const [contentHistory, setContentHistory] = useState<ContentHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setContentHistory([]);
      setLoading(false);
      return;
    }

    fetchContentHistory();
  }, [user]);

  const fetchContentHistory = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('content_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching content history:', error);
        return;
      }

      // 프리미엄 사용자가 아니면 최근 10개만 표시
      const limits = getPlanLimits();
      const filteredData = isPremium()
        ? data
        : data?.slice(0, limits.historyLimit) || [];

      setContentHistory(filteredData || []);
    } catch (error) {
      console.error('Error fetching content history:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveContent = async (
    contentType: ContentType,
    generatedContent: string,
    inputData?: any,
    title?: string
  ) => {
    if (!user) return { error: 'Not authenticated' };

    const { data, error } = await supabase
      .from('content_history')
      .insert({
        user_id: user.id,
        content_type: contentType,
        title,
        input_data: inputData,
        generated_content: generatedContent,
      })
      .select()
      .single();

    if (!error && data) {
      setContentHistory(prev => [data, ...prev]);
      // 사용량 업데이트
      await updateUsage(contentType);
    }

    return { data, error };
  };

  const updateUsage = async (contentType: ContentType) => {
    if (!user) return;

    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const periodStartStr = `${year}-${month}-01T00:00:00.000Z`;

    console.log('updateUsage - user:', user.id, 'type:', contentType);
    console.log('updateUsage - periodStartStr:', periodStartStr);

    const { data, error } = await supabase
      .from('usage_limits')
      .upsert({
        user_id: user.id,
        content_type: contentType,
        period_start: periodStartStr,
        updated_at: now.toISOString(),
      }, {
        onConflict: 'user_id,content_type,period_start'
      })
      .select()
      .single();

    if (!error && data) {
      console.log('updateUsage - upsert 성공, increment 호출');
      // 카운트 증가
      const { error: rpcError } = await supabase.rpc('increment_usage_count', {
        user_id: user.id,
        content_type: contentType,
        period_start: periodStartStr,
      });
      if (rpcError) {
        console.error('updateUsage - increment error:', rpcError);
      } else {
        console.log('updateUsage - increment 성공');
      }
    } else {
      console.error('updateUsage - upsert error:', error);
    }
  };

  const getUsageStats = async () => {
    if (!user) return {};

    const now = new Date();
    // 이번 달 시작일 계산 (YYYY-MM-01 형식)
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const periodStartStr = `${year}-${month}-01`;

    console.log('getUsageStats - user:', user.id);
    console.log('getUsageStats - periodStartStr:', periodStartStr);

    // content_history에서 실제 사용량 계산 (더 정확함)
    const { data: historyData, error: historyError } = await supabase
      .from('content_history')
      .select('content_type')
      .eq('user_id', user.id)
      .gte('created_at', `${periodStartStr}T00:00:00.000Z`);

    if (historyError) {
      console.error('Error fetching content history:', historyError);
    }

    // 실제 사용량 계산
    const actualStats: Record<ContentType, number> = {
      blog: 0,
      social: 0,
      email: 0,
      product: 0,
    };

    historyData?.forEach((item) => {
      actualStats[item.content_type]++;
    });

    console.log('getUsageStats - actualStats:', actualStats);

    // usage_limits 테이블 동기화 (옵션)
    for (const [contentType, count] of Object.entries(actualStats)) {
      await supabase
        .from('usage_limits')
        .upsert({
          user_id: user.id,
          content_type: contentType as ContentType,
          count: count,
          period_start: `${periodStartStr}T00:00:00.000Z`,
          updated_at: now.toISOString(),
        }, {
          onConflict: 'user_id,content_type,period_start'
        });
    }

    return actualStats;
  };

  const canGenerateContent = async (contentType: ContentType) => {
    const limits = getPlanLimits();
    if (limits.contentGenerationLimit === -1) return true; // 무제한

    // 실제 사용량 확인 - 각 타입별로 확인
    const stats = await getUsageStats();
    const typeUsage = stats[contentType] || 0;

    return typeUsage < limits.contentGenerationLimit;
  };

  return {
    contentHistory,
    loading,
    saveContent,
    fetchContentHistory,
    getUsageStats,
    canGenerateContent: (contentType: ContentType) => canGenerateContent(contentType),
  };
}







