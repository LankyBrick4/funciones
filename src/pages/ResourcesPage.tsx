import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Search } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { resourceCategories, resources } from '../data/resources';
import type { ResourceCategory } from '../types';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

export function ResourcesPage() {
  useDocumentTitle('Blog y recursos');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ResourceCategory | 'Todos'>('Todos');

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return resources.filter((r) => {
      if (category !== 'Todos' && r.category !== category) return false;
      if (!q) return true;
      return normalize(`${r.title} ${r.summary} ${r.tags.join(' ')}`).includes(q);
    });
  }, [query, category]);

  function clear() {
    setQuery('');
    setCategory('Todos');
  }

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Recursos"
        title="Blog y recursos"
        intro="Guías, glosario, errores comunes y consejos para estudiar funciones con más seguridad."
      />

      <div className="filters">
        <div className="field search-field">
          <label htmlFor="res-search">Buscar un recurso</label>
          <div className="input-icon">
            <Search size={18} aria-hidden="true" />
            <input
              id="res-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Por ejemplo: dominio, gráficas, examen…"
              autoComplete="off"
            />
          </div>
        </div>

        <div role="group" aria-label="Filtrar por categoría" className="chip-group">
          {(['Todos', ...resourceCategories] as const).map((c) => (
            <button
              key={c}
              type="button"
              className={`chip chip-btn ${category === c ? 'is-active' : ''}`}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="muted" role="status" aria-live="polite">
        {filtered.length === 1 ? 'Se muestra 1 recurso.' : `Se muestran ${filtered.length} recursos.`}
      </p>

      {filtered.length === 0 ? (
        <div className="card empty-state">
          <h2>No encontramos recursos con esa búsqueda</h2>
          <p>Prueba con otra palabra o quita los filtros.</p>
          <button type="button" className="btn btn-secondary" onClick={clear}>
            Limpiar búsqueda y filtros
          </button>
        </div>
      ) : (
        <ul className="grid grid-2 plain-list">
          {filtered.map((r) => (
            <li key={r.slug}>
              <article className="card resource-card" aria-labelledby={`${r.slug}-t`}>
                <p className="tag">{r.category}</p>
                <h2 id={`${r.slug}-t`}>
                  <Link to={`/recursos/${r.slug}`}>{r.title}</Link>
                </h2>
                <p>{r.summary}</p>
                <p className="meta-row">
                  <span className="meta"><Clock size={16} aria-hidden="true" /> {r.minutes} min de lectura</span>
                  <Link to={`/recursos/${r.slug}`} className="link-arrow">
                    Leer <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
