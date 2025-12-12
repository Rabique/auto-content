import GeneratorLayout from '@/layouts/GeneratorLayout';
import EmailForm from '@/components/ContentForm/EmailForm';
import React from 'react';

export default function EmailGenerator() {
  return (
    <GeneratorLayout>
      <h1>이메일 템플릿 만들기</h1>
      <EmailForm />
    </GeneratorLayout>
  );
}
