import { TriangleAlert } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Callout } from '../components/Callout';
import { FunctionPlot } from '../components/FunctionPlot';
import { properties } from '../data/properties';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function PropertiesPage() {
  useDocumentTitle('Propiedades');
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Aprender"
        title="Propiedades de las funciones"
        intro="Cómo se comporta una función y qué se ve en su gráfica: crecimiento, simetría, inyectividad, sobreyectividad y períodos."
      />

      <Callout kind="info" title="Importante: dominio y codominio">
        Muchas propiedades dependen del dominio y del codominio que se declaren, no solo de la fórmula. Por ejemplo, f(x) = x² no es inyectiva en ℝ, pero sí en [0, ∞); y no es sobreyectiva de ℝ en ℝ, pero sí de ℝ en [0, ∞).
      </Callout>

      <nav aria-label="Índice de propiedades" className="chip-nav">
        {properties.map((p) => (
          <a key={p.slug} href={`#${p.slug}`} className="chip">
            {p.title.replace('Funciones ', '')}
          </a>
        ))}
      </nav>

      <div className="stack">
        {properties.map((p) => (
          <article key={p.slug} id={p.slug} className="card property" aria-labelledby={`${p.slug}-t`}>
            <div className="property-text">
              <h2 id={`${p.slug}-t`}>{p.title}</h2>
              <p>{p.definition}</p>
              <p className="label">En símbolos</p>
              <code className="formula">{p.formal}</code>
              <p className="label">En la gráfica</p>
              <p>{p.graphMeaning}</p>
              <p className="label">Ejemplo</p>
              <p>{p.example}</p>
              <p className="note-line"><strong>Dominio y codominio:</strong> {p.domainNote}</p>
              <ul className="warn-list">
                {p.warnings.map((w) => (
                  <li key={w}>
                    <TriangleAlert size={18} aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="property-plot">
              <FunctionPlot spec={p.plot} title={p.plotTitle} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
