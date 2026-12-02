import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="muted">Aprende funciones matemáticas explorándolas: conceptos claros, gráficas interactivas y retos.</p>
        </div>

        <nav aria-label="Aprender">
          <h2 className="footer-title">Aprender</h2>
          <ul>
            <li><Link to="/aprender">Ruta de aprendizaje</Link></li>
            <li><Link to="/conceptos">Conceptos</Link></li>
            <li><Link to="/propiedades">Propiedades</Link></li>
            <li><Link to="/teoremas">Teoremas</Link></li>
            <li><Link to="/laboratorio">Laboratorio de gráficas</Link></li>
          </ul>
        </nav>

        <nav aria-label="Practicar">
          <h2 className="footer-title">Practicar</h2>
          <ul>
            <li><Link to="/jugar">Juegos y retos</Link></li>
            <li><Link to="/recursos">Blog y recursos</Link></li>
            <li><Link to="/perfil">Mi perfil y progreso</Link></li>
          </ul>
        </nav>

        <nav aria-label="Más">
          <h2 className="footer-title">Más</h2>
          <ul>
            <li><Link to="/contacto">Contacto</Link></li>
            <li><Link to="/login">Entrar (demostración)</Link></li>
            <li><Link to="/registro">Registro (demostración)</Link></li>
          </ul>
        </nav>
      </div>
      <div className="container footer-note">
        <p>
          Versión de demostración: no hay cuentas ni servidor. Tu progreso se guarda solo en este navegador.
        </p>
        <p>© {new Date().getFullYear()} Funciona!</p>
      </div>
    </footer>
  );
}
