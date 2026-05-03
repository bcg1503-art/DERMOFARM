import React, { useState } from 'react';
import '../styles/AIPage.css';

export default function AIPage() {
  const [activeTab, setActiveTab] = useState('content');
  const [contentInput, setContentInput] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [contentType, setContentType] = useState('product-description');
  const [tone, setTone] = useState('professional');

  // Plantillas de contenido predefinidas especializadas para el sector farmacéutico
  const contentTemplates = {
    'product-description': {
      title: 'Descripción de Producto',
      prompt: 'Genera una descripción detallada y profesional para productos farmacéuticos cumpliendo normativas del sector',
      placeholder: 'Ej: Crema hidratante facial con ácido hialurónico para uso diario, formulación dermatológica...',
      examples: [
        'Vitamina C 1000mg - Complemento nutricional con antioxidantes',
        'Protector solar SPF 50+ de amplio espectro resistente al agua',
        'Suero facial con retinol de liberación prolongada para uso nocturno'
      ]
    },
    'blog-post': {
      title: 'Artículo de Blog',
      prompt: 'Crea artículos informativos sobre salud, bienestar y cuidados farmacéuticos con base científica',
      placeholder: 'Ej: Los beneficios clínicamente demostrados de la vitamina D en el sistema inmunitario...',
      examples: [
        'Guía completa sobre el cuidado de la piel sensible y reactiva',
        '5 hábitos científicamente probados para mejorar tu salud digestiva',
        'La importancia de los probióticos en la microbiota intestinal'
      ]
    },
    'social-media': {
      title: 'Contenido para Redes Sociales',
      prompt: 'Genera contenido atractivo y educativo para redes sociales sobre productos y salud farmacéutica',
      placeholder: 'Ej: Nuevo lanzamiento de nuestra línea de productos dermatológicos orgánicos certificados...',
      examples: [
        'Promoción de verano en protectores solares con filtros minerales',
        'Tip del día: La importancia de la hidratación para la salud cutánea',
        'Conoce nuestro nuevo producto antienvejecimiento con péptidos'
      ]
    },
    'email-marketing': {
      title: 'Email Marketing',
      prompt: 'Crea emails profesionales y efectivos para campañas de marketing farmacéutico',
      placeholder: 'Ej: Oferta especial para clientes frecuentes en productos dermatológicos de alta gama...',
      examples: [
        'Newsletter mensual con novedades y avances científicos',
        'Promoción exclusiva para miembros del programa de fidelización',
        'Recordatorio de stock limitado en productos de temporada'
      ]
    }
  };

  // Tonos de comunicación especializados para el sector farmacéutico
  const tones = [
    { id: 'professional', label: 'Profesional Médico', icon: 'medical_services', description: 'Tono clínico y técnico para profesionales de la salud' },
    { id: 'friendly', label: 'Cercano', icon: 'sentiment_satisfied', description: 'Tono amigable y educativo para el público general' },
    { id: 'technical', label: 'Científico', icon: 'science', description: 'Lenguaje técnico con base científica y referencias' },
    { id: 'promotional', label: 'Comercial', icon: 'campaign', description: 'Tono persuasivo enfocado en beneficios y ventas' }
  ];

  const generateContent = async () => {
    if (!contentInput.trim()) return;
    
    setIsGenerating(true);
    
    // Simulación de generación de contenido (en producción, aquí iría la llamada a una API real)
    setTimeout(() => {
      let generated = '';
      
      switch(contentType) {
        case 'product-description':
          generated = generateProductDescription(contentInput);
          break;
        case 'blog-post':
          generated = generateBlogPost(contentInput);
          break;
        case 'social-media':
          generated = generateSocialMedia(contentInput);
          break;
        case 'email-marketing':
          generated = generateEmailMarketing(contentInput);
          break;
        default:
          generated = generateGenericContent(contentInput);
      }
      
      setGeneratedContent(generated);
      setIsGenerating(false);
    }, 2000);
  };

  const generateProductDescription = (input) => {
    const templates = [
      `**${input}**\n\nDescubre la excelencia farmacéutica con nuestro producto innovador. Formulado con los más altos estándares de calidad, este producto ofrece resultados visibles y duraderos.\n\n**Beneficios principales:**\n- Fórmula hipoalergénica y dermatológicamente testada\n- Ingredientes activos de origen natural\n- Rápida absorción y máxima eficacia\n- Apto para todo tipo de piel\n\n**Modo de empleo:**\nAplicar sobre la piel limpia con suaves movimientos circulares hasta su completa absorción. Utilizar preferentemente por las mañanas.\n\n**Presentación:**\nEnvase de 50ml con dosificador preciso para facilitar la aplicación.\n\n**Precauciones:**\nMantener fuera del alcance de los niños. No utilizar en caso de hipersensibilidad a alguno de sus componentes.`,
      
      `**${input}**\n\nInnovación y eficacia se unen en este producto farmacéutico de última generación. Desarrollado por nuestro equipo de expertos, ofrece una solución integral para tus necesidades de cuidado personal.\n\n**Características destacadas:**\n- Tecnología de liberación prolongada\n- Composición libre de parabenos\n- Testado bajo control dermatológico\n- Resultados comprobados clínicamente\n\n**Indicaciones:**\nIdeal para el cuidado diario de la piel, proporcionando hidratación intensa y protección duradera contra factores ambientales.\n\n**Ingredientes clave:**\n- Ácido hialurónico de alto peso molecular\n- Vitamina E antioxidante\n- Extractos botánicos naturales\n\n**Formato:**\nPresentación en envase airless de 30ml para preservar la estabilidad del producto.`
    ];
    
    return templates[Math.floor(Math.random() * templates.length)];
  };

  const generateBlogPost = (input) => {
    return `# ${input}\n\n## Introducción\n\nEn el mundo actual de la salud y el bienestar, es fundamental mantenerse informado sobre las últimas innovaciones y descubrimientos que pueden mejorar nuestra calidad de vida. Hoy exploramos un tema de gran relevancia que impacta directamente en tu salud cotidiana.\n\n## ¿Qué necesitas saber?\n\nLa investigación científica ha demostrado que mantener hábitos saludables y utilizar productos de calidad farmacéutica es esencial para prevenir enfermedades y mantener un óptimo estado de bienestar.\n\n### Puntos clave:\n\n1. **Prevención**: La mejor estrategia es siempre la prevención\n2. **Calidad**: Elegir productos certificados garantiza seguridad y eficacia\n3. **Consistencia**: La regularidad en el uso de productos es fundamental\n4. **Asesoramiento**: Consultar siempre con profesionales de la salud\n\n## Recomendaciones expertas\n\nNuestros especialistas recomiendan incorporar estos productos en tu rutina diaria, siguiendo siempre las indicaciones del prospecto y manteniendo una comunicación constante con tu médico o farmacéutico.\n\n## Conclusión\n\nLa inversión en salud es siempre la mejor decisión. Con los productos adecuados y el conocimiento necesario, puedes alcanzar un estado de bienestar óptimo y mantener tu salud en las mejores condiciones.\n\n---\n\n*Nota: Este artículo tiene fines informativos. Consulta siempre a un profesional de la salud antes de iniciar cualquier tratamiento.*`;
  };

  const generateSocialMedia = (input) => {
    const templates = [
      `¡Novedad exclusiva! ${input} \n\nLlega nuestro producto más esperado del año. Formulado con los mejores ingredientes y tecnología de vanguardia. \n\n¿Por qué te encantará? \n- Resultados visibles en días \n- Composición 100% segura \n- Ideal para toda la familia \n\n¡No te quedes sin el tuyo! \n\n#Salud #Bienestar #Innovación #Farmacia #Calidad`,
      
      `¡Atención! ${input} \n\nDescubre el secreto de miles de clientes satisfechos. Nuestro producto revolucionario está cambiando las reglas del juego. \n\nBeneficios que marcan la diferencia: \n- Eficacia comprobada \n- Precio especial de lanzamiento \n- Envío gratis en pedidos mayores a 30$ \n\n¡Pide ahora y recibe un regalo exclusivo! \n\n#Promoción #SaludYBienestar #Oferta #CalidadFarmacéutica`,
      
      `¿Buscas lo mejor para tu salud? ${input} \n\nTe presentamos nuestra solución definitiva. Desarrollada por expertos, aprobada por miles. \n\n¿Qué hace único a nuestro producto? \n- Ingredientes naturales puros \n- Certificación internacional \n- Garantía de satisfacción \n\n¡Prueba la diferencia hoy mismo! \n\n#Innovación #SaludNatural #Calidad #Confianza`
    ];
    
    return templates[Math.floor(Math.random() * templates.length)];
  };

  const generateEmailMarketing = (input) => {
    return `Asunto: ${input}\n\nEstimado cliente,\n\nQueremos compartir contigo una excelente noticia que sin duda mejorará tu experiencia de compra y bienestar.\n\n**OFERTA ESPECIAL - TIEMPO LIMITADO**\n\n${input}\n\nHemos preparado para ti una selección exclusiva de productos farmacéuticos de la más alta calidad, ahora con un descuento especial que no querrás perderte.\n\n**¿Qué ofrecemos?**\n\n- 20% de descuento en tu próxima compra\n- Envío gratuito en pedidos superiores a 40$\n- Asesoramiento personalizado sin costo\n- Garantía de satisfacción del 100%\n\n**¿Cómo aprovechar esta oferta?**\n\n1. Visita nuestra tienda online\n2. Selecciona tus productos favoritos\n3. Aplica el código: BIENESTAR20\n4. Recibe tu pedido en 24-48 horas\n\n**Atención al cliente:**\n\nNuestro equipo de farmacéuticos está disponible para resolver cualquier duda que puedas tener. No dudes en contactarnos.\n\nTeléfono: +34 900 123 456\nEmail: info@farmacia.com\n\nEsta oferta es válida hasta el final del mes. ¡No dejes pasar esta oportunidad!\n\nSaludos cordiales,\n\nTu equipo de confianza\n\n---\n\n*Este correo electrónico contiene información promocional. Si no deseas recibir más comunicaciones, haz clic aquí para darte de baja.*`;
  };

  const generateGenericContent = (input) => {
    return `**${input}**\n\nContenido generado automáticamente por nuestro sistema de IA. Este texto ha sido creado específicamente para satisfacer tus necesidades de contenido farmacéutico.\n\nCaracterísticas del contenido generado:\n- 100% original y personalizado\n- Optimizado para tu audiencia objetivo\n- Cumple con las normativas del sector\n- Listo para usar inmediatamente\n\nPara obtener mejores resultados, te recomendamos revisar y ajustar el contenido según tus necesidades específicas.`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    alert('Contenido copiado al portapapeles');
  };

  const downloadContent = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `contenido-generado-${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="ai-page">
      <div className="ai-container">
        {/* Header */}
        <header className="ai-header">
          <div className="ai-header-content">
            <div className="ai-title-section">
              <h1 className="ai-main-title">
                <span className="ai-icon">smart_toy</span>
                Asistente de IA DERMOFARM
              </h1>
              <p className="ai-subtitle">
                Plataforma avanzada de generación automática de contenido farmacéutico con inteligencia artificial. 
                Crea descripciones de productos, artículos de blog, contenido para redes sociales y emails marketing 
                optimizados para el sector farmacéutico.
              </p>
            </div>
            <div className="ai-stats">
              <div className="stat-item">
                <span className="stat-number">10,000+</span>
                <span className="stat-label">Contenidos generados</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">98%</span>
                <span className="stat-label">Satisfacción</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Disponibilidad</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="ai-main">
          <div className="ai-content-grid">
            {/* Left Panel - Configuration */}
            <div className="ai-config-panel">
              <div className="config-section">
                <h3 className="config-title">Tipo de Contenido Farmacéutico</h3>
                <div className="content-types">
                  {Object.entries(contentTemplates).map(([key, template]) => (
                    <button
                      key={key}
                      className={`content-type-btn ${contentType === key ? 'active' : ''}`}
                      onClick={() => setContentType(key)}
                    >
                      <span className="content-icon">description</span>
                      <div className="content-info">
                        <span className="content-name">{template.title}</span>
                        <span className="content-desc">{template.prompt}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="config-section">
                <h3 className="config-title">Tono de Comunicación</h3>
                <div className="tone-selector">
                  {tones.map((toneOption) => (
                    <button
                      key={toneOption.id}
                      className={`tone-btn ${tone === toneOption.id ? 'active' : ''}`}
                      onClick={() => setTone(toneOption.id)}
                      title={toneOption.description}
                    >
                      <span className="tone-icon">{toneOption.icon}</span>
                      <span className="tone-label">{toneOption.label}</span>
                    </button>
                  ))}
                </div>
                <p className="tone-description">
                  {tones.find(t => t.id === tone)?.description}
                </p>
              </div>

              <div className="config-section">
                <h3 className="config-title">Ejemplos de Uso</h3>
                <p className="examples-description">
                  Haz clic en cualquier ejemplo para comenzar rápidamente con contenido realista
                </p>
                <div className="examples-list">
                  {contentTemplates[contentType].examples.map((example, index) => (
                    <button
                      key={index}
                      className="example-btn"
                      onClick={() => setContentInput(example)}
                    >
                      "{example}"
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Center Panel - Input/Output */}
            <div className="ai-workspace">
              <div className="workspace-section">
                <h3 className="workspace-title">Información del Producto o Tema</h3>
                <p className="input-description">
                  Describe el producto farmacéutico, tema de salud o información que quieres incluir en el contenido generado. 
                  Sé específico sobre ingredientes, beneficios, usos o características clave.
                </p>
                <textarea
                  className="content-input"
                  placeholder={contentTemplates[contentType].placeholder}
                  value={contentInput}
                  onChange={(e) => setContentInput(e.target.value)}
                  rows={6}
                />
                <button
                  className="generate-btn"
                  onClick={generateContent}
                  disabled={!contentInput.trim() || isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <span className="loading-spinner">autorenew</span>
                      Generando contenido farmacéutico...
                    </>
                  ) : (
                    <>
                      <span className="generate-icon">auto_awesome</span>
                      Generar Contenido Especializado
                    </>
                  )}
                </button>
              </div>

              {generatedContent && (
                <div className="workspace-section">
                  <div className="output-header">
                    <h3 className="workspace-title">Contenido Generado</h3>
                    <div className="output-actions">
                      <button className="action-btn" onClick={copyToClipboard}>
                        <span>content_copy</span>
                        Copiar
                      </button>
                      <button className="action-btn" onClick={downloadContent}>
                        <span>download</span>
                        Descargar
                      </button>
                    </div>
                  </div>
                  <div className="content-output">
                    <pre>{generatedContent}</pre>
                  </div>
                </div>
              )}
            </div>

            {/* Right Panel - Features */}
            <div className="ai-features-panel">
              <div className="feature-card">
                <div className="feature-icon">speed</div>
                <h4>Generación Ultra Rápida</h4>
                <p>Contenido farmacéutico profesional en segundos</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">psychology</div>
                <h4>IA Especializada</h4>
                <p>Modelos entrenados específicamente para el sector salud</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">verified</div>
                <h4>Cumplimiento Normativo</h4>
                <p>Contenido que cumple regulaciones farmacéuticas</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">medical_services</div>
                <h4>Base Científica</h4>
                <p>Contenido con fundamentos médicos y científicos</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">tune</div>
                <h4>Personalización Avanzada</h4>
                <p>Adapta tono, estilo y nivel técnico</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">security</div>
                <h4>Confidencialidad</h4>
                <p>Tus datos y contenidos están protegidos</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
