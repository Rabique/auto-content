import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useUser } from '@/hooks/useUser';

export default function AuthForm() {
  const { signIn, signUp } = useAuth();
  const { ensureProfileAndSubscription } = useUser();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) setError(error.message);
      } else {
        console.log('회원가입 시도:', { email, fullName });
        const { data, error } = await signUp(email, password, fullName);
        console.log('회원가입 결과:', { data, error });

        if (error) {
          console.error('회원가입 에러:', error);
          setError(error.message);
        } else {
          console.log('회원가입 성공, 사용자 데이터:', data?.user);

          // 프로필과 구독 강제 생성
          await ensureProfileAndSubscription();

          alert('회원가입이 완료되었습니다! 프로필이 생성되었습니다.');

          // 성공적으로 회원가입하면 자동으로 로그인 상태가 되므로
          // 추가적인 리다이렉션이 필요 없음 (useAuth에서 처리됨)
        }
      }
    } catch (err) {
      setError('오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{marginBottom:24, textAlign:'center'}}>{isLogin ? '로그인' : '회원가입'}</h2>
      {error && (
        <div style={{color:'red', marginBottom:16, padding:12, background:'#fee', borderRadius:8}}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            placeholder="이름"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{width:'100%', padding:12, marginBottom:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
            required={!isLogin}
          />
        )}
        <input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{width:'100%', padding:12, marginBottom:12, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
          required
        />
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{width:'100%', padding:12, marginBottom:20, border:'1px solid #ddd', borderRadius:8, fontSize:16}}
          required
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            width:'100%',
            padding:14,
            background:'#0052d6',
            color:'white',
            border:'none',
            borderRadius:8,
            fontSize:16,
            fontWeight:'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? '처리 중...' : (isLogin ? '로그인' : '회원가입')}
        </button>
      </form>
      <div style={{textAlign:'center', marginTop:20}}>
        <button
          onClick={() => setIsLogin(!isLogin)}
          style={{background:'none', border:'none', color:'#0052d6', cursor:'pointer', textDecoration:'underline'}}
        >
          {isLogin ? '회원가입하기' : '로그인하기'}
        </button>
      </div>
    </div>
  );
}


