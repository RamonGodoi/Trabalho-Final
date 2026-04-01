import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import ScrollButtons from './components/ScrollButtons';
import Footer from './components/Footer';
import { getProducts, getProductsByCategory } from './services/api';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
        setFilteredProducts(data);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar produtos. Tente novamente mais tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const filterProducts = async () => {
      if (selectedCategory) {
        try {
          setLoading(true);
          const data = await getProductsByCategory(selectedCategory);
          setFilteredProducts(data);
        } catch (err) {
          setError('Erro ao filtrar produtos');
        } finally {
          setLoading(false);
        }
      } else {
        setFilteredProducts(products);
      }
    };

    filterProducts();
  }, [selectedCategory, products]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const finalizePurchase = () => {
    setCart([]);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (loading && products.length === 0) {
    return (
      <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
        <Header 
          cartItemCount={getCartItemCount()} 
          onCartClick={() => setShowCart(true)}
          onThemeToggle={toggleTheme}
          isDarkMode={isDarkMode}
        />
        <main className="main-content">
          <div className="loading">Carregando produtos...</div>
        </main>
        <Footer isDarkMode={isDarkMode} />
      </div>
    );
  }

  if (error) {
    return (
      <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
        <Header 
          cartItemCount={getCartItemCount()} 
          onCartClick={() => setShowCart(true)}
          onThemeToggle={toggleTheme}
          isDarkMode={isDarkMode}
        />
        <main className="main-content">
          <div className="error">{error}</div>
        </main>
        <Footer isDarkMode={isDarkMode} />
      </div>
    );
  }

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
      <Header 
        cartItemCount={getCartItemCount()} 
        onCartClick={() => setShowCart(true)}
        onThemeToggle={toggleTheme}
        isDarkMode={isDarkMode}
      />
      
      <div className="main-layout">
        <Sidebar 
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          isDarkMode={isDarkMode}
        />
        
        <main className="main-content">
          <ProductGrid 
            products={filteredProducts}
            onProductClick={setSelectedProduct}
            onAddToCart={addToCart}
            isDarkMode={isDarkMode}
          />
        </main>
      </div>

      <Footer isDarkMode={isDarkMode} />
      <ScrollButtons isDarkMode={isDarkMode} />

      {selectedProduct && (
        <ProductDetail 
          productId={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          isDarkMode={isDarkMode}
        />
      )}

      {showCart && (
        <Cart 
          cart={cart}
          onRemoveItem={removeFromCart}
          onClearCart={clearCart}
          onClose={() => setShowCart(false)}
          isDarkMode={isDarkMode}
          onFinalizePurchase={finalizePurchase}
        />
      )}
    </div>
  );
}

export default App;