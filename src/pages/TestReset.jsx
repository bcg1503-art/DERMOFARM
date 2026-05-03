import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DermofarmDB from '../database/DermofarmDB';

export default function TestReset() {
  const navigate = useNavigate();
  const db = new DermofarmDB();

  useEffect(() => {
    // Crear usuario de prueba
    const testUser = db.createUser({
      nombre: 'Usuario Prueba',
      email: 'test@example.com',
      password: 'password123',
      telefono: '+34912345678',
      empresa: 'DERMOFARM Test'
    });

    // Generar token de reset
    const resetToken = 'ABC123DEF456';
    const resetExpiry = new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString();

    // Guardar token en el usuario
    db.updateUser('test@example.com', {
      resetToken: resetToken,
      resetTokenExpiry: resetExpiry
    });

    console.log('✅ Usuario de prueba creado');
    console.log('📧 Email: test@example.com');
    console.log('🔐 Token: ' + resetToken);

    // Redirigir a la página de reset después de 1 segundo
    setTimeout(() => {
      navigate('/reset-password?token=ABC123DEF456&email=test%40example.com');
    }, 1000);
  }, []);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e40af 0%, #0d9488 100%)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '12px',
        textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h2 style={{ color: '#1e40af', marginBottom: '10px' }}>⏳ Preparando Reset de Contraseña...</h2>
        <p style={{ color: '#666' }}>
          ✅ Usuario de prueba creado<br/>
          🔗 Redirigiendo a página de reset...<br/>
          <br/>
          <strong>test@example.com</strong><br/>
          <strong>password123</strong>
        </p>
      </div>
    </div>
  );
}
