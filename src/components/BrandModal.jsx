import React from 'react';
import { 
  SensilisCremaImage, 
  Cumlaude, 
  RilastilImage, 
  ComodynesImage, 
  AxovitalImage, 
  OjosbellImage 
} from './ProductImages';

export default function BrandModal({ brand, onClose }) {
  if (!brand) return null;

  const brandImages = {
    1: <SensilisCremaImage />,
    2: <Cumlaude />,
    3: <RilastilImage />,
    4: <ComodynesImage />,
    5: <AxovitalImage />,
    6: <OjosbellImage />
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-header">
          <div className="modal-image" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '15px',
            minHeight: '300px',
            background: 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}>
            {brandImages[brand.id]}
          </div>
          <div className="modal-title">
            <h2>{brand.name}</h2>
            <span className="modal-category">{brand.category}</span>
          </div>
        </div>

        <p className="modal-description">{brand.fullDescription}</p>

        <div className="modal-features">
          <h3>✓ Características Principales</h3>
          <ul className="modal-feature-list">
            {brand.features.map((feature, idx) => (
              <li key={idx}>
                <span style={{ color: '#059669', marginRight: '8px', fontWeight: 'bold' }}>●</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-features">
          <h3>ℹ️ Información Adicional</h3>
          <ul className="modal-feature-list">
            {brand.info.map((item, idx) => (
              <li key={idx}>
                <span style={{ color: '#1e40af', marginRight: '8px', fontWeight: 'bold' }}>▸</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}
