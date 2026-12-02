import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, LogIn, Menu, Sparkles, User, X } from 'lucide-react';
import { Logo } from './Logo';
import { learnMenu, mainNav } from '../data/navigation';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';

const LEARN_PATHS = learnMenu.map((i) => i.to);

export function Header() {
  const location = useLocation();
  const { user } = useAuth();
  const { progress } = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const learnRef = useRef<HTMLLIElement>(null);
  const learnButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Cierra los menús al navegar.
  useEffect(() => {
    setMenuOpen(false);
    setLearnOpen(false);
  }, [location.pathname]);

  // Cierra el menú desplegable al pulsar fuera.
  useEffect(() => {
    if (!learnOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (learnRef.current && !learnRef.current.contains(e.target as Node)) setLearnOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [learnOpen]);

  // Escape cierra menús y devuelve el foco.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (learnOpen) {
        setLearnOpen(false);
        learnButtonRef.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [learnOpen, menuOpen]);

  const learnActive = LEARN_PATHS.some((p) => location.pathname === p || location.pathname.startsWith(`${p}/`));

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Funciona!, ir al inicio">
          <Logo />
        </Link>

        <button
          type="button"
          ref={menuButtonRef}
          className="btn btn-ghost menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
        </button>

        <nav id="site-nav" className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Principal">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
                Inicio
              </NavLink>
            </li>

            <li className="nav-dropdown" ref={learnRef}>
              <button
                type="button"
                ref={learnButtonRef}
                className={`nav-link nav-dropdown-toggle ${learnActive ? 'is-active' : ''}`}
                aria-expanded={learnOpen}
                aria-controls="learn-menu"
                onClick={() => setLearnOpen((v) => !v)}
              >
                Aprender
                <ChevronDown size={18} aria-hidden="true" className={`chevron ${learnOpen ? 'is-open' : ''}`} />
              </button>
              <ul id="learn-menu" className={`dropdown-menu ${learnOpen ? 'is-open' : ''}`} hidden={!learnOpen}>
                {learnMenu.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/aprender'}
                      className={({ isActive }) => `dropdown-link ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="dropdown-label">{item.label}</span>
                      {item.description && <span className="dropdown-desc">{item.description}</span>}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>

            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <Link to="/perfil" className="xp-chip" aria-label={`Mi progreso: ${progress.xp} puntos de experiencia`}>
              <Sparkles size={16} aria-hidden="true" />
              <span>{progress.xp} XP</span>
            </Link>
            {user ? (
              <Link to="/perfil" className="btn btn-secondary btn-sm">
                <User size={18} aria-hidden="true" />
                <span className="truncate">{user.name}</span>
              </Link>
            ) : (
              <Link to="/login" className="btn btn-secondary btn-sm">
                <LogIn size={18} aria-hidden="true" />
                <span>Entrar</span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
