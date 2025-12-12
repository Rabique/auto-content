import MainLayout from '@/layouts/MainLayout';
import UpgradeInfo from '@/components/UpgradeInfo';
import ComparePlanTable from '@/components/ComparePlanTable';
import { useUser } from '@/hooks/useUser';
import { useRouter } from 'next/router';
import React, { useState } from 'react';

export default function Upgrade() {
  const { upgradePlan, isPremium } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const { error } = await upgradePlan('premium');
      if (error) {
        alert('업그레이드 중 오류가 발생했습니다.');
      } else {
        alert('프리미엄 플랜으로 업그레이드되었습니다!');
        router.push('/dashboard');
      }
    } catch (err) {
      alert('업그레이드 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  if (isPremium()) {
    return (
      <MainLayout>
        <div style={{textAlign:'center', padding:60}}>
          <h1>이미 프리미엄 회원입니다!</h1>
          <p>모든 프리미엄 기능을 사용하실 수 있습니다.</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div style={{maxWidth:1000, margin:'0 auto', padding:'2rem'}}>
        <h1 style={{textAlign:'center', marginBottom:40, fontSize:'2rem'}}>플랜 업그레이드</h1>
        <UpgradeInfo />
        <ComparePlanTable />
        <div style={{textAlign:'center', margin:'3rem 0'}}>
          <button
            onClick={handleUpgrade}
            disabled={loading}
            style={{
              fontSize:'1.2rem',
              padding:'1rem 3rem',
              color:'#fff',
              background: loading ? '#ccc' : '#0056d6',
              border:'none',
              borderRadius:12,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight:'bold',
              boxShadow:'0 4px 12px rgba(0,86,214,0.3)',
              transition:'all 0.2s'
            }}
          >
            {loading ? '업그레이드 중...' : '지금 업그레이드하기'}
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
