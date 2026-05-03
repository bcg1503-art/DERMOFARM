import React from "react";
import "./style.css";

function Profile() {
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
        <h1>Perfil de Usuario</h1>
        <p>Edita tu información personal.</p>
        <form>
          <input type="text" placeholder="Nombre" />
          <input type="email" placeholder="Email" />
          <button>Guardar Cambios</button>
        </form>
      </section>

      <footer className="footer">
        <p>© 2026 Git Academy</p>
      </footer>
    </div>
  );
}

export default Profile;