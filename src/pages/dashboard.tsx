import DashboardLayout from '@/layouts/DashboardLayout';
import DashboardGreeting from '@/components/DashboardGreeting';
import ProgressBar from '@/components/ProgressBar';
import RecentContentList from '@/components/RecentContentList';
import ContentTypeQuickButtons from '@/components/ContentTypeQuickButtons';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <DashboardLayout>
        <div style={{textAlign:'center', padding:40}}>로딩 중...</div>
      </DashboardLayout>
    );
  }

  if (!user) {
    return null; // 리다이렉트 중
  }

  return (
    <DashboardLayout>
      <div style={{maxWidth:1200, margin:'0 auto', padding:'2rem'}}>
        <DashboardGreeting />

        {/* OpenAI API 키 경고 */}
        {(!process.env.OPENAI_API_KEY || !process.env.OPENAI_API_KEY.startsWith('sk-')) && (
          <div style={{
            backgroundColor: '#f8d7da',
            border: '1px solid #f5c6cb',
            borderRadius: 8,
            padding: '16px',
            marginBottom: 24,
            color: '#721c24'
          }}>
            <h3 style={{margin: '0 0 8px 0', fontSize: '1.1rem'}}>🚫 OpenAI API 키 설정 필요</h3>
            <p style={{margin: 0, fontSize: '0.9rem'}}>
              콘텐츠 생성 기능을 사용하려면 <strong>실제 OpenAI API 키</strong>가 반드시 필요합니다.
              <br />
              프로젝트 루트의 <code>.env.local</code> 파일을 열어서 다음과 같이 설정해주세요:
              <br />
              <code style={{backgroundColor: '#f8f9fa', padding: '2px 4px', borderRadius: 3}}>OPENAI_API_KEY=sk-your-actual-openai-api-key</code>
              <br />
              <br />
              🔗 <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" style={{color: '#dc3545', textDecoration: 'underline'}}>
                OpenAI Platform에서 API 키 발급받기
              </a>
              <br />
              <br />
              <strong>API 키를 설정하기 전까지는 콘텐츠 생성이 불가능합니다.</strong>
            </p>
          </div>
        )}

        <section style={{marginBottom:40}}>
          <h2 style={{marginBottom:20, fontSize:'1.3rem'}}>이번달 생성 현황</h2>
          <ProgressBar />
        </section>
        <section style={{marginBottom:40}}>
          <h2 style={{marginBottom:20, fontSize:'1.3rem'}}>최근 생성한 콘텐츠</h2>
          <RecentContentList />
        </section>
        <ContentTypeQuickButtons />
      </div>
    </DashboardLayout>
  );
}
