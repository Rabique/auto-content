import React from 'react';

export default function AuthLayout({children}:{children:React.ReactNode}){
  return (
    <div style={{display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'100vh', background:'#f8f9fc'}}>
      <div style={{width:360, background:'#fff', borderRadius:12, boxShadow:'0 2px 8px #0001', padding:40}}>
        {children}
      </div>
    </div>
  );
}
