import React from 'react';
import '../styles/pages.css';

export default function History() {
  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>Nuestra Historia</h1>
        <p>50+ años de innovación en dermatología</p>
      </section>

      <section className="history-content">
        <div className="container">
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker">1972</div>
              <div className="timeline-content">
                <h3>Fundación de DERMOFARM</h3>
                <p>
                  Nace DERMOFARM S.A.U. en Rubí, Barcelona, con el objetivo de desarrollar productos 
                  dermatológicos innovadores con estrictos criterios farmacéuticos.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">1980s</div>
              <div className="timeline-content">
                <h3>Desarrollo de Marcas Principales</h3>
                <p>
                  Se crean nuestras primeras marcas insignia: Sensilis, Cumlaude Lab y Comodynes. 
                  La empresa se posiciona como referente en el sector dermatológico español.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">1990s</div>
              <div className="timeline-content">
                <h3>Expansión Internacional</h3>
                <p>
                  DERMOFARM comienza su proceso de internacionalización, llegando a numerosos países 
                  en Europa, América Latina y Asia.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">2000s</div>
              <div className="timeline-content">
                <h3>Incorporación de Rilastil</h3>
                <p>
                  Adquisición de la marca italiana Rilastil, ampliando nuestro portafolio con 
                  dermocosmética de lujo y tecnología italiana.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">2010s</div>
              <div className="timeline-content">
                <h3>Innovación Tecnológica</h3>
                <p>
                  Incorporación de Laboratorios Genové y expansión de capacidades de investigación. 
                  Inicio del desarrollo de tecnología blockchain para trazabilidad.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker">2020s</div>
              <div className="timeline-content">
                <h3>Transformación Digital</h3>
                <p>
                  Lanzamiento de plataforma de software de automatización y gestión. Refuerzo de 
                  criterios de sostenibilidad y economía circular en todas las operaciones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="company-values">
        <div className="container">
          <h2>Nuestros Valores</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🔬</div>
              <h3>Innovación</h3>
              <p>
                Investigación continua y desarrollo de nuevas soluciones que transforman 
                el cuidado dermatológico
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">⭐</div>
              <h3>Calidad</h3>
              <p>
                Estrictos criterios farmacéuticos en cada producto, garantizando 
                excelencia y seguridad
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">🌍</div>
              <h3>Sostenibilidad</h3>
              <p>
                Compromiso con el medio ambiente y la economía circular en 
                nuestras formulaciones y procesos
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">💚</div>
              <h3>Responsabilidad</h3>
              <p>
                Ética empresarial y compromiso social con nuestros clientes 
                y comunidades
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="company-highlights">
        <div className="container">
          <h2>Números que Hablan por Sí Solos</h2>
          <div className="highlights-grid">
            <div className="highlight-box">
              <span className="highlight-number">50+</span>
              <p>Años de experiencia en dermatología</p>
            </div>
            <div className="highlight-box">
              <span className="highlight-number">6</span>
              <p>Marcas líderes en el portfolio</p>
            </div>
            <div className="highlight-box">
              <span className="highlight-number">50+</span>
              <p>Países con presencia internacional</p>
            </div>
            <div className="highlight-box">
              <span className="highlight-number">100%</span>
              <p>Criterios farmacéuticos rigurosos</p>
            </div>
            <div className="highlight-box">
              <span className="highlight-number">Rubí</span>
              <p>Sede en Barcelona, España</p>
            </div>
            <div className="highlight-box">
              <span className="highlight-number">∞</span>
              <p>Compromisos de sostenibilidad</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
