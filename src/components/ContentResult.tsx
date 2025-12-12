import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import type { ContentType } from '@/types/content';
import { useContentHistory } from '@/hooks/useContent';

interface ContentResultProps {
  type: ContentType;
}

export default function ContentResult({ type }: ContentResultProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const { contentHistory } = useContentHistory();
  const router = useRouter();

  useEffect(() => {
    // 최근 생성된 콘텐츠 중 해당 타입의 것을 찾아서 표시
    const recentContent = contentHistory.find(item => item.content_type === type);
    if (recentContent) {
      setContent(recentContent.generated_content);
    } else {
      setContent('생성된 콘텐츠를 찾을 수 없습니다.');
    }
    setLoading(false);
  }, [contentHistory, type]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      alert('복사되었습니다!');
    } catch (err) {
      console.error('복사 실패:', err);
    }
  };

  const handleRegenerate = () => {
    // 해당 타입의 생성 페이지로 이동
    const routeMap = {
      blog: '/generator/blog',
      social: '/generator/social',
      email: '/generator/email',
      product: '/generator/product'
    };
    router.push(routeMap[type] || '/dashboard');
  };

  const handleEdit = () => {
    // 편집 모드 전환
    alert('편집 기능이 곧 추가됩니다!');
  };

  const handleSave = () => {
    // 히스토리에 저장 (이미 저장됨)
    alert('히스토리에 저장되었습니다!');
    router.push('/dashboard');
  };

  if (loading) {
    return (
      <div style={{maxWidth:800, margin:'0 auto', textAlign:'center', padding:60}}>
        <div>콘텐츠를 불러오는 중...</div>
      </div>
    );
  }

  return (
    <div style={{maxWidth:800, margin:'0 auto'}}>
      <h1 style={{textAlign:'center', marginBottom:32}}>
        {type === 'blog' && '블로그 포스트'}
        {type === 'social' && '소셜 미디어 캡션'}
        {type === 'email' && '이메일 템플릿'}
        {type === 'product' && '상품 설명'}
        {' 생성 완료!'}
      </h1>

      <div style={{
        background:'white',
        border:'1px solid #e0e0e0',
        borderRadius:12,
        padding:32,
        marginBottom:32,
        whiteSpace:'pre-wrap',
        lineHeight:1.6,
        fontSize:'1.1rem',
        minHeight:200
      }}>
        {content}
      </div>

      <div style={{display:'flex', gap:16, flexWrap:'wrap', justifyContent:'center'}}>
        <button
          onClick={handleCopy}
          style={{
            padding:'12px 24px',
            background:'#f8f9fa',
            border:'1px solid #ddd',
            borderRadius:8,
            cursor:'pointer',
            fontSize:16
          }}
        >
          📋 복사하기
        </button>

        <button
          onClick={handleRegenerate}
          style={{
            padding:'12px 24px',
            background:'#0052d6',
            color:'white',
            border:'none',
            borderRadius:8,
            cursor:'pointer',
            fontSize:16
          }}
        >
          🔄 다시 생성하기
        </button>

        <button
          onClick={handleEdit}
          style={{
            padding:'12px 24px',
            background:'#28a745',
            color:'white',
            border:'none',
            borderRadius:8,
            cursor:'pointer',
            fontSize:16
          }}
        >
          ✏️ 편집하기
        </button>

        <button
          onClick={handleSave}
          style={{
            padding:'12px 24px',
            background:'#ffc107',
            color:'#333',
            border:'none',
            borderRadius:8,
            cursor:'pointer',
            fontSize:16,
            fontWeight:'bold'
          }}
        >
          💾 히스토리에 저장
        </button>
      </div>

      <div style={{textAlign:'center', marginTop:32}}>
        <button
          onClick={() => router.push('/dashboard')}
          style={{
            padding:'12px 24px',
            background:'transparent',
            color:'#0052d6',
            border:'1px solid #0052d6',
            borderRadius:8,
            cursor:'pointer',
            fontSize:16,
            textDecoration:'none'
          }}
        >
          대시보드로 돌아가기
        </button>
      </div>
    </div>
  );
}






