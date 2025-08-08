import React from "react";
import "./Footer.css";

const Footer = () => (
  <footer className="footer-section">
    <div className="footer-container">
      <div className="footer-brand">
        <h2>IA Agents Parallax</h2>
        <p>Innovando el futuro con inteligencia artificial.</p>
      </div>
      <div className="footer-links">
        <a href="#">Inicio</a>
        <a href="#">Sobre Nosotros</a>
        <a href="#">Hitos</a>
        <a href="#">Equipo</a>
        <a href="#">Contacto</a>
      </div>
      <div className="footer-social">
        <a href="#" aria-label="Twitter"><span>🐦</span></a>
        <a href="#" aria-label="LinkedIn"><span>💼</span></a>
        <a href="#" aria-label="GitHub"><span>💻</span></a>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} IA Agents Parallax. Todos los derechos reservados.</span>
    </div>
  </footer>
);

export default Footer;
