import React from 'react';
import Link from 'next/link';
import { useUser } from '@/hooks/useUser';

const CONTENT_TYPES = [
  {
    type: 'blog',
    label: '블로그 포스트',
    desc: 'SEO 최적화 블로그 글',
    icon: '📝',
    path: '/generator/blog'
  },
  {
    type: 'social',
    label: '소셜 미디어',
    desc: '매력적인 캡션 생성',
    icon: '📱',
    path: '/generator/social'
  },
  {
    type: 'email',
    label: '이메일 템플릿',
    desc: '마케팅 이메일 작성',
    icon: '📧',
    path: '/generator/email'
  },
  {
    type: 'product',
    label: '상품 설명',
    desc: '설득력 있는 상품 소개',
    icon: '🛍️',
    path: '/generator/product'
  },
];

export default function ContentTypeQuickButtons() {
  const { isPremium } = useUser();

  return (
    <div>
      <h2 style={{marginBottom:24, fontSize:'1.5rem'}}>콘텐츠 생성하기</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(250px, 1fr))', gap:20}}>
        {CONTENT_TYPES.map((content) => (
          <Link key={content.type} href={content.path} style={{textDecoration:'none'}}>
            <div style={{
              padding:24,
              border:'2px solid #f0f0f0',
              borderRadius:16,
              background:'white',
              cursor:'pointer',
              transition:'all 0.2s',
              height:'100%'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#0052d6';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,82,214,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#f0f0f0';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{fontSize:'2rem', marginBottom:12}}>{content.icon}</div>
              <h3 style={{marginBottom:8, fontSize:'1.1rem', fontWeight:'bold', color:'#333'}}>
                {content.label}
              </h3>
              <p style={{color:'#666', fontSize:'0.9rem'}}>
                {content.desc}
              </p>
              {!isPremium() && content.type !== 'blog' && (
                <div style={{
                  marginTop:12,
                  padding:'4px 8px',
                  background:'#fff3cd',
                  color:'#856404',
                  borderRadius:4,
                  fontSize:'0.8rem',
                  display:'inline-block'
                }}>
                  프리미엄 기능
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}







