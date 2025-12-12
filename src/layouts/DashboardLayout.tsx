import React from 'react';
import Header from '@/components/Header';

export default function DashboardLayout({children}:{children:React.ReactNode}){
  return (
    <div>
      <Header />
      <main style={{padding:'2rem 0', minHeight:'85vh'}}>{children}</main>
    </div>
  );
}
