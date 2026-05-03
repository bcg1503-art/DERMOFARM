import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BrandModal from '../components/BrandModal';
import { BrandImageComponent } from '../components/ProductImages';
import '../styles/pages.css';

export default function Home() {
  const [selectedBrand, setSelectedBrand] = useState(null);

  const brands = [
    {
      id: 1,
      name: 'Sensilis',
      emoji: '🌿',
      image: 'https://images.farmacias.com/1000/sensilis-logo.jpg',
      category: 'Cosmética Natural',
      shortDescription: 'Cosmética natural y sostenible',
      fullDescription: 'Sensilis es nuestra línea insignia de cosmética natural y ecológica. Desarrollada con ingredientes de origen botánico y formulaciones sostenibles que respetan el medio ambiente. Perfecta para pieles conscientes que buscan eficacia con conciencia ambiental.',
      features: [
        'Ingredientes naturales certificados',
        'Productos ecológicos y biodegradables',
        'Cruelty-free y sin testeo animal',
        'Dermatológicamente testado',
        'Empaques reciclables',
        'Fórmulas innovadoras'
      ],
      info: [
        'Disponible en más de 40 países',
        'Recomendada por dermatólogos',
        'Gama completa facial y corporal',
        'Precios accesibles'
      ]
    },
    {
      id: 2,
      name: 'Cumlaude Lab',
      emoji: '💊',
      image: 'https://images.farmacias.com/1000/cumlaude-lab-logo.jpg',
      category: 'Cuidado Íntimo',
      shortDescription: 'Soluciones ginecológicas premium',
      fullDescription: 'Cumlaude Lab es nuestra línea especializada en salud e higiene íntima femenina. Desarrollada con dermatólogos y ginecólogos, ofrece soluciones específicas para diferentes necesidades y etapas de la vida. Fórmulas con ingredientes activos de probada eficacia.',
      features: [
        'Fórmulas ginecológicas específicas',
        'Clínicamente probado y validado',
        'Sin alcohol ni parabenos',
        'Hipoalergénico y dermatológico',
        'Para pieles sensibles',
        'Desenvolvimiento de expertos'
      ],
      info: [
        'Recomendada por ginecólogos',
        'Productos para todas las edades',
        'Gama completa de tratamientos',
        'Resultados visibles'
      ]
    },
    {
      id: 3,
      name: 'Rilastil',
      emoji: '✨',
      image: 'https://images.farmacias.com/1000/rilastil-logo.jpg',
      category: 'Dermocosmética Italiana',
      shortDescription: 'Dermocosmética avanzada italiana',
      fullDescription: 'Rilastil es nuestra línea premium de dermocosmética italiana de lujo. Incorporada a DERMOFARM, combina tecnología italiana de vanguardia con investigación dermatológica avanzada. Perfecta para pieles que demandan resultados visibles y comprobados científicamente.',
      features: [
        'Tecnología italiana avanzada',
        'Acción antienvejecimiento potente',
        'Hidratación profunda y duradera',
        'Protección solar integrada',
        'Ingredientes de lujo',
        'Textura premium'
      ],
      info: [
        'Línea dermocosmética de lujo',
        'Resultados visibles en 4 semanas',
        'Apta para pieles maduras',
        'Tratamientos especializados'
      ]
    },
    {
      id: 4,
      name: 'Comodynes',
      emoji: '🧴',
      image: 'https://images.farmacias.com/1000/comodynes-logo.jpg',
      category: 'Desmaquillantes',
      shortDescription: 'Toallitas desmaquillantes innovadoras',
      fullDescription: 'Comodynes es nuestra línea revolucionaria de toallitas desmaquillantes prácticas e innovadoras. Con múltiples variedades adaptadas a diferentes tipos de piel, son la solución perfecta para limpiar y desmaquillar en cualquier lugar. Prácticas, efectivas y siempre contigo.',
      features: [
        'Toallitas prácticas y cómodas',
        'Múltiples variedades disponibles',
        'Desmaquilla eficazmente',
        'Para todo tipo de piel',
        'Portátil para viajes',
        'Fórmula delicada'
      ],
      info: [
        'Disponibles en viajes',
        'Diferentes presentaciones',
        'Biodegradables',
        'Fáciles de usar'
      ]
    },
    {
      id: 5,
      name: 'Axovital',
      emoji: '💪',
      image: 'https://images.farmacias.com/1000/axovital-logo.jpg',
      category: 'Suplementos',
      shortDescription: 'Vitaminas y suplementos dermatológicos',
      fullDescription: 'Axovital es nuestra línea de vitaminas y suplementos especializados para la salud dermatológica. Formulados con ingredientes naturales de alta biodisponibilidad, complementan la rutina de cuidado externo con beneficios internos comprobados.',
      features: [
        'Vitaminas naturales de calidad',
        'Alta biodisponibilidad',
        'Sin químicos nocivos',
        'Clínicamente testado',
        'Dosis óptimas',
        'Complemento nutricional'
      ],
      info: [
        'Apoya la salud de la piel',
        'Ingredientes naturales',
        'Fácil absorción',
        'Para todas las edades'
      ]
    },
    {
      id: 6,
      name: 'Ojosbel',
      emoji: '👁️',
      image: 'https://images.farmacias.com/1000/ojosbel-logo.jpg',
      category: 'Cuidado Ocular',
      shortDescription: 'Cuidado especializado del contorno ocular',
      fullDescription: 'Ojosbel es nuestra línea especializada en cuidado premium del contorno ocular. Desarrollada específicamente para la zona más sensible del rostro, con activos potentes que tratan arrugas, ojeras y bolsas. Resultados visibles y eficacia comprobada.',
      features: [
        'Tratamiento antiedad específico',
        'Reduce arrugas y líneas de expresión',
        'Disimula ojeras efectivamente',
        'Reduce bolsas de forma visible',
        'Textura ligera y rápida absorción',
        'Para contorno ocular sensible'
      ],
      info: [
        'Área más sensible del rostro',
        'Resultados en 4 semanas',
        'Compatible con maquillaje',
        'Uso día y noche'
      ]
    }
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            DERMOFARM: Innovación en Dermatología desde 1972
          </h1>
          <p className="hero-subtitle">
            Especialista en productos dermatológicos, dermocosméticos y ginecológicos con presencia internacional
          </p>
          <div className="hero-cta">
            <Link to="/products" className="btn btn-primary">
              Descubre Nuestros Productos
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Conoce Nuestro Software
            </Link>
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

      {/* Marcas Section */}
      <section className="brands-section">
        <div className="container">
          <h2>Nuestras Marcas Líderes</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px', color: 'var(--text-secondary)' }}>
            Haz clic en cualquier marca para ver detalles
          </p>
          <div className="brands-grid">
            {brands.map(brand => (
              <div
                key={brand.id}
                className="brand-card"
                onClick={() => setSelectedBrand(brand)}
                style={{ cursor: 'pointer', position: 'relative' }}
              >
                <div style={{
                  width: '100%',
                  height: '200px',
                  marginBottom: '20px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #e5e7eb',
                  position: 'relative'
                }}>
                  <BrandImageComponent brandId={brand.id} brandName={brand.name} />
                </div>
                <div className="card-icon">{brand.emoji}</div>
                <h3>{brand.name}</h3>
                <span className="product-category">{brand.category}</span>
                <p>{brand.shortDescription}</p>
                <div style={{ marginTop: '15px', fontSize: '14px', color: 'var(--primary-blue)', fontWeight: '600' }}>
                  → Haz clic para más información
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <p>Años de Experiencia</p>
            </div>
            <div className="stat-item">
              <span className="stat-number">6</span>
              <p>Marcas Principales</p>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <p>Países Presentes</p>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <p>Criterios Farmacéuticos</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="final-cta-home">
        <div className="cta-content">
          <h2>¿Listo para transformar con DERMOFARM?</h2>
          <p>Accede a nuestra plataforma de automatización y gestión</p>
          <Link to="/login" className="btn btn-primary btn-large">
            Acceder Ahora
          </Link>
        </div>
      </section>

      {/* Brand Modal */}
      {selectedBrand && (
        <BrandModal brand={selectedBrand} onClose={() => setSelectedBrand(null)} />
      )}
    </div>
  );
}
