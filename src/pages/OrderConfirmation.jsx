import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function OrderConfirmation({ isLoggedIn, currentUser }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [orderDetails, setOrderDetails] = useState(null);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    // Obtener datos del pedido del estado de navegación
    if (location.state) {
      setOrderDetails(location.state);
    } else {
      // Si no hay datos, redirigir a la página principal
      navigate('/');
    }
  }, [isLoggedIn, navigate, location]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  if (!isLoggedIn) {
    return (
      <div className="page-container">
        <div className="auth-required">
          <h2>Debes Iniciar Sesión</h2>
          <p>Para ver tu confirmación de pedido, necesitas tener una cuenta.</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/login')}
          >
            Iniciar Sesión
          </button>
        </div>
      </div>
    );
  }

  if (!orderDetails) {
    return (
      <div className="page-container">
        <div className="loading">
          <h2>Cargando...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <section className="confirmation-section">
        <div className="confirmation-container">
          <div className="confirmation-header">
            <div className="success-icon">check_circle</div>
            <h1>¡Pedido Confirmado!</h1>
            <p>Tu pedido ha sido procesado exitosamente.</p>
          </div>

          <div className="confirmation-content">
            <div className="order-details">
              <h3>Datos del Pedido</h3>
              <div className="detail-row">
                <span>Número de Pedido:</span>
                <span className="order-number">{orderDetails.orderId}</span>
              </div>
              <div className="detail-row">
                <span>Fecha:</span>
                <span>{new Date().toLocaleDateString('es-ES')}</span>
              </div>
              <div className="detail-row">
                <span>Cliente:</span>
                <span>{currentUser?.nombre || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <span>Email:</span>
                <span>{currentUser?.email || 'N/A'}</span>
              </div>
              <div className="detail-row total">
                <span>Total Pagado:</span>
                <span className="total-amount">{formatPrice(orderDetails.orderTotal)}</span>
              </div>
            </div>

            <div className="next-steps">
              <h3>¿Qué Sigue?</h3>
              <div className="steps">
                <div className="step">
                  <div className="step-icon">email</div>
                  <div>
                    <h4>Confirmación por Email</h4>
                    <p>Recibirás un email con los detalles de tu pedido en breve.</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-icon">local_shipping</div>
                  <div>
                    <h4>Procesamiento del Pedido</h4>
                    <p>Tu pedido será procesado en 1-2 días hábiles.</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-icon">home_delivery</div>
                  <div>
                    <h4>Envío</h4>
                    <p>Recibirás tu pedido en 3-5 días hábiles.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="confirmation-actions">
              <button 
                className="btn btn-outline"
                onClick={() => navigate('/products')}
              >
                Seguir Comprando
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/profile')}
              >
                Ver Mis Pedidos
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
