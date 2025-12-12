import React, { useEffect, useState, useCallback } from 'react';
import { useContentHistory } from '@/hooks/useContent';
import { useUser } from '@/hooks/useUser';
import { useAuth } from '@/hooks/useAuth';

const CONTENT_LABELS: Record<string, string> = {
  blog: '블로그',
  social: '소셜미디어',
  email: '이메일',
  product: '상품',
};

export default function ProgressBar() {
  const { getUsageStats } = useContentHistory();
  const { getPlanLimits } = useUser();
  const { user } = useAuth();
  const [usage, setUsage] = useState({ total: 0, limit: 10 });
  const [stats, setStats] = useState<Record<string, number>>({ blog:0, social:0, email:0, product:0 });
  const [planLimit, setPlanLimit] = useState(10);

  const fetchUsage = useCallback(async () => {
    try {
      console.log('ProgressBar - fetchUsage 시작, user:', user?.id);

      if (!user) {
        console.log('ProgressBar - user가 없음');
        return;
      }

      const s = await getUsageStats();
      const limits = getPlanLimits();

      console.log('ProgressBar - 가져온 데이터:', {
        userId: user.id,
        stats: s,
        limits: limits,
        rawStats: JSON.stringify(s),
        totalFromStats: Object.values(s).reduce((sum, count) => sum + count, 0)
      });

      setStats(s);
      setPlanLimit(limits.contentGenerationLimit);
      const totalUsage = Object.values(s).reduce((sum, count) => sum + count, 0);
      setUsage({
        total: totalUsage,
        limit: limits.contentGenerationLimit === -1 ? 100 : limits.contentGenerationLimit
      });

      console.log('ProgressBar - 최종 업데이트:', { totalUsage, limit: limits.contentGenerationLimit });
    } catch (error) {
      console.error('ProgressBar - 사용량 가져오기 오류:', error);
      // 에러 발생 시 기본값 설정
      setStats({ blog: 0, social: 0, email: 0, product: 0 });
      setPlanLimit(10);
      setUsage({ total: 0, limit: 10 });
    }
  }, [user, getUsageStats, getPlanLimits]);

  useEffect(() => {
    if (user) {
      fetchUsage();
    }
  }, [user, fetchUsage]);

  // 실시간 업데이트를 위한 인터벌 (30초마다)
  useEffect(() => {
    if (!user) return;
    const interval = setInterval(fetchUsage, 30000);
    return () => clearInterval(interval);
  }, [user, fetchUsage]);

  const percentage = usage.limit === -1 ? 0 : Math.min((usage.total / usage.limit) * 100, 100);

  // 남은 횟수 스타일 반환
  const remainingStyle = (remaining: number) => {
    if (planLimit === -1) return { color: '#1976d2', fontWeight:'bold' };
    if (remaining <= 0) return { color: '#d32f2f', fontWeight:'bold', animation:'blink 1s step-end infinite alternate' };
    if (remaining <= 3) return { color: '#d32f2f', fontWeight:'bold' };
    if (remaining <= 5) return { color: '#ff9800', fontWeight:'bold' };
    return { color: '#1976d2', fontWeight:'bold' };
  };

  return (
    <div style={{width:'100%', maxWidth:600, margin:'0 auto'}}>
      <div style={{display:'flex', justifyContent:'space-between', marginBottom:8, fontSize:'0.9rem'}}>
        <span>이번달 전체 생성 횟수</span>
        <span>{usage.total}{usage.limit === -1 ? '' : `/${usage.limit}`}</span>
      </div>
      <div style={{
        width:'100%',
        height:12,
        background:'#e0e0e0',
        borderRadius:6,
        overflow:'hidden'
      }}>
        <div style={{
          width:`${percentage}%`,
          height:'100%',
          background: percentage > 80 ? '#ff6b6b' : percentage > 50 ? '#ffa726' : '#4caf50',
          borderRadius:6,
          transition:'width 0.3s ease'
        }} />
      </div>
      {usage.limit !== -1 && (
        <div style={{textAlign:'center', marginTop:8, fontSize:'0.8rem', color:'#666'}}>
          {usage.limit - usage.total > 0 ? `${usage.limit - usage.total}회 남음` : <span style={{color:'#d32f2f', fontWeight:'bold'}}>한도 초과</span>}
        </div>
      )}

      {/* 타입별 상세 테이블 */}
      <div style={{marginTop: 32}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
          <h3 style={{margin: 0, fontSize:'1.1rem'}}>콘텐츠 유형별 생성/남은 횟수</h3>
          <button
            onClick={fetchUsage}
            style={{
              padding: '4px 8px',
              background: '#f5f5f5',
              border: '1px solid #ddd',
              borderRadius: 4,
              cursor: 'pointer',
              fontSize: '0.8rem'
            }}
          >
            🔄 새로고침
          </button>
        </div>
        <table style={{width:'100%', borderCollapse:'collapse', fontSize:'0.98rem'}}>
          <thead>
            <tr style={{background:'#f5f6fa'}}>
              <th style={{padding:8, border:'1px solid #e0e0e0'}}>유형</th>
              <th style={{padding:8, border:'1px solid #e0e0e0'}}>사용</th>
              <th style={{padding:8, border:'1px solid #e0e0e0'}}>총한도</th>
              <th style={{padding:8, border:'1px solid #e0e0e0'}}>남은</th>
            </tr>
          </thead>
          <tbody>
            {['blog', 'social', 'email', 'product'].map(type => {
              const used = stats[type] ?? 0;
              const remaining = planLimit === -1 ? -1 : Math.max(0, planLimit - used);
              const isNearLimit = planLimit !== -1 && remaining <= 3;
              return (
                <tr key={type} style={isNearLimit ? {backgroundColor: '#fff5f5'} : {}}>
                  <td style={{padding:8, border:'1px solid #e0e0e0', textAlign:'center'}}>{CONTENT_LABELS[type] || type}</td>
                  <td style={{padding:8, border:'1px solid #e0e0e0', textAlign:'center'}}>{used}회</td>
                  <td style={{padding:8, border:'1px solid #e0e0e0', textAlign:'center'}}>{planLimit === -1 ? '무제한' : `${planLimit}회`}</td>
                  <td style={{padding:8, border:'1px solid #e0e0e0', textAlign:'center', ...remainingStyle(remaining)}}>
                    {planLimit === -1 ? '무제한' : `${remaining}회`}
                    {planLimit !== -1 && remaining <= 0 && <span style={{marginLeft: 4}}>⚠️</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <style>{`@keyframes blink {
          from{ opacity: 1; } to{ opacity:0.2; }
        }`}</style>
      </div>
    </div>
  );
}







