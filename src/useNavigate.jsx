import React from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function Desglose() {
  const navigate = useNavigate();

  return (
    <div className="desglose-page">
      <nav className="navbar">
        <h2 className="logo">Git Academy</h2>
        <button onClick={() => navigate('/landingdermo')}>Volver al Landing</button>
      </nav>

      <section className="hero">
        <h1>📊 Desglose Detallado de la Herramienta IA</h1>
        <p>Explora en profundidad cómo funciona y sus características avanzadas.</p>
      </section>

      <section className="details">
        <h2>🔍 Funcionalidades Avanzadas</h2>
        <ul>
          <li><strong>Generación Multi-Idioma:</strong> Crea contenido en español, inglés y más idiomas.</li>
          <li><strong>Optimización SEO:</strong> Textos optimizados para motores de búsqueda.</li>
          <li><strong>Integración con APIs:</strong> Conecta con tus herramientas favoritas.</li>
          <li><strong>Análisis de Rendimiento:</strong> Métricas sobre la efectividad del contenido generado.</li>
        </ul>
      </section>

      <section className="pricing">
        <h2>💰 Planes y Precios</h2>
        <div className="plans">
          <div className="plan">
            <h3>Gratis</h3>
            <p>10 generaciones al mes</p>
            <button>Empezar</button>
          </div>
          <div className="plan">
            <h3>Pro</h3>
            <p>$9.99/mes - Generaciones ilimitadas</p>
            <button>Suscribirse</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Git Academy</p>
      </footer>
    </div>
  );
}

export default Desglose;