import React, { useState } from 'react';
import '../styles/pages.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="page-container">
      <section className="page-hero">
        <h1>Contacto</h1>
        <p>Conecta con nuestro equipo de especialistas</p>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Envía tu Mensaje</h2>
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon">✓</div>
                  <h3>¡Mensaje Enviado!</h3>
                  <p>Nos pondremos en contacto contigo pronto</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Nombre *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Teléfono</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+34 XXX XXX XXX"
                      />
                    </div>
                    <div className="form-group">
                      <label>Empresa</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Tu empresa"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Asunto *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Selecciona un asunto</option>
                      <option value="demo">Solicitar Demo</option>
                      <option value="support">Soporte Técnico</option>
                      <option value="partnership">Asociación Comercial</option>
                      <option value="products">Información de Productos</option>
                      <option value="other">Otro</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Mensaje *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Cuéntanos tu consulta..."
                      rows="5"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-large">
                    Enviar Mensaje
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="contact-info-wrapper">
              <h2>Información de Contacto</h2>

              <div className="contact-info-items">
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div className="info-content">
                    <h4>Dirección</h4>
                    <p>Rubí, Barcelona, España</p>
                    <p className="info-subtitle">Sede principal DERMOFARM</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📧</div>
                  <div className="info-content">
                    <h4>Email</h4>
                    <p><a href="mailto:info@dermofarm.es">info@dermofarm.es</a></p>
                    <p><a href="mailto:soporte@dermofarm.es">soporte@dermofarm.es</a></p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📱</div>
                  <div className="info-content">
                    <h4>Teléfono</h4>
                    <p><a href="tel:+34933621234">+34 933 621 234</a></p>
                    <p className="info-subtitle">Lunes a Viernes, 9:00 - 18:00</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">💼</div>
                  <div className="info-content">
                    <h4>Horario de Atención</h4>
                    <p>Lunes a Viernes: 9:00 - 18:00</p>
                    <p>Soporte 24/7 para clientes premium</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h4>Síguenos</h4>
                <div className="social-icons">
                  <a href="#" className="social-link">LinkedIn</a>
                  <a href="#" className="social-link">Facebook</a>
                  <a href="#" className="social-link">Instagram</a>
                  <a href="#" className="social-link">Twitter</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <h2>¿Necesitas ayuda inmediata?</h2>
          <p>Nuestro equipo está disponible para asistirte</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">Chat en Vivo</button>
            <button className="btn btn-secondary">Solicitar Demo</button>
          </div>
        </div>
      </section>
    </div>
  );
}
