import GeneratorLayout from '@/layouts/GeneratorLayout';
import BlogForm from '@/components/ContentForm/BlogForm';
import React from 'react';

export default function BlogGenerator() {
  return (
    <GeneratorLayout>
      <h1>블로그 포스트 만들기</h1>
      <BlogForm />
    </GeneratorLayout>
  );
}
