import React from 'react';

const Footer = ({ isDarkMode }) => {
  return (
    <footer className={`footer ${isDarkMode ? 'dark' : ''}`}>
      <div className="footer-content">
        <div className="footer-section">
          <p>Loja - Os melhores produtos para você</p>
        </div>
        
        <div className="footer-section">
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              📘 Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              📷 Instagram
            </a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
              💬 WhatsApp
            </a>
          </div>
        </div>
        
        <div className="footer-section">
          <p>📧 contato@loja.com</p>
          <p>📞 (11) 99999-9999</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2024 Loja - Todos os direitos reservados</p>
      </div>
    </footer>
  );
};

export default Footer;