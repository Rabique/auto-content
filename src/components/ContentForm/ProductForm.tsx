import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useContentHistory } from '@/hooks/useContent';
import { useUser } from '@/hooks/useUser';

export default function ProductForm() {
  const [productName, setProductName] = useState('');
  const [features, setFeatures] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [tone, setTone] = useState('persuasive');
  const [loading, setLoading] = useState(false);
  const [canGenerate, setCanGenerate] = useState(true);
  const { saveContent, canGenerateContent } = useContentHistory();
  const { isPremium } = useUser();
  const router = useRouter();

  useEffect(() => {
    const checkGenerationLimit = async () => {
      const canGen = await canGenerateContent('product');
      setCanGenerate(canGen);
    };
    checkGenerationLimit();
  }, [canGenerateContent]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const canGen = await canGenerateContent('product');
    if (!canGen) {
      alert('생성 한도를 초과했습니다. 프리미엄으로 업그레이드해주세요.');
      router.push('/upgrade');
      return;
    }
    setLoading(true);
    try {
      const params = {
        productName,
        features: features.split(',').map(f => f.trim()),
        targetAudience,
        tone,
      };
      const response = await fetch('/api/generate/product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '상품 설명문 생성 실패');
      const generatedContent = data.content;
      await saveContent('product', generatedContent, { productName, features: features.split(',').map(f => f.trim()), targetAudience, tone });
      router.push('/result/product');
    } catch (error: any) {
      alert(error.message || '콘텐츠 생성 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{maxWidth:600, margin:'0 auto'}}>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>상품명</label>
        <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)}
          placeholder="예: 스마트 워치 Pro, 프리미엄 헤드폰"
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}} required />
      </div>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>주요 특징 (쉼표로 구분)</label>
        <input type="text" value={features} onChange={(e) => setFeatures(e.target.value)}
          placeholder="예: 고화질 디스플레이, 긴 배터리 수명, 방수 기능"
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}} required />
      </div>
      <div style={{marginBottom:20}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>타겟 고객</label>
        <input type="text" value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)}
          placeholder="예: 젊은 직장인, 피트니스 매니아"
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}} />
      </div>
      <div style={{marginBottom:30}}>
        <label style={{display:'block', marginBottom:8, fontWeight:'bold'}}>톤 & 스타일</label>
        <select value={tone} onChange={(e) => setTone(e.target.value)}
          style={{width:'100%', padding:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}>
          <option value="persuasive">설득력 있는</option>
          <option value="informative">정보 제공형</option>
          <option value="enthusiastic">열정적인</option>
          <option value="professional">전문적</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading || (!isPremium() && !canGenerate) || !productName.trim()}
        style={{
          width:'100%',
          padding:16,
          background: (loading || (!isPremium() && !canGenerate) || !productName.trim()) ? '#ccc' : '#0052d6',
          color:'white',
          border:'none',
          borderRadius:8,
          fontSize:18,
          fontWeight:'bold',
          cursor: (loading || (!isPremium() && !canGenerate) || !productName.trim()) ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? '생성 중...' : '상품 설명문 생성하기'}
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







