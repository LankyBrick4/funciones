import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FunctionPlot } from '../components/FunctionPlot';
import { ParamControl } from '../components/ParamControl';
import { useProgress } from '../context/ProgressContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { PlotSpec } from '../types';
import { fmt } from '../utils/plot';

function parabolaText(a: number, h: number, k: number): string {
  if (a === 0) return `g(x) = ${fmt(k)}`;
  const coef = a === 1 ? '' : a === -1 ? '−' : fmt(a);
  const base = h === 0 ? 'x' : `(x ${h > 0 ? '−' : '+'} ${fmt(Math.abs(h))})`;
  const kPart = k === 0 ? '' : ` ${k > 0 ? '+' : '−'} ${fmt(Math.abs(k))}`;
  return `g(x) = ${coef}${base}²${kPart}`;
}

function rootsText(a: number, h: number, k: number): string {
  if (a === 0) return k === 0 ? 'Si a = 0 y k = 0, g(x) = 0 vale 0 en todos los x.' : 'No corta el eje x (es una recta horizontal).';
  const q = -k / a;
  if (Math.abs(q) < 1e-9) return `Toca el eje x en un solo punto: x = ${fmt(h)} (el vértice).`;
  if (q < 0) return 'No corta el eje x: no tiene raíces reales.';
  const d = Math.sqrt(q);
  return `Corta el eje x en x = ${fmt(h - d)} y x = ${fmt(h + d)}.`;
}

export function LabPage() {
  useDocumentTitle('Laboratorio de gráficas');
  const { recordLab } = useProgress();
  const [a, setA] = useState(1);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [showRef, setShowRef] = useState(true);

  const update = (setter: (v: number) => void) => (v: number) => {
    setter(v);
    recordLab();
  };

  const spec: PlotSpec = useMemo(
    () => ({
      curves: [
        { f: (x) => a * (x - h) * (x - h) + k, tone: 'primary', label: `g(x) = a(x − h)² + k` },
        ...(showRef ? [{ f: (x: number) => x * x, tone: 'gray' as const, dashed: true, label: 'y = x² (referencia)' }] : []),
      ],
      xRange: [-8, 8],
      yRange: [-8, 8],
      vlines: a === 0 ? [] : [h],
      points: [{ x: h, y: k, tone: 'orange', label: `V(${fmt(h)}, ${fmt(k)})` }],
    }),
    [a, h, k, showRef],
  );

  const orientation =
    a === 0
      ? 'Con a = 0 la expresión deja de ser una parábola: queda g(x) = k, una recta horizontal.'
      : a > 0
        ? `a = ${fmt(a)} es positivo: la parábola abre hacia arriba (∪) y el vértice es su punto más bajo (mínimo).`
        : `a = ${fmt(a)} es negativo: la parábola abre hacia abajo (∩) y el vértice es su punto más alto (máximo).`;
  const width =
    a === 0
      ? ''
      : Math.abs(a) > 1
        ? ` Como |a| > 1, es más estrecha que y = x².`
        : Math.abs(a) < 1
          ? ` Como |a| < 1, es más ancha que y = x².`
          : ` Como |a| = 1, tiene la misma abertura que y = x².`;
  const horizontal =
    h === 0
      ? 'h = 0: no hay desplazamiento horizontal; el eje de simetría es el eje y.'
      : h > 0
        ? `h = ${fmt(h)}: la gráfica se desplaza ${fmt(h)} unidades hacia la derecha.`
        : `h = ${fmt(h)}: la gráfica se desplaza ${fmt(Math.abs(h))} unidades hacia la izquierda (se escribe x + ${fmt(Math.abs(h))}).`;
  const vertical =
    k === 0
      ? 'k = 0: no hay desplazamiento vertical.'
      : k > 0
        ? `k = ${fmt(k)}: la gráfica sube ${fmt(k)} unidades.`
        : `k = ${fmt(k)}: la gráfica baja ${fmt(Math.abs(k))} unidades.`;

  function reset() {
    setA(1);
    setH(0);
    setK(0);
  }

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Aprender"
        title="Laboratorio de gráficas"
        intro="Cambia a, h y k y observa al instante cómo se transforma la parábola g(x) = a(x − h)² + k."
      />

      <div className="lab-layout">
        <div className="lab-plot card">
          <FunctionPlot
            spec={spec}
            title={`Gráfica de ${parabolaText(a, h, k)}. Vértice en (${fmt(h)}, ${fmt(k)}).`}
          />
          <p className="formula-live" aria-live="polite">
            <code className="formula">{parabolaText(a, h, k)}</code>
          </p>
        </div>

        <div className="lab-controls card">
          <h2 className="card-title" id="params-title">Parámetros</h2>
          <div role="group" aria-labelledby="params-title" className="params">
            <ParamControl symbol="a" description="curvatura y orientación" value={a} min={-4} max={4} step={0.1} onChange={update(setA)} />
            <ParamControl symbol="h" description="desplazamiento horizontal" value={h} min={-6} max={6} step={0.1} onChange={update(setH)} />
            <ParamControl symbol="k" description="desplazamiento vertical" value={k} min={-6} max={6} step={0.1} onChange={update(setK)} />
          </div>
          <label className="check">
            <input type="checkbox" checked={showRef} onChange={(e) => setShowRef(e.target.checked)} />
            <span>Mostrar y = x² como referencia</span>
          </label>
          <button type="button" className="btn btn-secondary" onClick={reset}>
            <RotateCcw size={18} aria-hidden="true" /> Restablecer valores
          </button>
        </div>
      </div>

      <section className="card lab-explain" aria-labelledby="explain-title" aria-live="polite">
        <h2 id="explain-title" className="card-title">¿Qué está pasando?</h2>
        <dl className="explain-list">
          <div>
            <dt>Parámetro a</dt>
            <dd>{orientation}{width}</dd>
          </div>
          <div>
            <dt>Parámetro h</dt>
            <dd>{horizontal}</dd>
          </div>
          <div>
            <dt>Parámetro k</dt>
            <dd>{vertical}</dd>
          </div>
          <div>
            <dt>Vértice</dt>
            <dd>
              V({fmt(h)}, {fmt(k)}). {a !== 0 && <>El eje de simetría es la recta x = {fmt(h)}. </>}
              {a > 0 && <>El valor mínimo de g es {fmt(k)}.</>}
              {a < 0 && <>El valor máximo de g es {fmt(k)}.</>}
            </dd>
          </div>
          <div>
            <dt>Dominio y rango</dt>
            <dd>
              El dominio es ℝ.{' '}
              {a > 0 && <>El rango es [{fmt(k)}, ∞).</>}
              {a < 0 && <>El rango es (−∞, {fmt(k)}].</>}
              {a === 0 && <>El rango es {'{'}{fmt(k)}{'}'}.</>}
            </dd>
          </div>
          <div>
            <dt>Cortes con los ejes</dt>
            <dd>
              Con el eje y: g(0) = {fmt(a * h * h + k)}. {rootsText(a, h, k)}
            </dd>
          </div>
        </dl>
      </section>

      <section className="card" aria-labelledby="try-title">
        <h2 id="try-title" className="card-title">Retos para probar</h2>
        <ul className="plain-bullets">
          <li>Haz que el vértice quede en (3, −2) sin cambiar la abertura.</li>
          <li>Consigue una parábola que abra hacia abajo y tenga su vértice en (−1, 4).</li>
          <li>¿Qué valores de a, h y k hacen que la parábola no corte el eje x?</li>
          <li>Haz que la parábola sea más estrecha que y = x² y tenga dos raíces.</li>
        </ul>
      </section>
    </div>
  );
}
