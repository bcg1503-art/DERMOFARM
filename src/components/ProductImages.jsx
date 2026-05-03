// Generador de imágenes SVG realistas para productos dermatológicos

export const SensilisCremaImage = () => (
  <svg width="200" height="250" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg">
    {/* Frasco de vidrio */}
    <defs>
      <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#e8f4f8" />
        <stop offset="50%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#d0e8f0" />
      </linearGradient>
      <linearGradient id="creamGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#f5e6d3" />
        <stop offset="100%" stopColor="#e8d4b8" />
      </linearGradient>
    </defs>
    
    {/* Tapa dorada */}
    <ellipse cx="100" cy="35" rx="25" ry="8" fill="#d4a574" />
    <rect x="80" y="35" width="40" height="8" fill="#c4956a" />
    
    {/* Cuello del frasco */}
    <path d="M 85 43 L 80 55 L 120 55 L 115 43 Z" fill="url(#glassGradient)" stroke="#a0c0d0" strokeWidth="1" />
    
    {/* Cuerpo principal */}
    <ellipse cx="100" cy="80" rx="45" ry="35" fill="url(#glassGradient)" stroke="#a0c0d0" strokeWidth="2" />
    <path d="M 60 85 Q 55 120 60 150 Q 65 170 100 180 Q 135 170 140 150 Q 145 120 140 85" fill="url(#glassGradient)" stroke="#a0c0d0" strokeWidth="2" />
    
    {/* Crema dentro */}
    <ellipse cx="100" cy="130" rx="38" ry="30" fill="url(#creamGradient)" />
    
    {/* Etiqueta */}
    <rect x="65" y="100" width="70" height="45" fill="#f0f0f0" stroke="#999" strokeWidth="1" rx="3" />
    <text x="100" y="115" fontSize="12" fontWeight="bold" textAnchor="middle" fill="#4a9b6d">Sensilis</text>
    <text x="100" y="130" fontSize="9" textAnchor="middle" fill="#333">Antiedad</text>
    <text x="100" y="142" fontSize="8" textAnchor="middle" fill="#666">Intensivo</text>
    
    {/* Reflejo de luz */}
    <ellipse cx="75" cy="70" rx="15" ry="20" fill="white" opacity="0.4" />
  </svg>
);

export const Cumlaude = () => (
  <svg width="200" height="250" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bottleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f0f5fa" />
        <stop offset="50%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#e8f0f8" />
      </linearGradient>
      <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#e8d5f2" />
        <stop offset="100%" stopColor="#d4b8e8" />
      </linearGradient>
    </defs>
    
    {/* Tapa rosada */}
    <rect x="85" y="25" width="30" height="12" fill="#f29fc4" rx="2" />
    <ellipse cx="100" cy="25" rx="15" ry="6" fill="#f5a8d0" />
    
    {/* Botella con bomba */}
    <path d="M 75 37 L 70 80 Q 68 150 75 190 L 125 190 Q 132 150 130 80 L 125 37 Z" fill="url(#bottleGrad)" stroke="#b0d5f0" strokeWidth="1.5" />
    
    {/* Líquido */}
    <path d="M 72 100 L 70 150 L 130 150 L 128 100 Z" fill="url(#liquidGrad)" />
    
    {/* Tubo de bomba */}
    <line x1="100" y1="37" x2="100" y2="75" stroke="#999" strokeWidth="2" />
    
    {/* Etiqueta */}
    <rect x="75" y="110" width="50" height="40" fill="#ffe8f5" stroke="#f29fc4" strokeWidth="1" rx="3" />
    <text x="100" y="125" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#d4359a">Cumlaude</text>
    <text x="100" y="137" fontSize="8" textAnchor="middle" fill="#666">Higiene</text>
    <text x="100" y="147" fontSize="8" textAnchor="middle" fill="#666">Íntima</text>
    
    {/* Brillo */}
    <ellipse cx="80" cy="60" rx="12" ry="30" fill="white" opacity="0.3" />
  </svg>
);

export const RilastilImage = () => (
  <svg width="200" height="250" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="premiumGlass" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#faf5f0" />
        <stop offset="50%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#f5e8e0" />
      </linearGradient>
      <linearGradient id="premiumCream" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fff3e0" />
        <stop offset="100%" stopColor="#ffe0b2" />
      </linearGradient>
    </defs>
    
    {/* Tapa plateada elegante */}
    <ellipse cx="100" cy="32" rx="22" ry="8" fill="#e8e8e8" />
    <rect x="82" y="32" width="36" height="10" fill="#d4d4d4" />
    <ellipse cx="100" cy="42" rx="20" ry="6" fill="#f0f0f0" />
    
    {/* Cuello */}
    <path d="M 82 48 L 76 60 L 124 60 L 118 48 Z" fill="url(#premiumGlass)" stroke="#ddd" strokeWidth="1" />
    
    {/* Frasco principal */}
    <ellipse cx="100" cy="90" rx="48" ry="38" fill="url(#premiumGlass)" stroke="#ddd" strokeWidth="1.5" />
    <path d="M 58 95 Q 52 135 58 165 Q 65 185 100 195 Q 135 185 142 165 Q 148 135 142 95" fill="url(#premiumGlass)" stroke="#ddd" strokeWidth="1.5" />
    
    {/* Crema premium */}
    <ellipse cx="100" cy="135" rx="40" ry="32" fill="url(#premiumCream)" />
    
    {/* Etiqueta de lujo */}
    <rect x="60" y="105" width="80" height="50" fill="#faf5f0" stroke="#d4a574" strokeWidth="2" rx="4" />
    <text x="100" y="125" fontSize="13" fontWeight="bold" textAnchor="middle" fill="#c41e3a">Rilastil</text>
    <line x1="75" y1="130" x2="125" y2="130" stroke="#d4a574" strokeWidth="1" />
    <text x="100" y="143" fontSize="10" textAnchor="middle" fill="#333">Premium</text>
    <text x="100" y="155" fontSize="9" textAnchor="middle" fill="#666">Antiedad</text>
    
    {/* Reflejo premium */}
    <ellipse cx="70" cy="75" rx="18" ry="25" fill="white" opacity="0.35" />
  </svg>
);

export const ComodynesImage = () => (
  <svg width="200" height="250" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="packGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="50%" stopColor="#f5f5f5" />
        <stop offset="100%" stopColor="#eeeeee" />
      </linearGradient>
    </defs>
    
    {/* Caja de toallitas */}
    <rect x="50" y="40" width="100" height="130" fill="url(#packGrad)" stroke="#999" strokeWidth="2" rx="5" />
    
    {/* Línea superior */}
    <line x1="50" y1="55" x2="150" y2="55" stroke="#ddd" strokeWidth="1" />
    
    {/* Logo Comodynes */}
    <rect x="60" y="50" width="80" height="25" fill="#7c3aed" rx="3" />
    <text x="100" y="68" fontSize="14" fontWeight="bold" textAnchor="middle" fill="white">Comodynes</text>
    
    {/* Sección de información */}
    <text x="100" y="95" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#333">Toallitas</text>
    <text x="100" y="110" fontSize="10" textAnchor="middle" fill="#666">Desmaquillantes</text>
    
    {/* Icono de toallita */}
    <g transform="translate(100, 140)">
      <rect x="-15" y="-15" width="30" height="25" fill="#e8e8e8" stroke="#999" strokeWidth="1" rx="2" />
      <line x1="-12" y1="-12" x2="12" y2="8" stroke="#ccc" strokeWidth="1" />
      <line x1="12" y1="-12" x2="-12" y2="8" stroke="#ccc" strokeWidth="1" />
    </g>
    
    {/* Cantidad */}
    <text x="100" y="175" fontSize="9" textAnchor="middle" fill="#999">25 Toallitas</text>
  </svg>
);

export const AxovitalImage = () => (
  <svg width="200" height="250" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bottleGloss" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f0f8f0" />
        <stop offset="50%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#e8f5e8" />
      </linearGradient>
      <linearGradient id="tabletGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#6d28d9" />
      </linearGradient>
    </defs>
    
    {/* Tapa verde */}
    <ellipse cx="100" cy="35" rx="24" ry="8" fill="#059669" />
    <rect x="80" y="35" width="40" height="8" fill="#047857" />
    
    {/* Botella */}
    <path d="M 78 43 L 70 90 Q 65 150 75 185 L 125 185 Q 135 150 130 90 L 122 43 Z" fill="url(#bottleGloss)" stroke="#a8d5ba" strokeWidth="1.5" />
    
    {/* Cápsulas dentro */}
    <circle cx="85" cy="110" r="8" fill="url(#tabletGrad)" />
    <circle cx="100" cy="105" r="8" fill="url(#tabletGrad)" />
    <circle cx="115" cy="110" r="8" fill="url(#tabletGrad)" />
    <circle cx="90" cy="130" r="8" fill="url(#tabletGrad)" />
    <circle cx="110" cy="130" r="8" fill="url(#tabletGrad)" />
    
    {/* Etiqueta */}
    <rect x="70" y="95" width="60" height="50" fill="#f0faf0" stroke="#059669" strokeWidth="1.5" rx="3" />
    <text x="100" y="115" fontSize="11" fontWeight="bold" textAnchor="middle" fill="#059669">Axovital</text>
    <text x="100" y="128" fontSize="9" textAnchor="middle" fill="#333">Vitaminas</text>
    <text x="100" y="140" fontSize="8" textAnchor="middle" fill="#666">Naturales</text>
    
    {/* Reflejo */}
    <ellipse cx="82" cy="70" rx="14" ry="25" fill="white" opacity="0.3" />
  </svg>
);

export const OjosbellImage = () => (
  <svg width="200" height="250" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="eyeCareGlass" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f5f0fa" />
        <stop offset="50%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#ede9f5" />
      </linearGradient>
      <linearGradient id="eyeSerumGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fce4ec" />
        <stop offset="100%" stopColor="#f8bbd0" />
      </linearGradient>
    </defs>
    
    {/* Tapa dorada pequeña */}
    <ellipse cx="100" cy="32" rx="18" ry="7" fill="#d4a574" />
    <rect x="86" y="32" width="28" height="7" fill="#c4956a" />
    
    {/* Botella pequeña elegante */}
    <path d="M 85 39 L 80 50 L 78 120 Q 78 140 100 145 Q 122 140 122 120 L 120 50 L 115 39 Z" fill="url(#eyeCareGlass)" stroke="#ddd" strokeWidth="1" />
    
    {/* Suero dentro */}
    <path d="M 80 90 L 78 120 Q 78 140 100 145 Q 122 140 122 120 L 120 90 Z" fill="url(#eyeSerumGrad)" />
    
    {/* Botellitas redondas decorativas lado a lado (representa contorno ocular) */}
    <ellipse cx="70" cy="170" rx="20" ry="35" fill="url(#eyeCareGlass)" stroke="#ddd" strokeWidth="1.5" />
    <ellipse cx="130" cy="170" rx="20" ry="35" fill="url(#eyeCareGlass)" stroke="#ddd" strokeWidth="1.5" />
    
    <path d="M 70 100 Q 68 150 70 190 L 70 205" fill="url(#eyeSerumGrad)" />
    <path d="M 130 100 Q 132 150 130 190 L 130 205" fill="url(#eyeSerumGrad)" />
    
    {/* Etiqueta principal */}
    <rect x="60" y="75" width="80" height="35" fill="#faf5f5" stroke="#f29fc4" strokeWidth="1.5" rx="3" />
    <text x="100" y="92" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#d4359a">Ojosbel</text>
    <text x="100" y="105" fontSize="9" textAnchor="middle" fill="#666">Eye Care</text>
    
    {/* Icono de ojo */}
    <circle cx="100" cy="225" r="15" fill="#e8d5f2" stroke="#d4a8d8" strokeWidth="1" />
    <circle cx="100" cy="225" r="8" fill="#d4359a" opacity="0.6" />
    <circle cx="103" cy="223" r="3" fill="white" />
  </svg>
);

export const ProductImageComponent = ({ productId, productName, brandName }) => {
  const imageMap = {
    1: <SensilisCremaImage />,
    2: <SensilisCremaImage />,
    3: <Cumlaude />,
    4: <Cumlaude />,
    5: <RilastilImage />,
    6: <RilastilImage />,
    7: <ComodynesImage />,
    8: <ComodynesImage />,
    9: <AxovitalImage />,
    10: <AxovitalImage />,
    11: <OjosbellImage />,
    12: <OjosbellImage />
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)',
      borderRadius: '12px'
    }}>
      {imageMap[productId] || <SensilisCremaImage />}
    </div>
  );
};

export const BrandImageComponent = ({ brandId, brandName }) => {
  const brandImages = {
    1: <SensilisCremaImage />,
    2: <Cumlaude />,
    3: <RilastilImage />,
    4: <ComodynesImage />,
    5: <AxovitalImage />,
    6: <OjosbellImage />
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)',
      borderRadius: '12px'
    }}>
      {brandImages[brandId] || <SensilisCremaImage />}
    </div>
  );
};
