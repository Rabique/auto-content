import React from 'react';
import Footer from '@/components/Footer';

export default function MainLayout({children}:{children:React.ReactNode}){
  return (
    <div style={{minHeight:'100vh', background:'#f5f6fa'}}>
      {children}
      <Footer />
    </div>
  );
}
