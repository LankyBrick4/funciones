import { useId } from 'react';
import type { PlotSpec, Tone } from '../types';
import { buildPath, niceStep, tickValues, toPx, type Viewport } from '../utils/plot';

interface FunctionPlotProps {
  spec: PlotSpec;
  /** Texto accesible que describe la gráfica. */
  title: string;
  /** Versión pequeña (sin números en los ejes), para opciones de respuesta. */
  compact?: boolean;
  animate?: boolean;
  /** Etiquetas de texto adicionales (por ejemplo, el vértice). */
  className?: string;
}

const W = 480;
const H = 340;
const CW = 300;
const CH = 225;

function toneClass(tone: Tone | undefined): string {
  return `tone-${tone ?? 'primary'}`;
}

export function FunctionPlot({ spec, title, compact = false, animate = false, className }: FunctionPlotProps) {
  const rawId = useId();
  const clipId = `clip-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const width = compact ? CW : W;
  const height = compact ? CH : H;
  const [xMin, xMax] = spec.xRange ?? [-6, 6];
  const [yMin, yMax] = spec.yRange ?? [-6, 6];
  const vp: Viewport = { width, height, xMin, xMax, yMin, yMax };

  const xStep = niceStep(xMax - xMin, compact ? 6 : 8);
  const yStep = niceStep(yMax - yMin, compact ? 5 : 6);
  const xTicks = tickValues(xMin, xMax, xStep);
  const yTicks = tickValues(yMin, yMax, yStep);

  const [ox, oy] = toPx(vp, 0, 0);
  const axisX = Math.min(Math.max(oy, 0), height); // posición del eje x
  const axisY = Math.min(Math.max(ox, 0), width); // posición del eje y
  const labels = spec.curves.filter((c) => c.label);
  const pointLabels = (spec.points ?? []).filter((p) => p.label);

  return (
    <figure className={`plot ${className ?? ''}`}>
      <svg
        className={`plot-svg ${compact ? 'plot-compact' : ''}`}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title}
        preserveAspectRatio="xMidYMid meet"
      >
        <title>{title}</title>
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={width} height={height} />
          </clipPath>
        </defs>
        <rect className="plot-bg" x="0" y="0" width={width} height={height} rx="10" />
        <g clipPath={`url(#${clipId})`}>
          <g className="plot-grid">
            {xTicks.map((t) => {
              const [px] = toPx(vp, t, 0);
              return <line key={`gx${t}`} x1={px} y1={0} x2={px} y2={height} />;
            })}
            {yTicks.map((t) => {
              const [, py] = toPx(vp, 0, t);
              return <line key={`gy${t}`} x1={0} y1={py} x2={width} y2={py} />;
            })}
          </g>
          <g className="plot-axes">
            <line x1={0} y1={axisX} x2={width} y2={axisX} />
            <line x1={axisY} y1={0} x2={axisY} y2={height} />
          </g>

          {(spec.vlines ?? []).map((v) => {
            const [px] = toPx(vp, v, 0);
            return <line key={`v${v}`} className="plot-guide" x1={px} y1={0} x2={px} y2={height} />;
          })}
          {(spec.hlines ?? []).map((v) => {
            const [, py] = toPx(vp, 0, v);
            return <line key={`h${v}`} className="plot-guide" x1={0} y1={py} x2={width} y2={py} />;
          })}

          {spec.curves.map((c, i) => (
            <path
              key={i}
              d={buildPath(c.f, vp, c.domain)}
              className={`plot-curve ${toneClass(c.tone)} ${c.dashed ? 'is-dashed' : ''} ${
                animate && !c.dashed && i === 0 ? 'is-animated' : ''
              }`}
              pathLength={animate && !c.dashed && i === 0 ? 1 : undefined}
              fill="none"
            />
          ))}

          {(spec.points ?? []).map((p, i) => {
            const [px, py] = toPx(vp, p.x, p.y);
            return (
              <circle
                key={i}
                cx={px}
                cy={py}
                r={compact ? 5 : 5.5}
                className={`plot-point ${toneClass(p.tone)} ${p.open ? 'is-open' : ''}`}
              />
            );
          })}
        </g>

        {!compact && (
          <g className="plot-ticks" aria-hidden="true">
            {xTicks
              .filter((t) => t !== 0)
              .map((t) => {
                const [px] = toPx(vp, t, 0);
                const below = axisX < height - 18;
                return (
                  <text key={`tx${t}`} x={px} y={below ? axisX + 14 : axisX - 6} textAnchor="middle">
                    {t}
                  </text>
                );
              })}
            {yTicks
              .filter((t) => t !== 0)
              .map((t) => {
                const [, py] = toPx(vp, 0, t);
                const right = axisY < width - 28;
                return (
                  <text key={`ty${t}`} x={right ? axisY + 6 : axisY - 6} y={py + 4} textAnchor={right ? 'start' : 'end'}>
                    {t}
                  </text>
                );
              })}
          </g>
        )}

        {!compact && pointLabels.length > 0 && (
          <g className="plot-labels" aria-hidden="true">
            {pointLabels.map((p, i) => {
              const [px, py] = toPx(vp, p.x, p.y);
              const left = px > width * 0.7;
              const up = py > 24;
              const tx = Math.min(Math.max(px + (left ? -9 : 9), 4), width - 4);
              const ty = up ? py - 9 : py + 18;
              return (
                <text key={i} x={tx} y={ty} textAnchor={left ? 'end' : 'start'}>
                  {p.label}
                </text>
              );
            })}
          </g>
        )}
      </svg>

      {!compact && labels.length > 0 && (
        <figcaption className="plot-legend">
          {labels.map((c, i) => (
            <span key={i} className="plot-legend-item">
              <svg width="30" height="10" viewBox="0 0 30 10" aria-hidden="true" focusable="false">
                <line
                  x1="1"
                  y1="5"
                  x2="29"
                  y2="5"
                  className={`plot-curve ${toneClass(c.tone)} ${c.dashed ? 'is-dashed' : ''}`}
                />
              </svg>
              <span>{c.label}</span>
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
