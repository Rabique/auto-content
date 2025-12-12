import React, { useState } from 'react';
import { useContentHistory } from '@/hooks/useContent';
import type { ContentHistory, ContentType } from '@/types/content';

const CONTENT_TYPE_LABELS = {
  blog: '블로그',
  social: '소셜',
  email: '이메일',
  product: '상품',
};

export default function ContentHistoryTable() {
  const { contentHistory, loading } = useContentHistory();
  const [filter, setFilter] = useState<ContentType | 'all'>('all');

  if (loading) {
    return <div>로딩 중...</div>;
  }

  const filteredHistory = filter === 'all'
    ? contentHistory
    : contentHistory.filter(item => item.content_type === filter);

  const handleCopy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      alert('복사되었습니다!');
    } catch (err) {
      console.error('복사 실패:', err);
    }
  };

  return (
    <div>
      {/* 필터 버튼들 */}
      <div style={{display:'flex', gap:12, marginBottom:24, flexWrap:'wrap'}}>
        <button
          onClick={() => setFilter('all')}
          style={{
            padding:'8px 16px',
            border:'1px solid #ddd',
            borderRadius:20,
            background: filter === 'all' ? '#0052d6' : 'white',
            color: filter === 'all' ? 'white' : '#333',
            cursor:'pointer',
            fontSize:'0.9rem'
          }}
        >
          전체
        </button>
        {(Object.keys(CONTENT_TYPE_LABELS) as ContentType[]).map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              padding:'8px 16px',
              border:'1px solid #ddd',
              borderRadius:20,
              background: filter === type ? '#0052d6' : 'white',
              color: filter === type ? 'white' : '#333',
              cursor:'pointer',
              fontSize:'0.9rem'
            }}
          >
            {CONTENT_TYPE_LABELS[type]}
          </button>
        ))}
      </div>

      {/* 콘텐츠 목록 */}
      {filteredHistory.length === 0 ? (
        <div style={{textAlign:'center', padding:40, color:'#888'}}>
          {filter === 'all' ? '생성한 콘텐츠가 없습니다.' : `${CONTENT_TYPE_LABELS[filter]} 콘텐츠가 없습니다.`}
        </div>
      ) : (
        <div style={{display:'grid', gap:16}}>
          {filteredHistory.map((content: ContentHistory) => (
            <div key={content.id} style={{
              padding:24,
              border:'1px solid #e0e0e0',
              borderRadius:12,
              background:'white'
            }}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
                <div style={{display:'flex', alignItems:'center', gap:12}}>
                  <span style={{
                    background:'#f0f4ff',
                    color:'#0052d6',
                    padding:'6px 12px',
                    borderRadius:16,
                    fontSize:'0.85rem',
                    fontWeight:'bold'
                  }}>
                    {CONTENT_TYPE_LABELS[content.content_type]}
                  </span>
                  <span style={{fontSize:'0.9rem', color:'#888'}}>
                    {new Date(content.created_at).toLocaleString('ko-KR')}
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(content.generated_content)}
                  style={{
                    padding:'6px 12px',
                    background:'#f8f9fa',
                    border:'1px solid #ddd',
                    borderRadius:6,
                    cursor:'pointer',
                    fontSize:'0.85rem'
                  }}
                >
                  복사
                </button>
              </div>

              {content.title && (
                <h3 style={{marginBottom:12, fontSize:'1.1rem', fontWeight:'bold'}}>
                  {content.title}
                </h3>
              )}

              <div style={{
                color:'#555',
                lineHeight:1.6,
                whiteSpace:'pre-wrap',
                maxHeight:200,
                overflow:'hidden',
                textOverflow:'ellipsis'
              }}>
                {content.generated_content}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}







