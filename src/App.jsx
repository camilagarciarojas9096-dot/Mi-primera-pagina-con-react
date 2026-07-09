import { useState } from 'react';
import './App.css'; // Aquí importamos los estilos específicos del componente
import heroImg from './assets/hero.png'; // Ya tienes hero.png en tus assets, ¡vamos a usarla!

function App() {
  // 1. Estado para controlar la interactividad del botón de inscripción
  const [inscripto, setInscripto] = useState(false);

  // 2. Función manejadora del click (Handler)
  const handleInscripcion = () => {
    setInscripto(true);
    
    // Alerta nativa opcional para feedback del alumno
    setTimeout(() => {
      alert("¡Bienvenido al curso en React! Nota cómo el estado cambió toda la interfaz sin recargar.");
    }, 100);
  };

  return (
    <>
      <header className="container">
        <nav className="navbar">
          <div className="logo">EduClass_React</div>
          <ul className="nav-links">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#beneficios">Beneficios</a></li>
          </ul>
        </nav>
      </header>

      <main className="container" id="inicio">
        <section className="hero">
          <div className="hero-content">
            <h1>Aprende Desarrollo Web con React</h1>
            <p>Domina arquitecturas modernas basadas en componentes. El estándar actual que las empresas tecnológicas buscan.</p>
            
            {/* Cambia dinámicamente de clase y texto según el estado */}
            <button 
              className={`btn ${inscripto ? 'btn-success' : ''}`} 
              onClick={handleInscripcion}
              disabled={inscripto}
            >
              {inscripto ? '¡Procesando Registro...!' : '¡Inscribirme Ahora!'}
            </button>
          </div>
          
          <div className="hero-image">
            {/* Si el alumno se inscribe, la tarjeta o imagen reacciona al momento */}
            <div className={`visual-box ${inscripto ? 'visual-success' : ''}`}>
              {inscripto ? (
                <div className="success-message">
                  <h2>¡Felicidades! 🎉</h2>
                  <p>Cupo Asegurado en React</p>
                </div>
              ) : (
                <img src={heroImg} alt="Vista previa del curso" className="hero-img-element" />
              )}
            </div>
          </div>
        </section>
      </main>

      {/* SECCIÓN DE BENEFICIOS */}
      <section className="features" id="beneficios">
        <div className="container">
          <h2 className="section-title">¿Por qué React?</h2>
          <div className="grid">
            <div className="card">
              <h3>Basado en Componentes</h3>
              <p>Escribe el código una sola vez y reutilízalo en cualquier parte de tu aplicación.</p>
            </div>
            <div className="card">
              <h3>Estado Dinámico</h3>
              <p>La interfaz se actualiza de forma automática e inteligente en cuanto cambian tus datos.</p>
            </div>
            <div className="card">
              <h3>Alto Rendimiento</h3>
              <p>Gracias al Virtual DOM, las actualizaciones visuales son ridículamente rápidas.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
