import React from 'react';
import DashboardLayout from './DashboardLayout';

export default function GeneratorLayout({children}:{children:React.ReactNode}){
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}
