import MainLayout from '@/layouts/MainLayout';
import Header from '@/components/Header';
import PricingTable from '@/components/PricingTable';
import Testimonials from '@/components/Testimonials';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/router';
import Image from 'next/image';
import React, { useEffect } from 'react';

const FEATURE_ICONS = [
  '/feature-blog.svg',
  '/feature-social.svg',
  '/feature-email.svg',
  '/feature-product.svg',
]

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <MainLayout>
      <div style={{
        backgroundImage: 'url(/bikini.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        position: 'relative'
      }}>
        {/* 오버레이로 텍스트 가독성 향상 */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.3)',
          zIndex: 1
        }} />

        {/* 콘텐츠는 오버레이 위에 */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Header />
          <section style={{textAlign:'center', margin:'3.5rem 0 2.5rem 0', padding: '2rem'}}>
            <h1 style={{
              fontSize:'2.6rem',
              fontWeight:700,
              letterSpacing:-1,
              color:'white',
              textShadow: '2px 2px 4px rgba(0,0,0,0.7)'
            }}>
              {user ? '환영합니다!' : 'AI로 콘텐츠를 자동 생성 하세요'}
            </h1>
            <p style={{
              fontSize:'1.18rem',
              color:'white',
              marginTop:8,
              textShadow: '1px 1px 2px rgba(0,0,0,0.7)'
            }}>
              {user ? '콘텐츠 생성을 시작해보세요' : '블로그, 소셜, 이메일, 상품설명까지 한번에!'}
            </p>
            {user && (
              <div style={{marginTop:20}}>
                <button
                  onClick={() => router.push('/dashboard')}
                  style={{
                    padding:'12px 24px',
                    background:'rgba(0, 82, 214, 0.9)',
                    color:'white',
                    border:'2px solid white',
                    borderRadius:8,
                    fontSize:16,
                    fontWeight:'bold',
                    cursor:'pointer',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(0, 82, 214, 1)';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(0, 82, 214, 0.9)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  대시보드로 이동하기
                </button>
              </div>
            )}
          </section>

          {/* 기능 소개 카드 네 개 */}
          <section style={{
            display:'flex',
            gap:34,
            justifyContent:'center',
            flexWrap:'wrap',
            margin:'2.5rem 0 4rem 0',
            padding: '0 2rem',
            position: 'relative',
            zIndex: 2
          }}>
            <FeatureCard icon={FEATURE_ICONS[0]} title="블로그 자동 생성" desc="주제, 키워드 입력만 하면 AI가 블로그를 완성!" />
            <FeatureCard icon={FEATURE_ICONS[1]} title="소셜미디어 캡션 생성" desc="트렌디한 문구와 스타일 AI 추천!" />
            <FeatureCard icon={FEATURE_ICONS[2]} title="이메일 자동 작성" desc="목적과 타겟에 맞춘 마케팅 이메일을 AI가!" />
            <FeatureCard icon={FEATURE_ICONS[3]} title="상품설명문 생성" desc="빠르고 기발한 상품 설명을 AI가 뚝딱!" />
          </section>

        </div>
      </div>

      <PricingTable />
      <Testimonials />
    </MainLayout>);
}

function FeatureCard({icon, title, desc}:{icon:string, title:string, desc:string}) {
  const { user } = useAuth();
  const router = useRouter();

  const getRoute = (title: string) => {
    if (title.includes('블로그')) return '/generator/blog';
    if (title.includes('소셜')) return '/generator/social';
    if (title.includes('이메일')) return '/generator/email';
    if (title.includes('상품')) return '/generator/product';
    return '/dashboard';
  };

  const handleClick = () => {
    if (!user) {
      router.push('/login');
      return;
    }
    router.push(getRoute(title));
  };

  return (
    <div
      onClick={handleClick}
      style={{
        borderRadius:18,
        background:'linear-gradient(120deg,#eaf2fe 55%,#f6fbfe 100%)',
        boxShadow:'0 5px 20px #2156f613',
        padding:28,
        width:260,
        minHeight:200,
        display:'flex',
        flexDirection:'column',
        alignItems:'center',
        transition:'all .17s',
        border:'2px solid #eaeaf6',
        cursor: user ? 'pointer' : 'pointer',
        position:'relative'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 25px #2156f620';
        e.currentTarget.style.borderColor = '#0052d6';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 5px 20px #2156f613';
        e.currentTarget.style.borderColor = '#eaeaf6';
      }}
    >
      <Image src={icon} alt="icon" width={54} height={54} style={{marginBottom:12}} />
      <h3 style={{marginBottom:8, fontWeight:'bold', color:'#2656ea', fontSize:'1.1rem'}}>{title}</h3>
      <p style={{color:'#777', fontSize:'.97rem', textAlign:'center'}}>{desc}</p>

      {!user && (
        <div style={{
          position:'absolute',
          bottom:12,
          right:12,
          background:'#0052d6',
          color:'white',
          padding:'4px 8px',
          borderRadius:12,
          fontSize:'0.75rem',
          fontWeight:'bold'
        }}>
          로그인 필요
        </div>
      )}

      {user && (
        <div style={{
          position:'absolute',
          bottom:12,
          right:12,
          background:'#28a745',
          color:'white',
          padding:'4px 8px',
          borderRadius:12,
          fontSize:'0.75rem',
          fontWeight:'bold'
        }}>
          바로 생성
        </div>
      )}
    </div>
  );
}
