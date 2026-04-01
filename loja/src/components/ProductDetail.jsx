import React, { useState, useEffect } from 'react';
import { getProductById } from '../services/api';

const ProductDetail = ({ productId, onClose, onAddToCart, isDarkMode }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(productId);
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar detalhes do produto');
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  if (loading) {
    return (
      <div className={`modal-overlay ${isDarkMode ? 'dark' : ''}`}>
        <div className={`modal-content ${isDarkMode ? 'dark' : ''}`}>
          <div className="loading-detail">Carregando detalhes...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`modal-overlay ${isDarkMode ? 'dark' : ''}`}>
        <div className={`modal-content ${isDarkMode ? 'dark' : ''}`}>
          <div className="error-detail">{error}</div>
          <button onClick={onClose} className="close-modal-btn">Fechar</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`modal-overlay ${isDarkMode ? 'dark' : ''}`} onClick={onClose}>
      <div className={`modal-content ${isDarkMode ? 'dark' : ''}`} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        {product && (
          <div className="product-detail">
            <div className="detail-image">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="detail-info">
              <h2>{product.title}</h2>
              <p className="detail-price">{formatPrice(product.price)}</p>
              <p className="detail-category">
                <strong>Categoria:</strong> {product.category}
              </p>
              <p className="detail-description">
                <strong>Descrição:</strong> {product.description}
              </p>
              <div className="detail-rating">
                <strong>Avaliação:</strong> ⭐ {product.rating?.rate} 
                ({product.rating?.count} avaliações)
              </div>
              <button 
                className="add-to-cart-btn detail-btn"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
              >
                Adicionar ao Carrinho
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;