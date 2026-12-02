import { Link } from 'react-router-dom';
import { ArrowRight, TriangleAlert } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { concepts } from '../data/concepts';
import { getLesson } from '../data/lessons';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ConceptsPage() {
  useDocumentTitle('Conceptos');
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Aprender"
        title="Conceptos"
        intro="Las ideas clave de las funciones en formato de consulta rápida. Cada tarjeta enlaza con su lección completa."
      />

      <nav aria-label="Índice de conceptos" className="chip-nav">
        {concepts.map((c) => (
          <a key={c.slug} href={`#${c.slug}`} className="chip">
            {c.term}
          </a>
        ))}
      </nav>

      <div className="grid grid-2">
        {concepts.map((c) => {
          const lesson = getLesson(c.lessonSlug);
          return (
            <article key={c.slug} id={c.slug} className="card concept-card" aria-labelledby={`${c.slug}-t`}>
              <h2 id={`${c.slug}-t`}>{c.term}</h2>
              <p>{c.definition}</p>
              <p className="label">Notación</p>
              <code className="formula">{c.notation}</code>
              <p className="label">Ejemplo</p>
              <p>{c.example}</p>
              <p className="warn-line">
                <TriangleAlert size={18} aria-hidden="true" />
                <span><strong>Ojo:</strong> {c.warning}</span>
              </p>
              {lesson && (
                <Link to={`/aprender/${lesson.slug}`} className="link-arrow">
                  Ver la lección: {lesson.title} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
