import React, { useState } from "react";
import "./style.css"; // Reutiliza estilos similares

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica de login aquí
    console.log("Login:", email, password);
  };

  return (
    <div className="landing-page">
      <nav className="navbar">
        <h2 className="logo">Git Academy</h2>
        <div className="links">
          <a href="/landing">Landing</a>
          <a href="/signup">Registro</a>
          <a href="/dashboard">Dashboard</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Iniciar Sesión</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Iniciar Sesión</button>
        </form>
        <p>¿No tienes cuenta? <a href="/signup">Regístrate</a></p>
      </section>

      <footer className="footer">
        <p>© 2026 Git Academy</p>
      </footer>
    </div>
  );
}

export default Login;