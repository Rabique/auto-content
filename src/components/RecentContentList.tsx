import React from 'react';
import { useContentHistory } from '@/hooks/useContent';
import type { ContentHistory } from '@/types/content';

const CONTENT_TYPE_LABELS = {
  blog: '블로그',
  social: '소셜',
  email: '이메일',
  product: '상품',
};

export default function RecentContentList() {
  const { contentHistory, loading } = useContentHistory();

  if (loading) {
    return <div>로딩 중...</div>;
  }

  if (contentHistory.length === 0) {
    return (
      <div style={{textAlign:'center', padding:40, color:'#888'}}>
        아직 생성한 콘텐츠가 없습니다.
      </div>
    );
  }

  return (
    <div style={{display:'grid', gap:16}}>
      {contentHistory.slice(0, 5).map((content: ContentHistory) => (
        <div key={content.id} style={{
          padding:20,
          border:'1px solid #e0e0e0',
          borderRadius:12,
          background:'white'
        }}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
            <span style={{
              background:'#f0f4ff',
              color:'#0052d6',
              padding:'4px 12px',
              borderRadius:16,
              fontSize:'0.8rem',
              fontWeight:'bold'
            }}>
              {CONTENT_TYPE_LABELS[content.content_type]}
            </span>
            <span style={{fontSize:'0.8rem', color:'#888'}}>
              {new Date(content.created_at).toLocaleDateString('ko-KR')}
            </span>
          </div>
          {content.title && (
            <h3 style={{marginBottom:8, fontSize:'1.1rem', fontWeight:'bold'}}>
              {content.title}
            </h3>
          )}
          <p style={{
            color:'#666',
            lineHeight:1.5,
            display:'-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow:'hidden'
          }}>
            {content.generated_content}
          </p>
        </div>
      ))}
    </div>
  );
}







