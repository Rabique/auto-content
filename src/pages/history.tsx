import DashboardLayout from '@/layouts/DashboardLayout';
import ContentHistoryTable from '@/components/ContentHistoryTable';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';

export default function History() {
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
    return null;
  }

  return (
    <DashboardLayout>
      <div style={{maxWidth:1200, margin:'0 auto', padding:'2rem'}}>
        <h1 style={{marginBottom:32, fontSize:'1.8rem'}}>내 콘텐츠 히스토리</h1>
        <ContentHistoryTable />
      </div>
    </DashboardLayout>
  );
}
