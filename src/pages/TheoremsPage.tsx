import { TriangleAlert } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Callout } from '../components/Callout';
import { FunctionPlot } from '../components/FunctionPlot';
import { theorems } from '../data/theorems';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TheoremsPage() {
  useDocumentTitle('Teoremas');
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Aprender"
        title="Teoremas"
        intro="Cada teorema tiene un enunciado y condiciones. Aprender a revisarlas es tan importante como conocer la conclusión."
      />

      <Callout kind="tip" title="Cómo leer un teorema">
        Si se cumplen las condiciones, la conclusión está garantizada. Si no se cumplen, el teorema no dice nada: la conclusión puede cumplirse o no. Por eso siempre se comprueban las condiciones primero.
      </Callout>

      <nav aria-label="Índice de teoremas" className="chip-nav">
        {theorems.map((t) => (
          <a key={t.slug} href={`#${t.slug}`} className="chip">
            {t.title.replace('Teorema del ', '').replace('Teorema de ', '')}
          </a>
        ))}
      </nav>

      <div className="stack">
        {theorems.map((t) => (
          <article key={t.slug} id={t.slug} className="card theorem" aria-labelledby={`${t.slug}-t`}>
            <div className="theorem-head">
              <h2 id={`${t.slug}-t`}>{t.title}</h2>
              {t.advanced && <span className="tag tag-advanced">Contenido avanzado</span>}
            </div>

            <div className="theorem-grid">
              <div>
                <p className="label">Enunciado</p>
                <p className="statement">{t.statement}</p>

                <p className="label">Condiciones para aplicarlo</p>
                <ul className="check-list">
                  {t.conditions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>

                <p className="label">Explicación intuitiva</p>
                <p>{t.intuition}</p>

                <p className="label">Ejemplo</p>
                <p>{t.example}</p>

                <p className="warn-line">
                  <TriangleAlert size={18} aria-hidden="true" />
                  <span><strong>Cuando no se cumplen las condiciones:</strong> {t.warning}</span>
                </p>
              </div>
              <div>
                <FunctionPlot spec={t.plot} title={t.plotTitle} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
