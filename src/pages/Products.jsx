import React, { useState } from 'react';
import { ProductImageComponent } from '../components/ProductImages';
import '../styles/pages.css';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [message, setMessage] = useState('');

  // Obtener estado de autenticación desde localStorage
  const isLoggedIn = !!localStorage.getItem('dermofarm_user');
  const currentUser = isLoggedIn ? JSON.parse(localStorage.getItem('dermofarm_user')) : null;

  const addToCart = (product) => {
    if (!isLoggedIn) {
      setMessage('Debes iniciar sesión para añadir productos a la cesta');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    try {
      const cartData = localStorage.getItem(`cart_${currentUser.email}`);
      const cartItems = cartData ? JSON.parse(cartData) : [];
      
      const existingItem = cartItems.find(item => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cartItems.push({
          ...product,
          codigo: product.id.toString(),
          quantity: 1,
          addedAt: new Date().toISOString()
        });
      }

      localStorage.setItem(`cart_${currentUser.email}`, JSON.stringify(cartItems));
      setMessage('Producto añadido a la cesta');
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      console.error('Error al añadir a cesta:', error);
      setMessage('Error al añadir producto');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  const products = [
    {
      id: 1,
      name: 'Sensilis Antiedad Intensivo',
      category: 'Cremas',
      brand: 'Sensilis',
      image: 'https://images.farmacias.com/sensilis-crema-antiedad.jpg',
      price: 32.50,
      description: 'Crema intensiva antiedad con ingredientes naturales',
      features: ['Ingredientes naturales', 'Ecológico', 'Cruelty-free', 'Dermatológicamente testado'],
      details: 'Crema facial de lujo que combina tecnología natural con eficacia dermatológica. Ideal para pieles maduras que buscan resultados sin comprometer sus valores ecológicos.'
    },
    {
      id: 2,
      name: 'Sensilis Premium Rosa Mosqueta',
      category: 'Sérums',
      brand: 'Sensilis',
      image: 'https://images.farmacias.com/sensilis-serum-rosa-mosqueta.jpg',
      price: 28.00,
      description: 'Sérum concentrado de rosa mosqueta pura',
      features: ['100% natural', 'Antienvejecimiento', 'Regenerador', 'Absorción rápida'],
      details: 'Sérum premium con aceite de rosa mosqueta puro, proporciona hidratación profunda y reduce líneas de expresión.'
    },
    {
      id: 3,
      name: 'Cumlaude Lab Higiene Íntima',
      category: 'Higiene Íntima',
      brand: 'Cumlaude Lab',
      image: 'https://images.farmacias.com/cumlaude-higiene-intima.jpg',
      price: 12.90,
      description: 'Soluciones ginecológicas premium para higiene diaria',
      features: ['Fórmulas específicas', 'Clínicamente probado', 'Sin alcohol', 'Hipoalergénico'],
      details: 'Gel de higiene íntima premium con probióticos, desarrollado específicamente para mantener el equilibrio natural.'
    },
    {
      id: 4,
      name: 'Cumlaude Lab Ginedicina',
      category: 'Tratamientos Especializados',
      brand: 'Cumlaude Lab',
      image: 'https://images.farmacias.com/cumlaude-ginedicina.jpg',
      price: 24.50,
      description: 'Tratamiento especializado para molestias ginecológicas',
      features: ['Acción calmante', 'Rápida absorción', 'Confort inmediato', 'Sin irritación'],
      details: 'Producto especializado que alivia molestias y proporciona confort inmediato con fórmula dermatológica probada.'
    },
    {
      id: 5,
      name: 'Rilastil Suractivoxrystal',
      category: 'Cremas',
      brand: 'Rilastil',
      image: 'https://images.farmacias.com/rilastil-crema-antiedad.jpg',
      price: 45.00,
      description: 'Crema de lujo antiedad de última generación italiana',
      features: ['Tecnología avanzada', 'Antienvejecimiento', 'Hidratación profunda', 'Protección UV'],
      details: 'Crema premium de lujo italiana que proporciona resultados visibles en 4 semanas. Textura sedosa y absorción inmediata.'
    },
    {
      id: 6,
      name: 'Rilastil Retinol Intenso',
      category: 'Sérums',
      brand: 'Rilastil',
      image: 'https://images.farmacias.com/rilastil-retinol-serum.jpg',
      price: 38.50,
      description: 'Sérum concentrado de retinol puro italiano',
      features: ['Retinol puro', 'Anti-arrugas profundo', 'Renovación celular', 'Textura ligera'],
      details: 'Sérum nocturno intenso que estimula la renovación celular y reduce visiblemente arrugas profundas.'
    },
    {
      id: 7,
      name: 'Comodynes Toallitas Desmaquillantes',
      category: 'Desmaquillantes',
      brand: 'Comodynes',
      image: 'https://images.farmacias.com/comodynes-toallitas.jpg',
      price: 5.90,
      description: 'Toallitas desmaquillantes prácticas e innovadoras',
      features: ['Práctica', 'Efectiva', 'Múltiples variedades', 'Portátil'],
      details: 'Toallitas suaves que desmaquillan eficazmente sin irritar. Perfectas para viajes y uso diario.'
    },
    {
      id: 8,
      name: 'Comodynes Wipes Sensitive',
      category: 'Desmaquillantes',
      brand: 'Comodynes',
      image: 'https://images.farmacias.com/comodynes-sensitive.jpg',
      price: 6.50,
      description: 'Toallitas especiales para pieles sensibles',
      features: ['Hipersensibles', 'Suave', 'Sin perfume', 'Dermatológicamente testado'],
      details: 'Fórmula especial para pieles sensibles que desmaquilla sin irritación ni tirantez.'
    },
    {
      id: 9,
      name: 'Axovital Colágeno y Elastina',
      category: 'Suplementos',
      brand: 'Axovital',
      image: 'https://images.farmacias.com/axovital-colageno.jpg',
      price: 19.90,
      description: 'Suplemento de colágeno y elastina hidrolizado',
      features: ['Colágeno puro', 'Elastina natural', 'Biodisponible', 'Sabor neutro'],
      details: 'Complemento nutricional que aporta colágeno y elastina para mejorar elasticidad y firmeza de la piel.'
    },
    {
      id: 10,
      name: 'Axovital Vitaminas y Minerales',
      category: 'Suplementos',
      brand: 'Axovital',
      image: 'https://images.farmacias.com/axovital-vitaminas.jpg',
      price: 14.50,
      description: 'Complejo multivitamínico para salud dermatológica',
      features: ['Vitaminas naturales', 'Minerales esenciales', 'Sin químicos', 'Acción sinérgica'],
      details: 'Fórmula equilibrada de vitaminas y minerales que mejora la salud de piel, cabello y uñas.'
    },
    {
      id: 11,
      name: 'Ojosbel Contorno Ocular Premium',
      category: 'Tratamientos Especializados',
      brand: 'Ojosbel',
      image: 'https://images.farmacias.com/ojosbel-contorno-ocular.jpg',
      price: 29.90,
      description: 'Crema premium para el contorno ocular',
      features: ['Antiarrugas profundo', 'Antimanchas', 'Descongestión', 'Hidratación intensiva'],
      details: 'Crema especializada que trata arrugas, ojeras y bolsas bajo los ojos con resultados visibles en 4 semanas.'
    },
    {
      id: 12,
      name: 'Ojosbel Eye Serum Intenso',
      category: 'Sérums',
      brand: 'Ojosbel',
      image: 'https://images.farmacias.com/ojosbel-serum.jpg',
      price: 22.50,
      description: 'Sérum intenso para área ocular',
      features: ['Ligero y rápido', 'Anti-ojeras', 'Anti-bolsas', 'Textura gel'],
      details: 'Sérum gel concentrado que reduce ojeras y bolsas sin dejar residuo graso. Absorción instantánea.'
    }
  ];

  const categories = ['all', ...new Set(products.map(p => p.category))];
  
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>Nuestros Productos</h1>
        <p>Descubre nuestro catálogo completo de dermatológicos y dermocosméticos</p>
      </section>

      <section className="products-section">
        <div className="container">
          {/* Category Filter */}
          <div className="category-filter" style={{ marginBottom: '50px', textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '10px 20px',
                    border: selectedCategory === cat ? '2px solid var(--primary-blue)' : '1px solid var(--medium-gray)',
                    background: selectedCategory === cat ? 'var(--light-blue)' : 'var(--white)',
                    color: selectedCategory === cat ? 'var(--primary-blue)' : 'var(--text-primary)',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    transition: 'var(--transition)',
                    fontSize: '14px',
                    textTransform: 'capitalize'
                  }}
                  className="category-btn"
                >
                  {cat === 'all' ? 'Todos los Productos' : cat}
                </button>
              ))}
            </div>
            <p style={{ marginTop: '20px', color: 'var(--text-secondary)', fontSize: '14px' }}>
              Mostrando {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => {
              const brandColors = {
                'Sensilis': 'linear-gradient(135deg, #4a9b6d 0%, #059669 100%)',
                'Cumlaude Lab': 'linear-gradient(135deg, #f97316 0%, #d97706 100%)',
                'Rilastil': 'linear-gradient(135deg, #ec4899 0%, #d946ef 100%)',
                'Comodynes': 'linear-gradient(135deg, #7c3aed 0%, #1e40af 100%)',
                'Axovital': 'linear-gradient(135deg, #1e40af 0%, #0d9488 100%)',
                'Ojosbel': 'linear-gradient(135deg, #0d9488 0%, #059669 100%)'
              };

              const brandEmojis = {
                'Sensilis': '🌿',
                'Cumlaude Lab': '💊',
                'Rilastil': '✨',
                'Comodynes': '🧴',
                'Axovital': '💪',
                'Ojosbel': '👁️'
              };

              return (
                <div key={product.id} className="product-card">
                  <div style={{
                    width: '100%',
                    height: '200px',
                    borderRadius: '12px',
                    marginBottom: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    border: '2px solid #e5e7eb',
                    position: 'relative'
                  }}>
                    <ProductImageComponent productId={product.id} productName={product.name} />
                  </div>
                  <div className="product-header">
                    <h3>{product.name}</h3>
                    <span className="product-category">{product.category}</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '10px' }}>
                    {product.brand}
                  </p>
                  <p className="product-description" style={{ marginBottom: '15px' }}>{product.description}</p>
                  
                  <div style={{ 
                    background: 'var(--light-gray)',
                    padding: '15px',
                    borderRadius: '8px',
                    marginBottom: '15px'
                  }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.6' }}>
                      {product.details}
                    </p>
                  </div>

                  <div className="product-features">
                    <h4>Características:</h4>
                    <ul>
                      {product.features.map((feature, idx) => (
                        <li key={idx}>✓ {feature}</li>
                      ))}
                    </ul>
                  </div>

                  {message && (
                    <div style={{
                      background: 'var(--light-blue)',
                      color: 'var(--primary-blue)',
                      padding: '10px',
                      borderRadius: '6px',
                      marginBottom: '15px',
                      textAlign: 'center',
                      fontSize: '14px'
                    }}>
                      {message}
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                    <span style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-blue)' }}>
                      {formatPrice(product.price)}
                    </span>
                    <button 
                      className={`btn ${isLoggedIn ? 'btn-primary' : 'btn-outline'}`} 
                      style={{ padding: '10px 20px', fontSize: '14px' }}
                      onClick={() => addToCart(product)}
                      disabled={!isLoggedIn}
                      title={isLoggedIn ? 'Añadir a la cesta' : 'Inicia sesión para añadir a la cesta'}
                    >
                      {isLoggedIn ? 'Añadir a la Cesta' : 'Inicia Sesión'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="custom-manufacturing">
        <div className="container">
          <h2>Servicios de Diseño y Fabricación</h2>
          <p>DERMOFARM también ofrece servicios de diseño y fabricación personalizados para terceros</p>
          <div className="services-grid">
            <div className="service-item">
              <div className="service-icon">🎨</div>
              <h3>Diseño Personalizado</h3>
              <p>Desarrollo de fórmulas a tu medida</p>
            </div>
            <div className="service-item">
              <div className="service-icon">🏭</div>
              <h3>Fabricación</h3>
              <p>Producción con estándares farmacéuticos</p>
            </div>
            <div className="service-item">
              <div className="service-icon">✅</div>
              <h3>Control de Calidad</h3>
              <p>Rigurosos procesos de validación</p>
            </div>
            <div className="service-item">
              <div className="service-icon">🌍</div>
              <h3>Distribución Internacional</h3>
              <p>Alcance global de nuestros productos</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
