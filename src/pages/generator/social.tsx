import GeneratorLayout from '@/layouts/GeneratorLayout';
import SocialForm from '@/components/ContentForm/SocialForm';
import React from 'react';

export default function SocialGenerator() {
  return (
    <GeneratorLayout>
      <h1>소셜 미디어 캡션 만들기</h1>
      <SocialForm />
    </GeneratorLayout>
  );
}
