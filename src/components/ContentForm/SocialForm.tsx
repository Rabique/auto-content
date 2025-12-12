import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useContentHistory } from '@/hooks/useContent';
import { useUser } from '@/hooks/useUser';

export default function SocialForm() {
  const [topic, setTopic] = useState('');
  const [mood, setMood] = useState('positive');
  const [platform, setPlatform] = useState('instagram');
  const [loading, setLoading] = useState(false);
  const [canGenerate, setCanGenerate] = useState(true);
  const { saveContent, canGenerateContent } = useContentHistory();
  const { isPremium } = useUser();
  const router = useRouter();

  useEffect(() => {
    const checkGenerationLimit = async () => {
      const canGen = await canGenerateContent('social');
      setCanGenerate(canGen);
    };
    checkGenerationLimit();
  }, [canGenerateContent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const canGen = await canGenerateContent('social');
    if (!canGen) {
      alert('생성 한도를 초과했습니다. 프리미엄으로 업그레이드해주세요.');
      router.push('/upgrade');
      return;
    }
    setLoading(true);
    try {
      const params = {
        topic,
        mood,
        platform,
      };
      const response = await fetch('/api/generate/social', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '소셜 캡션 생성 실패');
      const generatedContent = data.content;
      await saveContent('social', generatedContent, { topic, mood, platform });
      router.push('/result/social');
    } catch (error: any) {
      alert(error.message || '콘텐츠 생성 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth:600, margin:'0 auto'}}>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>주제</label>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="예: 새로운 제품 출시, 회사 이벤트"
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
          required
        />
      </div>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>분위기</label>
        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
        >
          <option value="positive">긍정적</option>
          <option value="excited">흥미진진</option>
          <option value="professional">전문적</option>
          <option value="funny">재미있게</option>
        </select>
      </div>
      <div style={{marginBottom:30}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>플랫폼</label>
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
        >
          <option value="instagram">Instagram</option>
          <option value="twitter">Twitter</option>
          <option value="facebook">Facebook</option>
          <option value="linkedin">LinkedIn</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading || (!isPremium() && !canGenerate) || !topic.trim()}
        style={{
          width:'100%',
          padding:16,
          background: (loading || (!isPremium() && !canGenerate) || !topic.trim()) ? '#ccc' : '#0052d6',
          color:'white',
          border:'none',
          borderRadius:8,
          fontSize:18,
          fontWeight:'bold',
          cursor: (loading || (!isPremium() && !canGenerate) || !topic.trim()) ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? '생성 중...' : '소셜 미디어 캡션 생성하기'}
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







