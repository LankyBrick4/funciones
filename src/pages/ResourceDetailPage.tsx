import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { getResource, resources } from '../data/resources';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

export function ResourceDetailPage() {
  const { slug } = useParams();
  const resource = getResource(slug);
  useDocumentTitle(resource ? resource.title : 'Recurso no encontrado');

  if (!resource) {
    return (
      <NotFoundPage
        title="Recurso no encontrado"
        message="Ese recurso no existe. Revisa la lista de recursos."
        backTo="/recursos"
        backLabel="Ver todos los recursos"
      />
    );
  }

  const related = resources.filter((r) => r.category === resource.category && r.slug !== resource.slug).slice(0, 2);

  return (
    <div className="container page narrow">
      <Link to="/recursos" className="back-link">
        <ArrowLeft size={18} aria-hidden="true" /> Todos los recursos
      </Link>

      <article className="article">
        <header className="page-header">
          <p className="tag">{resource.category}</p>
          <h1>{resource.title}</h1>
          <p className="lead">{resource.summary}</p>
          <p className="meta"><Clock size={16} aria-hidden="true" /> {resource.minutes} min de lectura</p>
        </header>

        <div className="article-body card">
          {resource.body.map((block, i) => {
            switch (block.kind) {
              case 'h':
                return <h2 key={i}>{block.text}</h2>;
              case 'p':
                return <p key={i}>{block.text}</p>;
              case 'formula':
                return (
                  <p key={i}>
                    <code className="formula">{block.text}</code>
                  </p>
                );
              case 'ul':
                return (
                  <ul key={i}>
                    {block.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              case 'ol':
                return (
                  <ol key={i}>
                    {block.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ol>
                );
            }
          })}
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="related">
          <h2 id="related-title" className="section-title-sm">Te puede interesar</h2>
          <ul className="plain-list related-list">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/recursos/${r.slug}`}>{r.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
