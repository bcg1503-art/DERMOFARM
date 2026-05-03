import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cart({ isLoggedIn, currentUser }) {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Cargar cesta del usuario
  useEffect(() => {
    if (isLoggedIn && currentUser) {
      loadCart();
    } else {
      setCartItems([]);
    }
  }, [isLoggedIn, currentUser]);

  const loadCart = () => {
    try {
      const cartData = localStorage.getItem(`cart_${currentUser.email}`);
      if (cartData) {
        setCartItems(JSON.parse(cartData));
      }
    } catch (error) {
      console.error('Error al cargar cesta:', error);
    }
  };

  const saveCart = (items) => {
    try {
      localStorage.setItem(`cart_${currentUser.email}`, JSON.stringify(items));
      setCartItems(items);
    } catch (error) {
      console.error('Error al guardar cesta:', error);
    }
  };

  const removeFromCart = (productCode) => {
    try {
      const updatedCart = cartItems.filter(item => item.codigo !== productCode);
      saveCart(updatedCart);
      setMessage('Producto eliminado de la cesta');
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      console.error('Error al eliminar de cesta:', error);
      setMessage('Error al eliminar producto');
    }
  };

  const updateQuantity = (productCode, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      const updatedCart = cartItems.map(item => 
        item.codigo === productCode 
          ? { ...item, quantity: newQuantity }
          : item
      );
      saveCart(updatedCart);
    } catch (error) {
      console.error('Error al actualizar cantidad:', error);
      setMessage('Error al actualizar cantidad');
    }
  };

  const clearCart = () => {
    try {
      saveCart([]);
      setMessage('Cesta vaciada');
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      console.error('Error al vaciar cesta:', error);
      setMessage('Error al vaciar cesta');
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + ((item.price || item.precio) * item.quantity), 0);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  // Si no está logueado, mostrar mensaje
  if (!isLoggedIn) {
    return (
      <div className="page-container">
        <section className="cart-section">
          <div className="cart-container">
            <div className="cart-protected">
              <div className="cart-icon">lock</div>
              <h2>Inicia Sesión para Usar la Cesta</h2>
              <p>Debes tener una cuenta para añadir productos y realizar compras.</p>
              <button 
                className="btn btn-primary btn-large"
                onClick={() => navigate('/login')}
              >
                Iniciar Sesión
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-container">
      <section className="cart-section">
        <div className="cart-container">
          <div className="cart-header">
            <h1>Mi Cesta</h1>
            <div className="cart-summary">
              <span className="cart-count">{getTotalItems()} productos</span>
              <span className="cart-total">{formatPrice(getTotalPrice())}</span>
            </div>
          </div>

          {message && (
            <div className="cart-message">
              {message}
            </div>
          )}

          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-icon">cesta</div>
              <h2>Tu cesta está vacía</h2>
              <p>Añade productos para comenzar tu compra.</p>
              <button 
                className="btn btn-primary btn-large"
                onClick={() => navigate('/products')}
              >
                Ver Productos
              </button>
            </div>
          ) : (
            <div className="cart-content">
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.codigo} className="cart-item">
                    <div className="item-image">
                      <div className="product-placeholder">
                        <span className="product-icon">medication</span>
                      </div>
                    </div>
                    <div className="item-details">
                      <h4>{item.name || item.nombre}</h4>
                      <p className="item-brand">{item.brand || item.marca}</p>
                      <p className="item-price">{formatPrice(item.price || item.precio)}</p>
                    </div>
                    <div className="item-quantity">
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.codigo, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.codigo, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <div className="item-total">
                      {formatPrice((item.price || item.precio) * item.quantity)}
                    </div>
                    <button 
                      className="item-remove"
                      onClick={() => removeFromCart(item.codigo)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-summary-detailed">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>{formatPrice(getTotalPrice())}</span>
                  </div>
                  <div className="summary-row">
                    <span>Envío:</span>
                    <span>{getTotalPrice() > 50 ? 'GRATIS' : formatPrice(4.99)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total:</span>
                    <span>{formatPrice(getTotalPrice() + (getTotalPrice() > 50 ? 0 : 4.99))}</span>
                  </div>
                </div>

                <div className="cart-actions">
                  <button 
                    className="btn btn-outline"
                    onClick={clearCart}
                  >
                    Vaciar Cesta
                  </button>
                  <button 
                    className="btn btn-primary btn-large"
                    onClick={() => navigate('/checkout')}
                  >
                    Proceder al Pago
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
