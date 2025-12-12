import AuthLayout from '@/layouts/AuthLayout';
import AuthForm from '@/components/AuthForm';
import GoogleLoginButton from '@/components/GoogleLoginButton';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/router';
import React, { useEffect } from 'react';

export default function Login() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // 이미 로그인된 사용자는 메인 페이지로 리다이렉트
    if (!loading && user) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <AuthLayout>
        <div style={{textAlign:'center', padding:40}}>로딩 중...</div>
      </AuthLayout>
    );
  }

  if (user) {
    return null; // 리다이렉트 중
  }

  return (
    <AuthLayout>
      <h1 style={{textAlign:'center'}}>로그인 / 회원가입</h1>
      <AuthForm />
      <div style={{padding:'1rem 0', textAlign:'center'}}>또는</div>
      <GoogleLoginButton />
    </AuthLayout>
  );
}
