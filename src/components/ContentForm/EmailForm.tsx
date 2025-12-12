import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useContentHistory } from '@/hooks/useContent';
import { useUser } from '@/hooks/useUser';

export default function EmailForm() {
  const [purpose, setPurpose] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [tone, setTone] = useState('professional');
  const [loading, setLoading] = useState(false);
  const [canGenerate, setCanGenerate] = useState(true);
  const { saveContent, canGenerateContent } = useContentHistory();
  const { isPremium } = useUser();
  const router = useRouter();

  useEffect(() => {
    const checkGenerationLimit = async () => {
      const canGen = await canGenerateContent('email');
      setCanGenerate(canGen);
    };
    checkGenerationLimit();
  }, [canGenerateContent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const canGen = await canGenerateContent('email');
    if (!canGen) {
      alert('생성 한도를 초과했습니다. 프리미엄으로 업그레이드해주세요.');
      router.push('/upgrade');
      return;
    }
    setLoading(true);
    try {
      const params = { purpose, targetAudience, tone }; // 필요시 callToAction 추가
      const response = await fetch('/api/generate/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '이메일 생성에 실패했습니다.');
      const generatedContent = data.content;
      await saveContent('email', generatedContent, { purpose, targetAudience, tone });
      router.push('/result/email');
    } catch (error: any) {
      alert(error.message || '콘텐츠 생성 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth:600, margin:'0 auto'}}>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>이메일 목적</label>
        <input
          type="text"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          placeholder="예: 제품 홍보, 이벤트 초대, 뉴스레터"
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
          required
        />
      </div>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>타겟 고객</label>
        <input
          type="text"
          value={targetAudience}
          onChange={(e) => setTargetAudience(e.target.value)}
          placeholder="예: 20-30대 직장인, 스타트업 창업자"
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
          required
        />
      </div>
      <div style={{marginBottom:30}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>톤 & 스타일</label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
        >
          <option value="professional">전문적</option>
          <option value="friendly">친근한</option>
          <option value="urgent">긴급한</option>
          <option value="persuasive">설득력 있는</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading || (!isPremium() && !canGenerate) || !purpose.trim()}
        style={{
          width:'100%',
          padding:16,
          background: (loading || (!isPremium() && !canGenerate) || !purpose.trim()) ? '#ccc' : '#0052d6',
          color:'white',
          border:'none',
          borderRadius:8,
          fontSize:18,
          fontWeight:'bold',
          cursor: (loading || (!isPremium() && !canGenerate) || !purpose.trim()) ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? '생성 중...' : '이메일 템플릿 생성하기'}
      </button>
      {!isPremium() && (
        <div style={{textAlign:'center', marginTop:16, padding:12, background:'#fff3cd', borderRadius:8}}>
          <p style={{margin:0, color:'#856404'}}>
            무료 플랜에서는 월 10회까지 생성 가능합니다.
            <a href="/upgrade" style={{color:'#0052d6', textDecoration:'underline'}}> 프리미엄 업그레이드</a>
          </p>
        </div>
      )}
    </form>
  );
}







