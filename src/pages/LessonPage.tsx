import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { getLesson, lessons } from '../data/lessons';
import { useProgress } from '../context/ProgressContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Callout } from '../components/Callout';
import { FunctionPlot } from '../components/FunctionPlot';
import { QuestionCard } from '../components/QuestionCard';
import { NotFoundPage } from './NotFoundPage';

export function LessonPage() {
  const { slug } = useParams();
  const lesson = getLesson(slug);
  const { isLessonDone, toggleLesson, recordQuestion } = useProgress();
  useDocumentTitle(lesson ? lesson.title : 'Lección no encontrada');

  if (!lesson) {
    return (
      <NotFoundPage
        title="Lección no encontrada"
        message="Esa lección no existe. Elige una de la ruta de aprendizaje."
        backTo="/aprender"
        backLabel="Ver la ruta de aprendizaje"
      />
    );
  }

  const index = lessons.findIndex((l) => l.slug === lesson.slug);
  const prev = index > 0 ? lessons[index - 1] : undefined;
  const next = index < lessons.length - 1 ? lessons[index + 1] : undefined;
  const completed = isLessonDone(lesson.slug);
  const table = lesson.example.table;

  return (
    <div className="container page lesson">
      <nav aria-label="Migas de pan" className="breadcrumb">
        <Link to="/aprender">Ruta de aprendizaje</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Lección {lesson.order}</span>
      </nav>

      <header className="page-header">
        <p className="eyebrow">Lección {lesson.order} de {lessons.length}</p>
        <h1>{lesson.title}</h1>
        <p className="lead">{lesson.summary}</p>
        <div className="meta-row">
          <span className="meta"><Clock size={16} aria-hidden="true" /> {lesson.minutes} min</span>
          <span className="tag">{lesson.level}</span>
          <span className={`status-pill ${completed ? 'status-done' : 'status-todo'}`}>
            {completed ? <><CheckCircle2 size={16} aria-hidden="true" /> Completada</> : <><Circle size={16} aria-hidden="true" /> Pendiente</>}
          </span>
        </div>
      </header>

      <div className="lesson-layout">
        <div className="lesson-main">
          <section className="card" aria-labelledby="l-def">
            <h2 id="l-def" className="card-title">Definición</h2>
            <p>{lesson.definition}</p>
          </section>

          <section className="card" aria-labelledby="l-not">
            <h2 id="l-not" className="card-title">Notación y fórmulas</h2>
            <ul className="formula-list">
              {lesson.notation.map((n) => (
                <li key={n}><code className="formula">{n}</code></li>
              ))}
            </ul>
          </section>

          <section className="card" aria-labelledby="l-ex">
            <h2 id="l-ex" className="card-title">Ejemplo explicado: {lesson.example.title}</h2>
            {lesson.example.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {table && (
              <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabla de valores">
                <table className="table">
                  <tbody>
                    {table.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">{cell}</th>
                          ) : (
                            <td key={c}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <Callout kind="warning" title="Errores frecuentes">
            <ul>
              {lesson.pitfalls.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Callout>

          <section className="card" aria-labelledby="l-graph">
            <h2 id="l-graph" className="card-title">Relación con la gráfica</h2>
            <p>{lesson.graphLink}</p>
            {lesson.plot && <FunctionPlot spec={lesson.plot} title={lesson.plotTitle ?? 'Gráfica de la lección'} />}
          </section>

          <section className="card" aria-labelledby="l-act">
            <h2 id="l-act" className="card-title">Comprueba lo aprendido</h2>
            <QuestionCard
              key={lesson.activity.id}
              question={lesson.activity}
              onCorrect={() => recordQuestion(lesson.activity.id, true)}
            />
          </section>
        </div>

        <aside className="lesson-side" aria-label="Acciones de la lección">
          <div className="card sticky-card">
            <p className="card-title">Tu avance</p>
            <p className="muted small">
              Marca la lección como completada cuando sientas que la entendiste. Recibes XP solo la primera vez.
            </p>
            <button
              type="button"
              className={`btn ${completed ? 'btn-secondary' : 'btn-primary'} btn-block`}
              aria-pressed={completed}
              onClick={() => toggleLesson(lesson.slug)}
            >
              {completed ? (
                <><CheckCircle2 size={18} aria-hidden="true" /> Completada (clic para desmarcar)</>
              ) : (
                <><Circle size={18} aria-hidden="true" /> Marcar como completada</>
              )}
            </button>
          </div>
        </aside>
      </div>

      <nav className="lesson-nav" aria-label="Navegación entre lecciones">
        {prev ? (
          <Link to={`/aprender/${prev.slug}`} className="btn btn-ghost">
            <ArrowLeft size={18} aria-hidden="true" /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/aprender/${next.slug}`} className="btn btn-secondary">
            {next.title} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ) : (
          <Link to="/jugar" className="btn btn-secondary">
            Ir a los retos <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
