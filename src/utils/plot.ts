/** Utilidades para dibujar gráficas SVG de funciones. */

export function niceStep(span: number, target = 8): number {
  const raw = span / target;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / pow;
  const step = n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10;
  return step * pow;
}

export function tickValues(min: number, max: number, step: number): number[] {
  const out: number[] = [];
  const start = Math.ceil(min / step - 1e-9) * step;
  for (let v = start; v <= max + 1e-9; v += step) {
    out.push(Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(6)));
  }
  return out;
}

export interface Viewport {
  width: number;
  height: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export function toPx(vp: Viewport, x: number, y: number): [number, number] {
  const px = ((x - vp.xMin) / (vp.xMax - vp.xMin)) * vp.width;
  const py = vp.height - ((y - vp.yMin) / (vp.yMax - vp.yMin)) * vp.height;
  return [px, py];
}

/**
 * Convierte una función en un trazo SVG. Corta la línea cuando la función no está definida
 * o cuando hay un salto enorme (asíntotas).
 */
export function buildPath(
  f: (x: number) => number,
  vp: Viewport,
  domain?: [number, number],
  samples = 480,
): string {
  const from = domain ? Math.max(domain[0], vp.xMin) : vp.xMin;
  const to = domain ? Math.min(domain[1], vp.xMax) : vp.xMax;
  if (!(to > from)) return '';
  let d = '';
  let drawing = false;
  let prevY = 0;
  for (let i = 0; i <= samples; i++) {
    const x = from + ((to - from) * i) / samples;
    let y: number;
    try {
      y = f(x);
    } catch {
      y = NaN;
    }
    if (!Number.isFinite(y) || Math.abs(y) > 1e6) {
      drawing = false;
      continue;
    }
    const [px, pyRaw] = toPx(vp, x, y);
    const py = Math.max(-5000, Math.min(5000, pyRaw));
    if (drawing && Math.abs(py - prevY) > vp.height * 1.5) {
      drawing = false;
    }
    d += `${drawing ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`;
    drawing = true;
    prevY = py;
  }
  return d;
}

export function fmt(n: number, digits = 2): string {
  const v = Number(n.toFixed(digits));
  return String(Object.is(v, -0) ? 0 : v);
}
