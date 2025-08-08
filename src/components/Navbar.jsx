import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Agents IA</div>
      <div className="navbar-links">
        <Link to="/">Esto es para vos si...</Link>
        <Link to="/services">Qué incluye</Link>
        <Link to="/how">Cómo lo hacemos</Link>
        <Link to="/about">Sobre nosotros</Link>
        <Link to="/plan">Plan Marca Personal con IA</Link>
      </div>
      <Link to="/contact" className="navbar-btn">
        Agendar una llamada
      </Link>
    </nav>
  );
}
