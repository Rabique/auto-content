import React from 'react';
import { useUser } from '@/hooks/useUser';

export default function DashboardGreeting() {
  const { profile, isPremium } = useUser();

  return (
    <div style={{marginBottom:32}}>
      <h1 style={{fontSize:'2rem', marginBottom:8}}>
        안녕하세요 {profile?.full_name || '사용자'}님! 👋
      </h1>
      <div style={{
        display:'inline-flex',
        alignItems:'center',
        gap:8,
        padding:'8px 16px',
        background: isPremium() ? 'linear-gradient(135deg,#ffd700,#ffb347)' : '#f0f0f0',
        borderRadius:20,
        fontSize:'0.9rem',
        fontWeight:'bold',
        color: isPremium() ? '#333' : '#666'
      }}>
        {isPremium() ? '⭐ 프리미엄' : '🆓 무료'} 플랜
      </div>
    </div>
  );
}







