import React, { useState, useEffect } from 'react';
import { shouldShowBackToTop, scrollToTop } from '../utils/ui';
import './BackToTop.css';

const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(shouldShowBackToTop());
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleClick = () => {
    scrollToTop();
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button 
      className="back-to-top"
      onClick={handleClick}
      aria-label="Voltar ao topo"
    >
      ↑
    </button>
  );
};

export default BackToTop; 