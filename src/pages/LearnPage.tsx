import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProgressBar } from '../components/ProgressBar';
import { lessons } from '../data/lessons';
import { useProgress } from '../context/ProgressContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function LearnPage() {
  useDocumentTitle('Ruta de aprendizaje');
  const { progress, isLessonDone } = useProgress();
  const done = progress.lessonsCompleted.length;
  const next = lessons.find((l) => !isLessonDone(l.slug));

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Aprender"
        title="Ruta de aprendizaje"
        intro="Ocho lecciones que van de lo básico a lo más completo. Cada una termina con una actividad para comprobar que lo entendiste."
      />

      <div className="card path-summary">
        <ProgressBar
          label="Lecciones completadas"
          value={done}
          max={lessons.length}
          valueText={`${done} de ${lessons.length}`}
          tone="green"
        />
        {next ? (
          <Link to={`/aprender/${next.slug}`} className="btn btn-primary">
            {done === 0 ? 'Empezar' : 'Continuar'}: {next.title} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ) : (
          <p className="feedback-title">
            <CheckCircle2 size={22} aria-hidden="true" /> ¡Completaste toda la ruta! Repasa cuando quieras o juega los retos.
          </p>
        )}
      </div>

      <ol className="path-list">
        {lessons.map((lesson) => {
          const completed = isLessonDone(lesson.slug);
          return (
            <li key={lesson.slug} className={`path-item ${completed ? 'is-done' : ''}`}>
              <span className="path-number" aria-hidden="true">{lesson.order}</span>
              <article className="card path-card">
                <div className="path-card-head">
                  <h2>
                    <Link to={`/aprender/${lesson.slug}`}>{lesson.title}</Link>
                  </h2>
                  <span className={`status-pill ${completed ? 'status-done' : 'status-todo'}`}>
                    {completed ? (
                      <><CheckCircle2 size={16} aria-hidden="true" /> Completada</>
                    ) : (
                      <><Circle size={16} aria-hidden="true" /> Pendiente</>
                    )}
                  </span>
                </div>
                <p>{lesson.summary}</p>
                <div className="meta-row">
                  <span className="meta"><Clock size={16} aria-hidden="true" /> {lesson.minutes} min</span>
                  <span className="tag">{lesson.level}</span>
                  <Link to={`/aprender/${lesson.slug}`} className="link-arrow">
                    {completed ? 'Repasar' : 'Empezar'} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
