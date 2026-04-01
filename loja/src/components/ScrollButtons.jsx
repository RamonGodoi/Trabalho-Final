import React, { useState, useEffect } from 'react';

const ScrollButtons = ({ isDarkMode }) => {
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowButtons(true);
      } else {
        setShowButtons(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className={`scroll-buttons ${showButtons ? 'visible' : ''}`}>
      <button onClick={scrollToTop} className={`scroll-btn top ${isDarkMode ? 'dark' : ''}`} title="Ir para o topo">
        ↑
      </button>
      <button onClick={scrollToBottom} className={`scroll-btn bottom ${isDarkMode ? 'dark' : ''}`} title="Ir para o final">
        ↓
      </button>
    </div>
  );
};

export default ScrollButtons;