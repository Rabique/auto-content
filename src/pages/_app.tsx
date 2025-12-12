import type { AppProps } from 'next/app'
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function MyApp({ Component, pageProps }: AppProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div>로딩 중...</div>;
  }

  return <Component {...pageProps} />
}
