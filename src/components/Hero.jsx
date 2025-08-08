import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-container">
      <div className="hero-content">
        <h1>¿El caos administrativo te roba tu vocación?</h1>
        <p>
          Dejá que nuestro asistente IA se encargue de tus turnos, mensajes y recordatorios, 
          para que vos te dediques a lo que realmente importa: tus pacientes.
        </p>
        <button className="hero-btn">Agendar una llamada</button>
      </div>
    </section>
  );
}
