import GeneratorLayout from '@/layouts/GeneratorLayout';
import ContentResult from '@/components/ContentResult';
import { useRouter } from 'next/router';
import React from 'react';

export default function ContentResultPage() {
  const router = useRouter();
  const { type } = router.query;

  return (
    <GeneratorLayout>
      <ContentResult type={type as string} />
    </GeneratorLayout>
  );
}
