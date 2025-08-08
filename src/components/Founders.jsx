import React from "react";
import "./Founders.css";

const founders = [
  {
    name: "Agustín Cardozo",
    role: "Cofundador & CEO",
    image: "/src/assets/images/_ (1).jpeg",
    description: "Apasionado por la tecnología y la innovación, liderando el proyecto desde su concepción hasta su expansión internacional."
  },
  {
    name: "Segundo Cofundador",
    role: "Cofundador & CTO",
    image: "/src/assets/images/_ (1).jpeg",
    description: "Experto en desarrollo y arquitectura de software, responsable de la visión técnica y la ejecución del producto."
  }
];

const Founders = () => (
  <section className="founders-section">
    <h2 className="founders-title">Conocé a los Cofundadores</h2>
    <div className="founders-content">
      <div className="founder founder-left">
        <img src={founders[0].image} alt={founders[0].name} className="founder-image" />
        <div className="founder-info">
          <h3>{founders[0].name}</h3>
          <span className="founder-role">{founders[0].role}</span>
          <p>{founders[0].description}</p>
        </div>
      </div>
      <div className="founder founder-right">
        <img src={founders[1].image} alt={founders[1].name} className="founder-image" />
        <div className="founder-info">
          <h3>{founders[1].name}</h3>
          <span className="founder-role">{founders[1].role}</span>
          <p>{founders[1].description}</p>
        </div>
      </div>
    </div>
  </section>
);

export default Founders;
