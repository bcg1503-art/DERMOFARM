import React from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

function Landingdermo() {
  const navigate = useNavigate();

  const handleDesglose = () => {
    navigate('/desglose');
  };

  return (
    <div className="landingdermo">
      {/* Hero Principal */}
      <section className="hero">
        <h1>🚀 Genera contenido automáticamente con IA</h1>
        <p>Ahorra tiempo creando descripciones, emails y posts en segundos</p>
        <button className="btn cta-btn" onClick={handleDesglose}>Probar ahora</button>
      </section>

      {/* Descripción del Producto */}
      <section className="description">
        <h2>🧾 ¿Qué es esta herramienta?</h2>
        <p>Esta herramienta utiliza inteligencia artificial para generar contenido escrito automáticamente a partir de información básica del producto. Solo necesitas proporcionar detalles simples, y la IA crea textos coherentes y atractivos para tus necesidades.</p>
      </section>

      {/* Qué hace el software */}
      <section className="how-it-works">
        <h2>⚙️ Cómo funciona</h2>
        <div className="steps">
          <div className="step">
            <h3>1. Introduce datos del producto</h3>
            <p>Ingresa información básica como nombre, características y público objetivo.</p>
          </div>
          <div className="step">
            <h3>2. Selecciona tipo de contenido</h3>
            <p>Elige entre descripción, email promocional, post para redes sociales, etc.</p>
          </div>
          <div className="step">
            <h3>3. La IA genera el texto automáticamente</h3>
            <p>En segundos, obtén contenido listo para usar, optimizado y personalizado.</p>
          </div>
        </div>
      </section>

      {/* Beneficios Principales */}
      <section className="benefits">
        <h2>⭐ Beneficios principales</h2>
        <ul>
          <li><strong>Ahorro de tiempo:</strong> Crea contenido en minutos en lugar de horas.</li>
          <li><strong>Automatización del contenido:</strong> Elimina tareas repetitivas y enfócate en lo importante.</li>
          <li><strong>Mayor coherencia en textos:</strong> Textos uniformes y profesionales en todos tus canales.</li>
          <li><strong>Mejora de la productividad:</strong> Aumenta tu eficiencia y genera más valor para tu negocio.</li>
        </ul>
      </section>

      {/* Call To Action */}
      <section className="cta-section">
        <h2>🎯 ¿Listo para empezar?</h2>
        <p>Prueba la herramienta gratis y descubre cómo la IA puede transformar tu creación de contenido.</p>
        <button className="btn cta-btn" onClick={handleDesglose}>Generar contenido</button>
      </section>

      <footer className="footer">
        <p>© 2026 Git Academy - Herramienta de IA para contenido</p>
      </footer>
    </div>
  );
}

export default Landingdermo;