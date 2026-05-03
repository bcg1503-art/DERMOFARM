import React from "react";
import "./style.css";

function Home() {
  const courses = [
    { title: "React Basics", desc: "Aprende los fundamentos de React" },
    { title: "Componentes", desc: "Crea componentes reutilizables" },
    { title: "Hooks", desc: "Domina useState y useEffect" },
    { title: "Proyecto Final", desc: "Construye una app completa" }
  ];

  return (
    <div className="app">

      <header className="hero">
        <h1>✨ Git Academy</h1>
        <p>Aprende React de forma moderna y creativa</p>
        <button className="btn">Empezar ahora</button>
      </header>

      <section className="courses">
        <h2>📚 Contenido del Curso</h2>

        <div className="grid">
          {courses.map((course, index) => (
            <div className="card" key={index}>
              <h3>{course.title}</h3>
              <p>{course.desc}</p>
              <button>Ver lección</button>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Git Academy</p>
      </footer>

    </div>
  );
}

export default Home;





