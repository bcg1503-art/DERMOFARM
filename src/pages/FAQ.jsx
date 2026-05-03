import React, { useState } from 'react';
import '../styles/pages.css';

export default function FAQ() {
  const [expandedItems, setExpandedItems] = useState({});

  const faqData = [
    {
      id: 1,
      category: 'General',
      question: '¿Qué es DERMOFARM?',
      answer: 'DERMOFARM es una empresa española especializada en dermatología con más de 50 años de experiencia. Desarrollamos, fabricamos y comercializamos productos dermatológicos, dermocosméticos y ginecológicos de calidad premium. Contamos con marcas líderes como Sensilis, Cumlaude Lab, Rilastil, Comodynes, Axovital y Ojosbel.'
    },
    {
      id: 2,
      category: 'General',
      question: '¿Dónde se ubica la empresa?',
      answer: 'Nuestra sede principal está en Rubí, Barcelona, España. Sin embargo, tenemos presencia en más de 50 países alrededor del mundo.'
    },
    {
      id: 3,
      category: 'Productos',
      question: '¿Qué tipos de productos ofrece DERMOFARM?',
      answer: 'Ofrecemos una amplia gama de productos: dermocosméticos (Sensilis, Rilastil), soluciones ginecológicas (Cumlaude Lab), toallitas desmaquillantes (Comodynes), suplementos (Axovital) y cuidado ocular (Ojosbel).'
    },
    {
      id: 4,
      category: 'Productos',
      question: '¿Los productos son seguros y están probados?',
      answer: 'Sí, todos nuestros productos cumplen con estrictos criterios farmacéuticos y están dermatológicamente testados. Utilizamos ingredientes de calidad garantizada y procesos de control rigurosos.'
    },
    {
      id: 5,
      category: 'Software',
      question: '¿Qué es el software de automatización DERMOFARM?',
      answer: 'Es una plataforma integral diseñada para empresas farmacéuticas que automatiza gestión de inventario, pedidos, producción, reportes y cumplimiento normativo. Permite reducir hasta 70% de tareas administrativas.'
    },
    {
      id: 6,
      category: 'Software',
      question: '¿Quién puede usar el software?',
      answer: 'El software está diseñado para empresas farmacéuticas, laboratorios, distribuidoras y farmacias que deseen automatizar sus procesos y mejorar su eficiencia operativa.'
    },
    {
      id: 7,
      category: 'Software',
      question: '¿Es difícil de usar?',
      answer: 'No, nuestro software tiene una interfaz intuitiva y amigable. Además, ofrecemos capacitación personalizada completa para tu equipo, así como documentación y videotutoriales.'
    },
    {
      id: 8,
      category: 'Software',
      question: '¿Es seguro mi información?',
      answer: 'Sí, usamos encriptación end-to-end, cumplimiento normativo farmacéutico, auditorías completas y backup automático. Tus datos están protegidos con los más altos estándares de seguridad.'
    },
    {
      id: 9,
      category: 'Soporte',
      question: '¿Qué tipo de soporte ofrecen?',
      answer: 'Ofrecemos soporte 24/7 mediante chat en vivo, email y teléfono. Incluye capacitación personalizada, asesoría especializada, actualizaciones sin costo y documentación completa.'
    },
    {
      id: 10,
      category: 'Soporte',
      question: '¿Cuál es el tiempo promedio de respuesta?',
      answer: 'Nuestro tiempo promedio de respuesta es de 3 minutos. Para problemas críticos, ofrecemos soporte inmediato disponible 24/7.'
    },
    {
      id: 11,
      category: 'Precios',
      question: '¿Cuáles son los planes de precios?',
      answer: 'Ofrecemos diferentes planes según el tamaño de tu empresa. Puedes comenzar con una demo gratuita, no requiere tarjeta de crédito. Contáctanos para cotización personalizada.'
    },
    {
      id: 12,
      category: 'Precios',
      question: '¿Hay costo de implementación?',
      answer: 'Ofrecemos diferentes opciones: algunos planes incluyen implementación sin costo adicional, mientras que otros ofrecen descuentos especiales. Habla con nuestro equipo de ventas para más detalles.'
    },
    {
      id: 13,
      category: 'Implementación',
      question: '¿Cuánto tiempo toma implementar el software?',
      answer: 'La implementación típica toma entre 2-4 semanas, dependiendo del tamaño de tu empresa y complejidad de tus procesos. Incluye análisis, configuración, capacitación y pruebas.'
    },
    {
      id: 14,
      category: 'Implementación',
      question: '¿Se integra con nuestros sistemas existentes?',
      answer: 'Sí, nuestro software tiene capacidades de integración API robustas. Puede conectarse con tus sistemas actuales sin disrupciones operativas.'
    },
    {
      id: 15,
      category: 'Implementación',
      question: '¿Necesito cambiar mi infraestructura?',
      answer: 'No es necesario. Nuestro software es cloud-based, así que puedes acceder desde cualquier dispositivo con internet. No requiere instalación compleja en tu infraestructura.'
    }
  ];

  const toggleItem = (id) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const categories = [...new Set(faqData.map(item => item.category))];

  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>Preguntas Frecuentes</h1>
        <p>Encuentra respuestas a tus dudas sobre DERMOFARM</p>
      </section>

      <section className="faq-section">
        <div className="container">
          {categories.map(category => (
            <div key={category} className="faq-category">
              <h2 className="category-title">{category}</h2>
              <div className="faq-items">
                {faqData
                  .filter(item => item.category === category)
                  .map(item => (
                    <div
                      key={item.id}
                      className={`faq-item ${expandedItems[item.id] ? 'expanded' : ''}`}
                    >
                      <button
                        className="faq-question"
                        onClick={() => toggleItem(item.id)}
                      >
                        <span className="question-text">{item.question}</span>
                        <span className="faq-toggle">
                          {expandedItems[item.id] ? '−' : '+'}
                        </span>
                      </button>
                      {expandedItems[item.id] && (
                        <div className="faq-answer">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="faq-contact">
        <div className="container">
          <div className="contact-box">
            <h2>¿Aún tienes preguntas?</h2>
            <p>Nuestro equipo está disponible para ayudarte</p>
            <div className="contact-options">
              <a href="/contact" className="btn btn-primary">
                Enviar Mensaje
              </a>
              <a href="tel:+34933621234" className="btn btn-secondary">
                Llamar Ahora
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
