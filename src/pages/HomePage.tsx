import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Gamepad2, Library, TrendingUp } from 'lucide-react';
import { FunctionPlot } from '../components/FunctionPlot';
import { ProgressSummary } from '../components/ProgressSummary';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { PlotSpec } from '../types';

const heroPlot: PlotSpec = {
  curves: [{ f: (x) => 0.12 * x * x * x - 0.75 * x, tone: 'primary', label: 'f(x) = 0,12x³ − 0,75x' }],
  xRange: [-5, 5],
  yRange: [-6, 6],
  points: [
    { x: -2.5, y: 0.12 * Math.pow(-2.5, 3) - 0.75 * -2.5, tone: 'orange', label: 'máximo local' },
    { x: 2.5, y: 0.12 * Math.pow(2.5, 3) - 0.75 * 2.5, tone: 'green', label: 'mínimo local' },
  ],
};

export function HomePage() {
  useDocumentTitle('Inicio');

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Matemáticas con juego · Bachillerato</p>
            <h1 id="hero-title">
              Aprende funciones <span className="hl">explorándolas</span>, no memorizándolas.
            </h1>
            <p className="lead">
              Mueve gráficas, resuelve retos y gana XP mientras entiendes qué es una función, cómo se lee y por qué funciona.
            </p>
            <div className="cta-row">
              <Link to="/jugar" className="btn btn-primary btn-lg">
                Empezar una misión <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <Link to="/aprender" className="btn btn-secondary btn-lg">
                Explorar la ruta
              </Link>
            </div>
            <p className="muted small">Sin registro: puedes empezar ahora mismo como invitado.</p>
          </div>

          <div className="hero-art">
            <span className="float-chip chip-1" aria-hidden="true">f(x) = x²</span>
            <span className="float-chip chip-2" aria-hidden="true">dom f = ℝ</span>
            <span className="float-chip chip-3" aria-hidden="true">f⁻¹</span>
            <div className="hero-plot-card">
              <FunctionPlot
                spec={heroPlot}
                animate
                title="Gráfica de una función cúbica con un máximo local cerca de x = −2,5 y un mínimo local cerca de x = 2,5"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="benefits-title">
        <div className="container">
          <h2 id="benefits-title" className="section-title">
            Una forma distinta de estudiar funciones
          </h2>
          <ul className="grid grid-3 plain-list">
            <li className="card benefit">
              <span className="benefit-icon tone-bg-primary"><BookOpen size={26} aria-hidden="true" /></span>
              <h3>Conceptos claros</h3>
              <p>Definiciones precisas, ejemplos explicados y advertencias sobre los errores más frecuentes, en lecciones cortas y progresivas.</p>
            </li>
            <li className="card benefit">
              <span className="benefit-icon tone-bg-green"><TrendingUp size={26} aria-hidden="true" /></span>
              <h3>Gráficas interactivas</h3>
              <p>Cambia los parámetros de una parábola y mira al instante cómo se mueve el vértice y cómo cambia su forma.</p>
            </li>
            <li className="card benefit">
              <span className="benefit-icon tone-bg-orange"><Gamepad2 size={26} aria-hidden="true" /></span>
              <h3>Retos con recompensas</h3>
              <p>Cuatro juegos con pistas, explicaciones y sin castigos por equivocarte. Gana XP e insignias a tu ritmo.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="access-title">
        <div className="container">
          <h2 id="access-title" className="section-title">¿Por dónde empiezo?</h2>
          <ul className="grid grid-3 plain-list">
            <li>
              <Link to="/aprender" className="card access-card">
                <BookOpen size={28} aria-hidden="true" />
                <h3>Ruta de aprendizaje</h3>
                <p>8 lecciones: desde “qué es una función” hasta la función inversa.</p>
                <span className="link-arrow">Ir a la ruta <ArrowRight size={18} aria-hidden="true" /></span>
              </Link>
            </li>
            <li>
              <Link to="/jugar" className="card access-card">
                <Gamepad2 size={28} aria-hidden="true" />
                <h3>Juegos y retos</h3>
                <p>Detective del dominio, Código de gráficas, Reto de teoremas y Caza de errores.</p>
                <span className="link-arrow">Elegir un reto <ArrowRight size={18} aria-hidden="true" /></span>
              </Link>
            </li>
            <li>
              <Link to="/recursos" className="card access-card">
                <Library size={28} aria-hidden="true" />
                <h3>Blog y recursos</h3>
                <p>Guías, glosario, errores comunes y consejos de estudio.</p>
                <span className="link-arrow">Ver recursos <ArrowRight size={18} aria-hidden="true" /></span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-label="Tu progreso">
        <div className="container narrow">
          <ProgressSummary />
        </div>
      </section>
    </>
  );
}
