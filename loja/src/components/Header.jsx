import React, { useState } from 'react';

const Header = ({ cartItemCount, onCartClick, onThemeToggle, isDarkMode }) => {
  const [showSobre, setShowSobre] = useState(false);
  const [showContato, setShowContato] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginEmail)) {
      setLoginError('Por favor, insira um email válido (exemplo@dominio.com)');
      return;
    }

    if (loginPassword.length < 6) {
      setLoginError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    const name = loginEmail.split('@')[0];
    setUserName(name);
    setIsLoggedIn(true);
    setShowLogin(false);
    setLoginEmail('');
    setLoginPassword('');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  return (
    <>
      <header className={`header ${isDarkMode ? 'dark' : ''}`}>
        <div className="header-container">
          <div className="logo">
            <a href="#" onClick={(e) => { e.preventDefault(); window.location.reload(); }}>
              <h1>Loja</h1>
            </a>
          </div>
          <nav className="nav-menu">
            <ul>
              <li>
                <button 
                  className="nav-link"
                  onClick={() => setShowSobre(true)}
                >
                  Sobre
                </button>
              </li>
              <li>
                <button 
                  className="nav-link"
                  onClick={() => setShowContato(true)}
                >
                  Contato
                </button>
              </li>
            </ul>
          </nav>
          <div className="header-buttons">
            <button className="theme-toggle" onClick={onThemeToggle} title="Modo Escuro">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            
            {isLoggedIn ? (
              <div className="user-info">
                <span className="user-name">Olá, {userName}</span>
                <button className="logout-btn" onClick={handleLogout}>
                  Sair
                </button>
              </div>
            ) : (
              <button className="login-btn" onClick={() => setShowLogin(true)}>
                Entrar
              </button>
            )}
            
            <button className="cart-button" onClick={onCartClick}>
              🛒 Carrinho
              {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {showSobre && (
        <div className={`modal-overlay ${isDarkMode ? 'dark' : ''}`} onClick={() => setShowSobre(false)}>
          <div className={`modal-content small-modal ${isDarkMode ? 'dark' : ''}`} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowSobre(false)}>×</button>
            <div className="about-content">
              <h2>Sobre Nós</h2>
              <p>Somos uma loja online dedicada a oferecer os melhores produtos para nossos clientes.</p>
              <p>Professor Gustavo, aprova nós aí po! 🙏</p>
              <p className="about-signature">Equipe Loja</p>
            </div>
          </div>
        </div>
      )}

      {showContato && (
        <div className={`modal-overlay ${isDarkMode ? 'dark' : ''}`} onClick={() => setShowContato(false)}>
          <div className={`modal-content small-modal ${isDarkMode ? 'dark' : ''}`} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowContato(false)}>×</button>
            <div className="contact-content">
              <h2>Contato</h2>
              <div className="social-icons">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon facebook">
                  <span>📘</span> Facebook
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon instagram">
                  <span>📷</span> Instagram
                </a>
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="social-icon whatsapp">
                  <span>💬</span> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {showLogin && (
        <div className={`modal-overlay ${isDarkMode ? 'dark' : ''}`} onClick={() => setShowLogin(false)}>
          <div className={`modal-content small-modal ${isDarkMode ? 'dark' : ''}`} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowLogin(false)}>×</button>
            <div className="login-content">
              <h2>Login</h2>
              <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                  <label htmlFor="email">E-mail:</label>
                  <input
                    type="email"
                    id="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="exemplo@dominio.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Senha:</label>
                  <input
                    type="password"
                    id="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="********"
                    required
                  />
                  <small className="password-hint">A senha deve ter pelo menos 6 caracteres</small>
                </div>
                {loginError && <div className="login-error">{loginError}</div>}
                <button type="submit" className="login-submit-btn">Entrar</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;