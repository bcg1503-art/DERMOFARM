import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DermofarmDB from '../database/DermofarmDB';
import ForgotPasswordModal from '../components/ForgotPasswordModal';
import '../styles/pages.css';

export default function Login({ setIsLoggedIn, currentUser, setCurrentUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    empresa: '',
    telefono: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const db = new DermofarmDB();

  // Cargar usuario desde localStorage si existe
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('dermofarm_user');
    if (usuarioGuardado) {
      const usuario = JSON.parse(usuarioGuardado);
      setCurrentUser(usuario);
      setIsLoggedIn(true);
      navigate('/');
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validarContraseña = (password) => {
    return password.length >= 8;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (isLogin) {
        // LOGIN
        if (!formData.email || !formData.password) {
          setError('Por favor completa todos los campos');
          setLoading(false);
          return;
        }

        if (!validarEmail(formData.email)) {
          setError('Email no válido');
          setLoading(false);
          return;
        }

        // Buscar usuario en BD
        const usuario = db.getUser(formData.email.trim());

        if (!usuario) {
          setError('❌ Usuario no registrado. Por favor regístrate primero.');
          setLoading(false);
          return;
        }

        // Verificar contraseña (sin espacios extra)
        const passwordIngresada = formData.password.trim();
        const passwordGuardada = usuario.password || '';
        
        console.log('Debug:', {
          passwordIngresada: passwordIngresada,
          passwordGuardada: passwordGuardada,
          coincide: passwordIngresada === passwordGuardada
        });

        if (passwordIngresada !== passwordGuardada) {
          setError('❌ Contraseña incorrecta');
          setLoading(false);
          return;
        }

        // Login exitoso
        setSuccess('✅ ¡Bienvenido ' + usuario.nombre + '!');
        localStorage.setItem('dermofarm_user', JSON.stringify(usuario));
        setCurrentUser(usuario);
        setIsLoggedIn(true);

        setTimeout(() => {
          navigate('/');
        }, 1500);

      } else {
        // REGISTRO
        if (!formData.nombre || !formData.email || !formData.password || !formData.confirmPassword || !formData.empresa) {
          setError('Por favor completa todos los campos requeridos');
          setLoading(false);
          return;
        }

        if (!validarEmail(formData.email)) {
          setError('Email no válido');
          setLoading(false);
          return;
        }

        if (!validarContraseña(formData.password)) {
          setError('La contraseña debe tener mínimo 8 caracteres');
          setLoading(false);
          return;
        }

        if (formData.password !== formData.confirmPassword) {
          setError('Las contraseñas no coinciden');
          setLoading(false);
          return;
        }

        // Verificar si usuario ya existe
        const usuarioExistente = db.getUser(formData.email);
        if (usuarioExistente) {
          setError('❌ Este email ya está registrado. Intenta con otro o inicia sesión.');
          setLoading(false);
          return;
        }

        // Crear nuevo usuario
        const nuevoUsuario = db.createUser({
          nombre: formData.nombre.trim(),
          email: formData.email.trim(),
          password: formData.password.trim(),
          empresa: formData.empresa.trim(),
          telefono: formData.telefono.trim(),
          rol: 'cliente'
        });

        setSuccess('✅ ¡Cuenta creada exitosamente! Iniciando sesión...');
        localStorage.setItem('dermofarm_user', JSON.stringify(nuevoUsuario));
        setCurrentUser(nuevoUsuario);
        setIsLoggedIn(true);

        setTimeout(() => {
          navigate('/');
        }, 1500);
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <section className="login-section">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <h1>{isLogin ? 'Inicia Sesión' : 'Crea tu Cuenta'}</h1>
              <p>
                {isLogin
                  ? 'Accede a tu cuenta DERMOFARM'
                  : 'Únete a DERMOFARM hoy'}
              </p>
            </div>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <form onSubmit={handleSubmit} className="login-form">
              {!isLogin && (
                <div className="form-group">
                  <label>Nombre Completo *</label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    placeholder="Juan García"
                    required={!isLogin}
                    disabled={loading}
                  />
                </div>
              )}

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                  disabled={loading}
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label>Empresa *</label>
                  <input
                    type="text"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleChange}
                    placeholder="Nombre de tu empresa"
                    required={!isLogin}
                    disabled={loading}
                  />
                </div>
              )}

              {!isLogin && (
                <div className="form-group">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    placeholder="+34 XXX XXX XXX"
                    disabled={loading}
                  />
                </div>
              )}

              <div className="form-group">
                <label>Contraseña * {!isLogin && '(mínimo 8 caracteres)'}</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={isLogin ? "Tu contraseña" : "Crea una contraseña segura"}
                  required
                  disabled={loading}
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label>Confirmar Contraseña *</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repite tu contraseña"
                    required={!isLogin}
                    disabled={loading}
                  />
                </div>
              )}

              {isLogin && (
                <div className="remember-forgot">
                  <label>
                    <input type="checkbox" disabled={loading} /> Recuérdame
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    style={{ background: 'none', border: 'none', color: '#1e40af', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}
                    disabled={loading}
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary btn-large btn-block"
                disabled={loading}
              >
                {loading 
                  ? (isLogin ? '🔄 Iniciando sesión...' : '🔄 Creando cuenta...') 
                  : (isLogin ? 'Iniciar Sesión' : 'Crear Cuenta')
                }
              </button>
            </form>

            <div className="login-divider">O</div>

            <div className="social-login">
              <button className="social-btn google" disabled={loading}>
                <span>🔵</span> Continuar con Google
              </button>
              <button className="social-btn microsoft" disabled={loading}>
                <span>💻</span> Continuar con Microsoft
              </button>
            </div>

            <div className="login-toggle">
              <p>
                {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError('');
                    setSuccess('');
                    setFormData({
                      nombre: '',
                      email: '',
                      password: '',
                      confirmPassword: '',
                      empresa: '',
                      telefono: ''
                    });
                  }}
                  className="toggle-btn"
                  disabled={loading}
                >
                  {isLogin ? 'Regístrate aquí' : 'Inicia sesión aquí'}
                </button>
              </p>
            </div>

            <div className="login-footer">
              <p>
                Al continuar, aceptas nuestros{' '}
                <a href="#terms">Términos de Servicio</a> y{' '}
                <a href="#privacy">Política de Privacidad</a>
              </p>
            </div>
          </div>

          <div className="login-info">
            <div className="info-card">
              <div className="info-icon">🔒</div>
              <h3>Seguridad Garantizada</h3>
              <p>Tus datos están protegidos con encriptación de nivel farmacéutico</p>
            </div>

            <div className="info-card">
              <div className="info-icon">⚡</div>
              <h3>Acceso Inmediato</h3>
              <p>Comienza a usar DERMOFARM en menos de 5 minutos</p>
            </div>

            <div className="info-card">
              <div className="info-icon">💬</div>
              <h3>Soporte 24/7</h3>
              <p>Nuestro equipo siempre está disponible para ayudarte</p>
            </div>
          </div>
        </div>
      </section>

      {showForgotPassword && <ForgotPasswordModal onClose={() => setShowForgotPassword(false)} />}
    </div>
  );
}
