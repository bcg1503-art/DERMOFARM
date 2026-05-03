import React from 'react';
import '../styles/pages.css';

export default function About() {
  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>🚀 Nuestro Software de Automatización</h1>
        <p>Solución integral de gestión empresarial para el sector farmacéutico y dermatológico</p>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="about-intro">
            <h2>¿Qué Hacemos?</h2>
            <p className="intro-text">
              DERMOFARM ha desarrollado una plataforma integral de automatización y gestión diseñada 
              específicamente para empresas farmacéuticas, dermatológicas y de comercialización de productos 
              de cuidado personal. Nuestro software gestiona todo el ciclo de vida de sus productos, desde 
              la producción hasta la comercialización, optimizando procesos y maximizando la eficiencia operativa.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-box">
              <div className="feature-icon">📦</div>
              <h3>Gestión de Inventario</h3>
              <p>Control total de stock, trazabilidad de lotes y seguimiento de productos en tiempo real con alertas automáticas</p>
            </div>

            <div className="feature-box">
              <div className="feature-icon">📋</div>
              <h3>Pedidos Inteligentes</h3>
              <p>Sistema de pedidos automatizado con predicción de demanda y alertas inteligentes de reorden</p>
            </div>

            <div className="feature-box">
              <div className="feature-icon">🏭</div>
              <h3>Control de Producción</h3>
              <p>Monitoreo completo de líneas de producción, formulación y control de calidad integrado</p>
            </div>

            <div className="feature-box">
              <div className="feature-icon">📊</div>
              <h3>Reportes y Analytics</h3>
              <p>Dashboards personalizables con KPIs, análisis de ventas y tendencias de mercado en tiempo real</p>
            </div>

            <div className="feature-box">
              <div className="feature-icon">🔐</div>
              <h3>Seguridad Farmacéutica</h3>
              <p>Cumplimiento normativo completo, auditorías detalladas y trazabilidad regulatoria garantizada</p>
            </div>

            <div className="feature-box">
              <div className="feature-icon">🌐</div>
              <h3>Acceso Omnicanal</h3>
              <p>Gestiona desde web, móvil o tablet con sincronización instantánea en la nube con máxima seguridad</p>
            </div>
          </div>
        </div>
      </section>

      <section className="workflow-section">
        <div className="container">
          <h2>Cómo Implementamos DERMOFARM Software</h2>
          <p style={{textAlign: 'center', color: '#6b7280', marginBottom: '60px', fontSize: '16px'}}>
            Un proceso estructurado y probado que garantiza el éxito de tu transformación digital
          </p>
          <div className="workflow-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Análisis Profundo</h3>
              <p>Evaluamos tus procesos actuales, identificamos oportunidades de mejora y diseñamos una solución personalizada</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Implementación</h3>
              <p>Instalamos y configuramos la plataforma adaptada a tus necesidades específicas del negocio</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Capacitación Integral</h3>
              <p>Entrenamos a tu equipo completamente para maximizar el uso de todas las funcionalidades</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Soporte Continuo</h3>
              <p>Acompañamiento dedicado 24/7 para resolver dudas y optimizar tu operación continuamente</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tech-stack">
        <div className="container">
          <h2>Tecnología de Vanguardia</h2>
          <p style={{textAlign: 'center', color: '#6b7280', marginBottom: '60px', fontSize: '16px'}}>
            Infraestructura moderna y segura para tu tranquilidad
          </p>
          <div className="tech-items">
            <div className="tech-item">
              <span className="tech-icon">☁️</span>
              <span>Cloud Computing</span>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🔒</span>
              <span>Encriptación End-to-End</span>
            </div>
            <div className="tech-item">
              <span className="tech-icon">📱</span>
              <span>Aplicación Móvil Nativa</span>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🤖</span>
              <span>IA y Machine Learning</span>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🔄</span>
              <span>Integraciones API</span>
            </div>
            <div className="tech-item">
              <span className="tech-icon">📈</span>
              <span>Business Intelligence</span>
            </div>
          </div>
        </div>
      </section>

      <section style={{padding: '80px 20px', background: 'linear-gradient(135deg, #1e40af 0%, #0d9488 100%)', position: 'relative', overflow: 'hidden'}}>
        <div className="container" style={{position: 'relative', zIndex: 2, textAlign: 'center'}}>
          <h2 style={{fontSize: '36px', fontWeight: '800', color: '#ffffff', marginBottom: '15px'}}>
            ¿Listo para transformar tu operación?
          </h2>
          <p style={{fontSize: '18px', color: 'rgba(255,255,255,0.95)', maxWidth: '600px', margin: '0 auto 30px'}}>
            Únete a empresas líderes que ya confían en DERMOFARM Software para optimizar sus procesos
          </p>
          <a href="/contact" className="btn btn-primary" style={{display: 'inline-block'}}>
            Solicitar Demo Personalizada
          </a>
        </div>
      </section>
    </div>
  );
}
