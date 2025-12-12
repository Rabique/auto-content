import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useContentHistory } from '@/hooks/useContent';
import { useUser } from '@/hooks/useUser';

export default function BlogForm() {
  const [title, setTitle] = useState('');
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState('professional');
  const [length, setLength] = useState('medium');
  const [loading, setLoading] = useState(false);
  const [canGenerate, setCanGenerate] = useState(true);
  const { saveContent, canGenerateContent } = useContentHistory();
  const { isPremium } = useUser();
  const router = useRouter();

  useEffect(() => {
    const checkGenerationLimit = async () => {
      const canGen = await canGenerateContent('blog');
      setCanGenerate(canGen);
    };
    checkGenerationLimit();
  }, [canGenerateContent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const canGenerate = await canGenerateContent('blog');
    if (!canGenerate) {
      alert('생성 한도를 초과했습니다. 프리미엄으로 업그레이드해주세요.');
      router.push('/upgrade');
      return;
    }

    setLoading(true);
    try {
      const params = {
        title,
        keywords: keywords.split(',').map(k => k.trim()),
        tone,
        length: length as 'short' | 'medium' | 'long'
      };
      const response = await fetch('/api/generate/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '글 생성에 실패했습니다.');
      const generatedContent = data.content;

      await saveContent('blog', generatedContent, {
        title,
        keywords: keywords.split(',').map(k => k.trim()),
        tone,
        length
      }, title);

      router.push('/result/blog');
    } catch (error: any) {
      alert(error.message || '콘텐츠 생성 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth:600, margin:'0 auto'}}>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>블로그 제목</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="예: Next.js로 시작하는 웹 개발"
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
          required
        />
      </div>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>키워드 (쉼표로 구분)</label>
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="예: Next.js, React, 웹개발, 튜토리얼"
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
          required
        />
      </div>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>톤 & 스타일</label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
        >
          <option value="professional">전문적</option>
          <option value="casual">친근한</option>
          <option value="educational">교육적</option>
          <option value="persuasive">설득력 있는</option>
        </select>
      </div>
      <div style={{marginBottom:30}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>글 길이</label>
        <select
          value={length}
          onChange={(e) => setLength(e.target.value)}
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
        >
          <option value="short">짧게 (800자)</option>
          <option value="medium">보통 (1500자)</option>
          <option value="long">길게 (2500자)</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading || (!isPremium() && !canGenerate) || !title.trim()}
        style={{
          width:'100%',
          padding:16,
          background: (loading || (!isPremium() && !canGenerate) || !title.trim()) ? '#ccc' : '#0052d6',
          color:'white',
          border:'none',
          borderRadius:8,
          fontSize:18,
          fontWeight:'bold',
          cursor: (loading || (!isPremium() && !canGenerate) || !title.trim()) ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? '생성 중...' : '블로그 포스트 생성하기'}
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







