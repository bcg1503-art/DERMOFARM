import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cart from '../components/Cart';

export default function Checkout({ isLoggedIn, currentUser }) {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState({
    direccion: '',
    ciudad: '',
    codigoPostal: '',
    telefono: '',
    metodoPago: 'tarjeta',
    notas: ''
  });

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    // Cargar cesta
    try {
      const cartData = localStorage.getItem(`cart_${currentUser.email}`);
      if (cartData) {
        setCartItems(JSON.parse(cartData));
      }
    } catch (error) {
      console.error('Error al cargar cesta:', error);
    }
  }, [isLoggedIn, currentUser, navigate]);

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.precio * item.quantity), 0);
  };

  const getShippingCost = () => {
    return getTotalPrice() > 50 ? 0 : 4.99;
  };

  const getTotalWithShipping = () => {
    return getTotalPrice() + getShippingCost();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validar formulario
      if (!orderData.direccion || !orderData.ciudad || !orderData.codigoPostal || !orderData.telefono) {
        alert('Por favor completa todos los campos requeridos');
        setLoading(false);
        return;
      }

      // Crear pedido
      const order = {
        usuarioId: currentUser.email,
        nombreCliente: currentUser.nombre,
        email: currentUser.email,
        telefono: orderData.telefono,
        direccion: orderData.direccion,
        ciudad: orderData.ciudad,
        codigoPostal: orderData.codigoPostal,
        metodoPago: orderData.metodoPago,
        notas: orderData.notas,
        productos: cartItems,
        subtotal: getTotalPrice(),
        envio: getShippingCost(),
        total: getTotalWithShipping(),
        fechaPedido: new Date().toISOString(),
        estado: 'pendiente'
      };

      // Guardar pedido en base de datos
      const db = new (require('../database/DermofarmDB').default)();
      const createdOrder = db.createOrder(order);

      // Vaciar cesta
      localStorage.removeItem(`cart_${currentUser.email}`);

      // Redirigir a página de confirmación
      navigate('/order-confirmation', { 
        state: { 
          orderId: createdOrder._id,
          orderTotal: getTotalWithShipping()
        } 
      });

    } catch (error) {
      console.error('Error al procesar pedido:', error);
      alert('Error al procesar el pedido. Por favor intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="page-container">
        <div className="checkout-protected">
          <h2>Debes Iniciar Sesión</h2>
          <p>Para proceder con la compra, necesitas tener una cuenta.</p>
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

  if (cartItems.length === 0) {
    return (
      <div className="page-container">
        <div className="checkout-empty">
          <h2>Cesta Vacía</h2>
          <p>No hay productos en tu cesta para proceder con la compra.</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/products')}
          >
            Ver Productos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <section className="checkout-section">
        <div className="checkout-container">
          <div className="checkout-header">
            <h1>Finalizar Compra</h1>
            <p>Revisa tu pedido y completa tus datos de envío.</p>
          </div>

          <div className="checkout-content">
            <div className="checkout-main">
              <div className="order-summary">
                <h3>Resumen del Pedido</h3>
                <div className="summary-items">
                  {cartItems.map(item => (
                    <div key={item.codigo} className="summary-item">
                      <div className="item-info">
                        <h4>{item.nombre}</h4>
                        <p>{item.marca}</p>
                      </div>
                      <div className="item-details">
                        <span>{item.quantity} × {formatPrice(item.precio)}</span>
                        <span className="item-total">{formatPrice(item.precio * item.quantity)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="checkout-form">
                <div className="form-section">
                  <h3>Datos de Envío</h3>
                  
                  <div className="form-group">
                    <label>Dirección completa *</label>
                    <input
                      type="text"
                      name="direccion"
                      value={orderData.direccion}
                      onChange={handleInputChange}
                      placeholder="Calle, número, piso..."
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Ciudad *</label>
                      <input
                        type="text"
                        name="ciudad"
                        value={orderData.ciudad}
                        onChange={handleInputChange}
                        placeholder="Tu ciudad"
                        required
                        disabled={loading}
                      />
                    </div>

                    <div className="form-group">
                      <label>Código Postal *</label>
                      <input
                        type="text"
                        name="codigoPostal"
                        value={orderData.codigoPostal}
                        onChange={handleInputChange}
                        placeholder="00000"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Teléfono de contacto *</label>
                    <input
                      type="tel"
                      name="telefono"
                      value={orderData.telefono}
                      onChange={handleInputChange}
                      placeholder="+34 XXX XXX XXX"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Método de Pago</h3>
                  
                  <div className="payment-methods">
                    <label className="payment-method">
                      <input
                        type="radio"
                        name="metodoPago"
                        value="tarjeta"
                        checked={orderData.metodoPago === 'tarjeta'}
                        onChange={handleInputChange}
                        disabled={loading}
                      />
                      <div className="payment-info">
                        <span className="payment-icon">credit_card</span>
                        <div>
                          <strong>Tarjeta de Crédito/Débito</strong>
                          <p>Visa, Mastercard, Maestro</p>
                        </div>
                      </div>
                    </label>

                    <label className="payment-method">
                      <input
                        type="radio"
                        name="metodoPago"
                        value="paypal"
                        checked={orderData.metodoPago === 'paypal'}
                        onChange={handleInputChange}
                        disabled={loading}
                      />
                      <div className="payment-info">
                        <span className="payment-icon">account_balance</span>
                        <div>
                          <strong>PayPal</strong>
                          <p>Pago seguro con PayPal</p>
                        </div>
                      </div>
                    </label>

                    <label className="payment-method">
                      <input
                        type="radio"
                        name="metodoPago"
                        value="transferencia"
                        checked={orderData.metodoPago === 'transferencia'}
                        onChange={handleInputChange}
                        disabled={loading}
                      />
                      <div className="payment-info">
                        <span className="payment-icon">account_balance_wallet</span>
                        <div>
                          <strong>Transferencia Bancaria</strong>
                          <p>Pago por transferencia</p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Notas (Opcional)</h3>
                  <textarea
                    name="notas"
                    value={orderData.notas}
                    onChange={handleInputChange}
                    placeholder="Instrucciones especiales de entrega..."
                    rows={3}
                    disabled={loading}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-large btn-block"
                  disabled={loading}
                >
                  {loading ? 'Procesando...' : `Pagar ${formatPrice(getTotalWithShipping())}`}
                </button>
              </form>
            </div>

            <div className="checkout-sidebar">
              <div className="order-totals">
                <h3>Total del Pedido</h3>
                
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>{formatPrice(getTotalPrice())}</span>
                </div>
                
                <div className="total-row">
                  <span>Envío:</span>
                  <span>{getShippingCost() === 0 ? 'GRATIS' : formatPrice(getShippingCost())}</span>
                </div>
                
                {getTotalPrice() > 50 && (
                  <div className="free-shipping-badge">
                    <span>¡Envío gratis!</span>
                  </div>
                )}
                
                <div className="total-row final">
                  <span>Total:</span>
                  <span>{formatPrice(getTotalWithShipping())}</span>
                </div>
              </div>

              <div className="checkout-security">
                <h4>Compra Segura</h4>
                <ul>
                  <li>Encriptación SSL de 256 bits</li>
                  <li>Pago seguro certificado</li>
                  <li>Protección de datos GDPR</li>
                  <li>Devoluciones en 30 días</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
