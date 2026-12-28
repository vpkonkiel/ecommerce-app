import React from 'react';
import { ProductType } from '@/types';
import Categories from './Categories';
import ProductCard from './ProductCard';

const ProductList = () => {
  const products: ProductType[] = [];

  return (
    <div className="w-full">
      <Categories />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12 mt-4">
        {products.map((product) => (
          <ProductCard key={product.productCode} product={product} />
        ))}
      </div>
    </div>
  )
}

export default ProductList