import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/header.css";

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const bgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    gsap.to(bgRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: bgRef.current,
        start: "top top",
        scrub: true,
      },
    });

    gsap.to(textRef.current, {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: textRef.current,
        start: "top top",
        scrub: true,
      },
    });
  }, []);

  return (
    <header className="parallax-header">
      <div className="header-bg" ref={bgRef}></div>
      <div className="header-content" ref={textRef}>
        <Typography variant="h2" className="header-title">
          Agentes IA para tu negocio
        </Typography>
        <Typography variant="h6" className="header-subtitle">
          Automatiza procesos con inteligencia artificial
        </Typography>
        <div className="header-buttons">
          <Button variant="contained" color="primary" component={Link} to="/services">
            Ver Servicios
          </Button>
          <Button variant="outlined" color="inherit" component={Link} to="/contact">
            Contáctanos
          </Button>
        </div>
      </div>
      <AppBar position="static" className="top-nav">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            IA Agents
          </Typography>
          <Button color="inherit" component={Link} to="/">Inicio</Button>
          <Button color="inherit" component={Link} to="/services">Servicios</Button>
          <Button color="inherit" component={Link} to="/contact">Contacto</Button>
        </Toolbar>
      </AppBar>
    </header>
  );
}
