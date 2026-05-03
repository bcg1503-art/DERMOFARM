import React, { useState } from "react";
import "./style.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica de registro aquí
    console.log("Signup:", name, email, password);
  };

  return (
    <div className="landing-page">
      <nav className="navbar">
        <h2 className="logo">Git Academy</h2>
        <div className="links">
          <a href="/landing">Landing</a>
          <a href="/login">Login</a>
          <a href="/dashboard">Dashboard</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Regístrate</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
          <button type="submit">Registrarse</button>
        </form>
        <p>¿Ya tienes cuenta? <a href="/login">Inicia sesión</a></p>
      </section>

      <footer className="footer">
        <p>© 2026 Git Academy</p>
      </footer>
    </div>
  );
}

export default Signup;