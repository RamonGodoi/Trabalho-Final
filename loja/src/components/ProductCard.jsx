import React from 'react';

const ProductCard = ({ product, onProductClick, onAddToCart, isDarkMode }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <div className={`product-card ${isDarkMode ? 'dark' : ''}`}>
      <div className="product-image" onClick={() => onProductClick(product.id)}>
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 className="product-title" onClick={() => onProductClick(product.id)}>
          {product.title}
        </h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button 
          className="add-to-cart-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
        >
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  );
};

export default ProductCard;