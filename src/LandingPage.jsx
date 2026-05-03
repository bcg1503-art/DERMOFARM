import React from 'react';
import './styles/LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">⚕️</span>
            <span className="logo-text">PharmSync</span>
          </div>
          <ul className="nav-links">
            <li><a href="#features">Características</a></li>
            <li><a href="#benefits">Beneficios</a></li>
            <li><a href="#cta">Contacto</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Automatización Inteligente para Tu Farmacia
          </h1>
          <p className="hero-subtitle">
            Optimiza tus procesos, reduce tiempos y mejora la experiencia de tus clientes con nuestra plataforma innovadora
          </p>
          <div className="hero-cta">
            <button className="btn btn-primary">Solicitar Demo Gratuita</button>
            <button className="btn btn-secondary">Conocer Más</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-visual">
            <div className="visual-element element-1"></div>
            <div className="visual-element element-2"></div>
            <div className="visual-element element-3"></div>
          </div>
        </div>
      </section>

      {/* Product Description */}
      <section className="product-description" id="features">
        <div className="container">
          <div className="section-header">
            <h2>¿Qué es PharmSync?</h2>
            <p className="section-subtitle">
              Una solución integral de software diseñada especialmente para farmacéuticas y distribuidoras
            </p>
          </div>

          <div className="product-grid">
            <div className="product-card">
              <div className="card-icon">📊</div>
              <h3>Gestión Inteligente</h3>
              <p>
                Control total de inventario, pedidos y stock en tiempo real con alertas automáticas y reportes detallados
              </p>
            </div>

            <div className="product-card">
              <div className="card-icon">🔐</div>
              <h3>Seguridad Certificada</h3>
              <p>
                Cumplimiento con normativas farmacéuticas, encriptación de datos y auditorías completas
              </p>
            </div>

            <div className="product-card">
              <div className="card-icon">🌐</div>
              <h3>Acceso Omnicanal</h3>
              <p>
                Gestiona tu farmacia desde cualquier lugar: web, móvil o tablet con sincronización instantánea
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Benefits */}
      <section className="benefits" id="benefits">
        <div className="container">
          <div className="section-header">
            <h2>Beneficios Principales</h2>
            <p className="section-subtitle">Por qué elegir PharmSync</p>
          </div>

          <div className="benefits-grid">
            {/* Benefit 1 */}
            <div className="benefit-item">
              <div className="benefit-icon">⏱️</div>
              <h3>Ahorro de Tiempo</h3>
              <p>
                Reduce hasta un 70% el tiempo en tareas administrativas. Automatiza procesos repetitivos y enfócate en lo que realmente importa: tus clientes
              </p>
              <ul className="benefit-list">
                <li>✓ Automatización de pedidos</li>
                <li>✓ Reportes generados automáticamente</li>
                <li>✓ Gestión de personal simplificada</li>
              </ul>
            </div>

            {/* Benefit 2 */}
            <div className="benefit-item">
              <div className="benefit-icon">🤖</div>
              <h3>Automatización Completa</h3>
              <p>
                Deja que nuestro sistema trabaje por ti 24/7. Procesos inteligentes que aprenden de tu negocio y se adaptan automáticamente
              </p>
              <ul className="benefit-list">
                <li>✓ Alertas de vencimiento</li>
                <li>✓ Sugerencias de reorden</li>
                <li>✓ Integración con proveedores</li>
              </ul>
            </div>

            {/* Benefit 3 */}
            <div className="benefit-item">
              <div className="benefit-icon">💬</div>
              <h3>Soporte Premium</h3>
              <p>
                Nuestro equipo de especialistas está disponible para ti. Soporte técnico 24/7, capacitación personalizada y actualizaciones continuas
              </p>
              <ul className="benefit-list">
                <li>✓ Chat en vivo disponible</li>
                <li>✓ Capacitación personalizada</li>
                <li>✓ Actualizaciones sin costo</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="features-highlight">
        <div className="container">
          <div className="highlight-grid">
            <div className="highlight-item">
              <span className="highlight-number">+5000</span>
              <p>Farmacias satisfechas</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">99.9%</span>
              <p>Disponibilidad del servicio</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">24/7</span>
              <p>Soporte técnico</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">3 min</span>
              <p>Tiempo promedio de respuesta</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="final-cta" id="cta">
        <div className="cta-content">
          <h2>¿Listo para transformar tu farmacia?</h2>
          <p>
            Únete a miles de farmacias que ya están automatizando sus procesos y mejorando sus ganancias
          </p>
          <div className="cta-buttons">
            <button className="btn btn-primary btn-large">Empieza Ahora - Es Gratis</button>
            <button className="btn btn-outline btn-large">Agendar una Llamada</button>
          </div>
          <p className="cta-disclaimer">
            Sin tarjeta de crédito requerida • Acceso inmediato • Cancelable en cualquier momento
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>PharmSync</h4>
            <p>Automatización para el futuro de las farmacias</p>
          </div>
          <div className="footer-section">
            <h4>Producto</h4>
            <ul>
              <li><a href="#features">Características</a></li>
              <li><a href="#pricing">Precios</a></li>
              <li><a href="#security">Seguridad</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Soporte</h4>
            <ul>
              <li><a href="#help">Centro de ayuda</a></li>
              <li><a href="#docs">Documentación</a></li>
              <li><a href="#contact">Contacto</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contacto</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">email</span>
                <a href="mailto:info@pharmsync.com">info@pharmsync.com</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">phone</span>
                <a href="tel:+34912345678">+34 912 345 678</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">photo_camera</span>
                <a href="https://instagram.com/pharmsync" target="_blank" rel="noopener noreferrer">@pharmsync</a>
              </div>
            </div>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacidad</a></li>
              <li><a href="#terms">Términos</a></li>
              <li><a href="#compliance">Cumplimiento</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 PharmSync. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
