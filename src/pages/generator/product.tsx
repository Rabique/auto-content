import GeneratorLayout from '@/layouts/GeneratorLayout';
import ProductForm from '@/components/ContentForm/ProductForm';
import React from 'react';

export default function ProductGenerator() {
  return (
    <GeneratorLayout>
      <h1>상품 설명문 만들기</h1>
      <ProductForm />
    </GeneratorLayout>
  );
}
