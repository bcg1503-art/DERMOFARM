import React from 'react';
import '../styles/pages.css';

export default function Benefits() {
  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>Beneficios Principales</h1>
        <p>Descubre cómo DERMOFARM transforma tu negocio</p>
      </section>

      <section className="main-benefits">
        <div className="container">
          <div className="benefits-grid large">
            {/* Benefit 1: Ahorro de Tiempo */}
            <div className="benefit-card large">
              <div className="benefit-header">
                <span className="benefit-icon large-icon">⏱️</span>
                <h2>Ahorro de Tiempo</h2>
              </div>
              <p className="benefit-intro">
                Reduce hasta un 70% el tiempo en tareas administrativas
              </p>
              
              <div className="benefit-details">
                <h3>Lo que conseguirás:</h3>
                <ul className="benefit-list">
                  <li>✓ Automatización de procesos manuales repetitivos</li>
                  <li>✓ Generación automática de reportes y documentos</li>
                  <li>✓ Gestión simplificada de pedidos y proveedores</li>
                  <li>✓ Control de inventario sin intervención manual</li>
                  <li>✓ Alertas automáticas de eventos críticos</li>
                  <li>✓ Mejor gestión del tiempo del equipo</li>
                </ul>
              </div>

              <div className="benefit-impact">
                <div className="impact-item">
                  <span className="impact-number">70%</span>
                  <span>Menos tiempo administrativo</span>
                </div>
                <div className="impact-item">
                  <span className="impact-number">40h</span>
                  <span>Horas ahorradas por semana</span>
                </div>
                <div className="impact-item">
                  <span className="impact-number">300%</span>
                  <span>ROI en primer año</span>
                </div>
              </div>
            </div>

            {/* Benefit 2: Automatización */}
            <div className="benefit-card large">
              <div className="benefit-header">
                <span className="benefit-icon large-icon">🤖</span>
                <h2>Automatización Completa</h2>
              </div>
              <p className="benefit-intro">
                Deja que nuestro sistema trabaje por ti 24/7
              </p>
              
              <div className="benefit-details">
                <h3>Procesos automatizados:</h3>
                <ul className="benefit-list">
                  <li>✓ Alertas inteligentes de vencimiento de productos</li>
                  <li>✓ Sugerencias automáticas de reorden basadas en AI</li>
                  <li>✓ Integración automática con proveedores</li>
                  <li>✓ Sincronización de datos en tiempo real</li>
                  <li>✓ Generación automática de facturas y comprobantes</li>
                  <li>✓ Backup automático y recuperación de datos</li>
                </ul>
              </div>

              <div className="benefit-impact">
                <div className="impact-item">
                  <span className="impact-number">24/7</span>
                  <span>Funcionamiento continuo</span>
                </div>
                <div className="impact-item">
                  <span className="impact-number">0</span>
                  <span>Errores manuales</span>
                </div>
                <div className="impact-item">
                  <span className="impact-number">∞</span>
                  <span>Escalabilidad sin límites</span>
                </div>
              </div>
            </div>

            {/* Benefit 3: Soporte al Cliente */}
            <div className="benefit-card large">
              <div className="benefit-header">
                <span className="benefit-icon large-icon">💬</span>
                <h2>Mejor Soporte al Cliente</h2>
              </div>
              <p className="benefit-intro">
                Equipo especializado disponible siempre para ti
              </p>
              
              <div className="benefit-details">
                <h3>Nuestro soporte incluye:</h3>
                <ul className="benefit-list">
                  <li>✓ Chat en vivo 24/7 disponible en español</li>
                  <li>✓ Capacitación personalizada para tu equipo</li>
                  <li>✓ Actualizaciones y mejoras sin costo adicional</li>
                  <li>✓ Asesoría especializada en procesos farmacéuticos</li>
                  <li>✓ Soporte técnico prioritario</li>
                  <li>✓ Documentación completa y videotutoriales</li>
                </ul>
              </div>

              <div className="benefit-impact">
                <div className="impact-item">
                  <span className="impact-number">3 min</span>
                  <span>Tiempo promedio respuesta</span>
                </div>
                <div className="impact-item">
                  <span className="impact-number">100%</span>
                  <span>Satisfacción garantizada</span>
                </div>
                <div className="impact-item">
                  <span className="impact-number">∞</span>
                  <span>Soporte sin límites</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="additional-benefits">
        <div className="container">
          <h2>Beneficios Adicionales</h2>
          <div className="additional-grid">
            <div className="additional-item">
              <span className="add-icon">📊</span>
              <h3>Análisis Profundo</h3>
              <p>Dashboards intuitivos con métricas en tiempo real</p>
            </div>
            <div className="additional-item">
              <span className="add-icon">🔐</span>
              <h3>Seguridad Total</h3>
              <p>Encriptación y cumplimiento normativo garantizado</p>
            </div>
            <div className="additional-item">
              <span className="add-icon">💰</span>
              <h3>Reducción de Costos</h3>
              <p>Menos recursos, más eficiencia operativa</p>
            </div>
            <div className="additional-item">
              <span className="add-icon">🌐</span>
              <h3>Acceso Global</h3>
              <p>Desde cualquier lugar, cualquier dispositivo</p>
            </div>
            <div className="additional-item">
              <span className="add-icon">📈</span>
              <h3>Escalabilidad</h3>
              <p>Crece sin límites sin aumentar costos</p>
            </div>
            <div className="additional-item">
              <span className="add-icon">🤝</span>
              <h3>Integración</h3>
              <p>Se conecta con tus sistemas existentes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2>Lo que Dicen Nuestros Clientes</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "DERMOFARM ha transformado completamente nuestros procesos. 
                Ahora podemos enfocarnos en lo que realmente importa: nuestros productos y clientes."
              </p>
              <p className="testimonial-author">— Gerente de Operaciones, Farmacia Premium</p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "El equipo de soporte es excepcional. Respondieron todas nuestras preguntas 
                y nos capacitaron perfectamente. Muy satisfechos con la implementación."
              </p>
              <p className="testimonial-author">— Director de IT, Laboratorio Dermatológico</p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "El ROI fue increíble. Recuperamos la inversión en menos de 6 meses. 
                Ahora es fundamental en nuestro negocio."
              </p>
              <p className="testimonial-author">— CEO, Distribuidora Cosmética</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
