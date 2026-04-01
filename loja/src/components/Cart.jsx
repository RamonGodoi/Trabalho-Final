import React, { useState } from 'react';

const Cart = ({ cart, onRemoveItem, onClearCart, onClose, isDarkMode, onFinalizePurchase }) => {
  const [showSuccess, setShowSuccess] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleFinalize = () => {
    onFinalizePurchase();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className={`modal-overlay ${isDarkMode ? 'dark' : ''}`} onClick={onClose}>
      <div className={`modal-content cart-modal ${isDarkMode ? 'dark' : ''}`} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>Meu Carrinho</h2>
        
        {cart.length === 0 ? (
          <p className="empty-cart">Seu carrinho está vazio</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className={`cart-item ${isDarkMode ? 'dark' : ''}`}>
                  <img src={item.image} alt={item.title} className="cart-item-image" />
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <p>{formatPrice(item.price)}</p>
                    <p>Quantidade: {item.quantity}</p>
                    <p className="cart-item-total">
                      Subtotal: {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                  <button 
                    className="remove-item-btn"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="cart-total">
                <strong>Total:</strong> {formatPrice(totalPrice)}
              </div>
              <div className="cart-buttons">
                <button className="clear-cart-btn" onClick={onClearCart}>
                  Limpar Carrinho
                </button>
                <button className="finalize-cart-btn" onClick={handleFinalize}>
                  Finalizar Compra
                </button>
              </div>
            </div>
          </>
        )}

        {showSuccess && (
          <div className="success-message">
            ✅ Compra finalizada com sucesso!
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;