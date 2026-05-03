import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navigation.css';

export default function Navigation({ isLoggedIn, setIsLoggedIn, currentUser, setCurrentUser }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Cargar usuario desde localStorage si existe
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('dermofarm_user');
    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      setCurrentUser(usuario);
      setIsLoggedIn(true);
    }
  }, [setCurrentUser, setIsLoggedIn]);

  // Actualizar contador de cesta
  useEffect(() => {
    if (isLoggedIn && currentUser) {
      try {
        const cartData = localStorage.getItem(`cart_${currentUser.email}`);
        if (cartData) {
          const cartItems = JSON.parse(cartData);
          const count = cartItems.reduce((total, item) => total + item.quantity, 0);
          setCartCount(count);
        }
      } catch (error) {
        console.error('Error al cargar cesta:', error);
      }
    } else {
      setCartCount(0);
    }
  }, [isLoggedIn, currentUser]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem('dermofarm_user');
    setMenuOpen(false);
    setCartCount(0);
    navigate('/');
  };

  const handleCartClick = () => {
    if (isLoggedIn) {
      navigate('/cart');
    } else {
      navigate('/login');
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <span className="logo-icon">💊</span>
          <span className="logo-text">DERMOFARM</span>
        </Link>

        <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Inicio
          </Link>
          <Link to="/products" className="nav-link" onClick={() => setMenuOpen(false)}>
            Productos
          </Link>
          <Link to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>
            Software
          </Link>
          <Link to="/history" className="nav-link" onClick={() => setMenuOpen(false)}>
            Nosotros
          </Link>
          <Link to="/benefits" className="nav-link" onClick={() => setMenuOpen(false)}>
            Beneficios
          </Link>
          <Link to="/contact" className="nav-link" onClick={() => setMenuOpen(false)}>
            Contacto
          </Link>
          <Link to="/faq" className="nav-link" onClick={() => setMenuOpen(false)}>
            FAQ
          </Link>
          <Link to="/ai" className="nav-link ai-link" onClick={() => setMenuOpen(false)}>
            <span className="ai-icon">smart_toy</span>
            IA
          </Link>

          <div className="nav-auth">
            {isLoggedIn && currentUser ? (
              <div className="user-info">
                <span className="user-name">👤 {currentUser.nombre}</span>
                <button className="btn btn-logout" onClick={handleLogout}>
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-login" onClick={() => setMenuOpen(false)}>
                Acceder
              </Link>
            )}
          </div>

          <button 
            className={`cart-button ${!isLoggedIn ? 'disabled' : ''}`}
            onClick={handleCartClick}
            title={isLoggedIn ? 'Mi Cesta' : 'Inicia sesión para usar la cesta'}
          >
            <span className="cart-icon">cesta</span>
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </button>
        </div>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
