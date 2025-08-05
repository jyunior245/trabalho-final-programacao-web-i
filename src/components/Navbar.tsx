import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { copyToClipboard } from '../utils/ui';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { state, login, logout, toggleTheme } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginErrors, setLoginErrors] = useState<{ [key: string]: string }>({});
  const [copySuccess, setCopySuccess] = useState(false);

  // Fechar menu ao redimensionar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`;
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação simples para demonstração
    const errors: { [key: string]: string } = {};
    
    if (!loginForm.username.trim()) {
      errors.username = 'Usuário é obrigatório';
    }
    
    if (!loginForm.password.trim()) {
      errors.password = 'Senha é obrigatória';
    } else if (loginForm.password.length < 8) {
      errors.password = 'Senha deve ter pelo menos 8 caracteres';
    }
    
    if (Object.keys(errors).length === 0) {
      // Simular login bem-sucedido
      login({
        id: 1,
        username: loginForm.username,
        email: `${loginForm.username}@example.com`
      });
      setShowLoginModal(false);
      setLoginForm({ username: '', password: '' });
      setLoginErrors({});
    } else {
      setLoginErrors(errors);
    }
  };

  const handleCopyEmail = async () => {
    const success = await copyToClipboard('contato@exemplo.com');
    if (success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-brand">
          <h1>BrandName</h1>
        </div>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="navbar-nav">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li className="dropdown">
              <a href="/services">Services</a>
              <ul className="dropdown-menu">
                <li><a href="/web-development">Web Development</a></li>
                <li><a href="/mobile-development">Mobile Development</a></li>
                <li><a href="/consulting">Consulting</a></li>
              </ul>
            </li>
            <li><a href="/pricing">Pricing</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="navbar-actions">
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search here..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="search-btn">
              🔍
            </button>
          </form>

          <button className="theme-toggle" onClick={toggleTheme}>
            {state.theme.isDark ? '☀️' : '🌙'}
          </button>

          {state.isLoggedIn ? (
            <div className="user-menu">
              <span className="user-name">{state.user?.username}</span>
              <button className="btn btn-secondary" onClick={logout}>
                Sair
              </button>
            </div>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={() => setShowLoginModal(true)}
            >
              Login
            </button>
          )}

          <button 
            className="hamburger-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Modal de Login */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Sign in with your social media account</h3>
              <button 
                className="modal-close"
                onClick={() => setShowLoginModal(false)}
              >
                ×
              </button>
            </div>
            
            <div className="social-login">
              <button className="btn btn-facebook">f Facebook</button>
              <button className="btn btn-twitter">Twitter</button>
            </div>
            
            <div className="separator">
              <span>or</span>
            </div>
            
            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Username"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                  className={loginErrors.username ? 'error' : ''}
                />
                {loginErrors.username && (
                  <span className="error-message">{loginErrors.username}</span>
                )}
              </div>
              
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  className={loginErrors.password ? 'error' : ''}
                />
                {loginErrors.password && (
                  <span className="error-message">{loginErrors.password}</span>
                )}
              </div>
              
              <button type="submit" className="btn btn-success">
                Login
              </button>
            </form>
            
            <div className="forgot-password">
              <a href="/forgot-password">Forgot Your password?</a>
            </div>
          </div>
        </div>
      )}

      {/* Botão Copiar Email */}
      <div className="copy-email-section">
        <p>E-mail: contato@exemplo.com</p>
        <button 
          className={`btn ${copySuccess ? 'btn-success' : 'btn-secondary'}`}
          onClick={handleCopyEmail}
          disabled={copySuccess}
        >
          {copySuccess ? 'Copiado!' : 'Copiar E-mail'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar; 