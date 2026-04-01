import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onProductClick, onAddToCart, isDarkMode }) => {
  return (
    <div className="product-grid-container">
      <h2 className="section-title">Nossos Produtos</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onProductClick={onProductClick}
            onAddToCart={onAddToCart}
            isDarkMode={isDarkMode}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;