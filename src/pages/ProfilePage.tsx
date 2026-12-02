import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, LogIn, LogOut, RotateCcw, Trash2, UserPlus } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AppIcon } from '../components/AppIcon';
import { Modal } from '../components/Modal';
import { ProgressBar } from '../components/ProgressBar';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { games } from '../data/games';
import { lessons } from '../data/lessons';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { gamesCompleted, overallPercent, totalPlays } from '../utils/progress';

export function ProfilePage() {
  useDocumentTitle('Perfil y progreso');
  const { user, signOut } = useAuth();
  const { progress, level, badges, reset } = useProgress();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const done = progress.lessonsCompleted.length;
  const played = gamesCompleted(progress);
  const percent = overallPercent(progress, lessons.length, games.length);
  const unlocked = badges.filter((b) => b.unlocked).length;
  const displayName = user?.name ?? 'Invitado';

  const stats: { label: string; value: string }[] = [
    { label: 'Puntos de experiencia', value: `${progress.xp} XP` },
    { label: 'Nivel', value: String(level.level) },
    { label: 'Lecciones completadas', value: `${done} de ${lessons.length}` },
    { label: 'Retos realizados', value: `${played} de ${games.length}` },
    { label: 'Partidas jugadas', value: String(totalPlays(progress)) },
    { label: 'Insignias', value: `${unlocked} de ${badges.length}` },
  ];

  return (
    <div className="container page">
      <PageHeader eyebrow="Perfil" title="Mi perfil y progreso" />

      <section className="card profile-head" aria-labelledby="profile-name">
        <span className="avatar" aria-hidden="true">{displayName.charAt(0).toUpperCase()}</span>
        <div className="profile-id">
          <h2 id="profile-name">{displayName}</h2>
          {user ? (
            <p className="muted">{user.email} · sesión de demostración</p>
          ) : (
            <p className="muted">Estás usando Funciona! como invitado. Tu progreso se guarda en este navegador.</p>
          )}
        </div>
        <div className="profile-actions">
          {user ? (
            <button type="button" className="btn btn-secondary" onClick={() => void signOut()}>
              <LogOut size={18} aria-hidden="true" /> Cerrar sesión
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary"><LogIn size={18} aria-hidden="true" /> Entrar</Link>
              <Link to="/registro" className="btn btn-ghost"><UserPlus size={18} aria-hidden="true" /> Registro</Link>
            </>
          )}
        </div>
      </section>

      <section className="card" aria-labelledby="level-title">
        <h2 id="level-title" className="card-title">Nivel {level.level}</h2>
        <ProgressBar
          label={`Camino al nivel ${level.level + 1}`}
          value={level.xpIntoLevel}
          max={100}
          valueText={`${level.xpIntoLevel} de 100 XP`}
        />
        <ProgressBar label="Progreso general" value={percent} valueText={`${percent}%`} tone="green" />
      </section>

      <section aria-labelledby="stats-title">
        <h2 id="stats-title" className="section-title-sm">Estadísticas</h2>
        <dl className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="card stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="games-title">
        <h2 id="games-title" className="section-title-sm">Mejores resultados por reto</h2>
        <ul className="card record-list plain-list">
          {games.map((g) => {
            const r = progress.games[g.id];
            return (
              <li key={g.id}>
                <span>{g.title}</span>
                <strong>{r ? `${r.bestScore} de ${r.total} (${r.plays} ${r.plays === 1 ? 'partida' : 'partidas'})` : 'Sin jugar'}</strong>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="badges-title">
        <h2 id="badges-title" className="section-title-sm">Insignias</h2>
        <ul className="badge-grid plain-list">
          {badges.map((b) => (
            <li key={b.id} className={`card badge-card ${b.unlocked ? 'is-unlocked' : 'is-locked'}`}>
              <span className="badge-icon">
                {b.unlocked ? <AppIcon name={b.icon} size={28} /> : <Lock size={26} aria-hidden="true" />}
              </span>
              <h3>{b.name}</h3>
              <p>{b.description}</p>
              <p className="badge-state">{b.unlocked ? 'Desbloqueada' : 'Bloqueada'}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card danger-zone" aria-labelledby="reset-title">
        <h2 id="reset-title" className="card-title">Reiniciar progreso</h2>
        <p>Borra el XP, las lecciones completadas, los resultados y las insignias guardados en este navegador.</p>
        <button type="button" className="btn btn-danger" onClick={() => setConfirmOpen(true)}>
          <RotateCcw size={18} aria-hidden="true" /> Reiniciar mi progreso
        </button>
      </section>

      <Modal open={confirmOpen} title="¿Reiniciar tu progreso?" onClose={() => setConfirmOpen(false)}>
        <p>Perderás {progress.xp} XP, {done} lecciones completadas y tus insignias. Esta acción no se puede deshacer.</p>
        <div className="cta-row">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              reset();
              setConfirmOpen(false);
            }}
          >
            <Trash2 size={18} aria-hidden="true" /> Sí, reiniciar
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setConfirmOpen(false)}>
            Cancelar
          </button>
        </div>
      </Modal>
    </div>
  );
}
