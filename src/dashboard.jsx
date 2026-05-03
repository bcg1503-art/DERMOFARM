import React from "react";
import "./style.css";

function Dashboard() {
  return (
    <div className="landing-page">
      <nav className="navbar">
        <h2 className="logo">Git Academy</h2>
        <div className="links">
          <a href="/landing">Landing</a>
          <a href="/login">Login</a>
          <a href="/signup">Registro</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Bienvenido al Dashboard</h1>
        <p>Accede a tus cursos y progreso.</p>
        <button>Ver Cursos</button>
      </section>

      <section className="features">
        <h2>Tus Cursos</h2>
        <div className="features-grid">
          <div className="card">
            <h3>React Basics</h3>
            <p>Progreso: 50%</p>
          </div>
          <div className="card">
            <h3>Componentes</h3>
            <p>Progreso: 30%</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Git Academy</p>
      </footer>
    </div>
  );
}

export default Dashboard;