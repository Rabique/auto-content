import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';

const PUBLIC_NAV = [
  { href: '/pricing', label: '요금제'},
];

const AUTH_NAV = [
  { href: '/dashboard', label: '대시보드'},
  { href: '/history', label: '히스토리'},
  { href: '/upgrade', label: '업그레이드'},
];

export default function Header(){
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header style={{width:'100%', background:'rgba(255,255,255,0.95)', borderBottom:'1px solid #ececec', padding:'1rem 0', marginBottom:24, boxShadow:'0 1.5px 14px #0052d610'}}>
      <div style={{maxWidth:1200, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <Link href="/" style={{display:'flex',alignItems:'center', gap:12, fontWeight:'bold', fontSize:'1.5rem', color:'#2756e7', textDecoration:'none'}}>
          <Image src="/logo-sample.svg" alt="logo" width={36} height={36} style={{borderRadius:8}} />
          AutoContent
        </Link>
        <nav style={{display:'flex', gap:26, alignItems:'center'}}>
          {(user ? AUTH_NAV : PUBLIC_NAV).map(nav => <NavLink key={nav.href} {...nav} />)}

          {user ? (
            <button
              onClick={handleSignOut}
              style={{
                padding:'0.45rem 1.3rem',
                borderRadius:20,
                color:'#253375',
                fontWeight:520,
                background:'transparent',
                border:'1.5px solid #ddd',
                cursor:'pointer',
                transition:'all .18s'
              }}
              onMouseEnter={e=>e.currentTarget.style.background='#fee'}
              onMouseLeave={e=>e.currentTarget.style.background='transparent'}
            >
              로그아웃
            </button>
          ) : (
            <Link href="/login" style={{textDecoration:'none'}}>
              <button style={{
                padding:'0.45rem 1.3rem',
                borderRadius:20,
                background:'#0052d6',
                color:'white',
                border:'none',
                fontWeight:'bold',
                cursor:'pointer',
                transition:'all .18s'
              }}
              onMouseEnter={e=>e.currentTarget.style.background='#003d99'}
              onMouseLeave={e=>e.currentTarget.style.background='#0052d6'}>
                로그인
              </button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

function NavLink({href, label}:{href:string,label:string}){
  return (
    <Link href={href} legacyBehavior>
      <a style={{padding:'0.45rem 1.3rem', borderRadius:20, color:'#253375', fontWeight:520, textDecoration:'none', transition:'all .18s', border:'1.5px solid transparent'}}
         onMouseEnter={e=>e.currentTarget.style.background='#e9f1ff'}
         onMouseLeave={e=>e.currentTarget.style.background=''}>{label}</a>
    </Link>
  )
}
