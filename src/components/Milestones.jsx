import React from "react";
import "./Milestones.css";

const milestones = [
  { year: "2021", title: "Inicio del proyecto", description: "Se inicia la idea y el desarrollo inicial." },
  { year: "2022", title: "Primer prototipo", description: "Se lanza el primer prototipo funcional." },
  { year: "2023", title: "Expansión del equipo", description: "Se suman nuevos miembros clave al equipo." },
  { year: "2024", title: "Lanzamiento público", description: "El proyecto se lanza al público general." },
  { year: "2025", title: "Reconocimiento internacional", description: "El proyecto recibe premios y reconocimientos." }
];

const Milestones = () => (
  <section className="milestones-section">
    <h2 className="milestones-title">Hitos Cumplidos</h2>
    <div className="milestones-tree">
      {milestones.map((m, idx) => (
        <div className="milestone" key={idx}>
          <div className="milestone-dot" />
          <div className="milestone-content">
            <span className="milestone-year">{m.year}</span>
            <h3>{m.title}</h3>
            <p>{m.description}</p>
          </div>
          {idx !== milestones.length - 1 && <div className="milestone-line" />}
        </div>
      ))}
    </div>
  </section>
);

export default Milestones;
