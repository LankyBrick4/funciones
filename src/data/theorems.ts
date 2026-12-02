import type { Theorem } from '../types';

export const theorems: Theorem[] = [
  {
    slug: 'valor-intermedio',
    title: 'Teorema del valor intermedio',
    statement:
      'Si f es continua en el intervalo cerrado [a, b] y N es un número estrictamente entre f(a) y f(b), entonces existe al menos un c en (a, b) tal que f(c) = N.',
    conditions: [
      'f es continua en todo el intervalo cerrado [a, b].',
      'N está entre f(a) y f(b) (por ejemplo, f(a) < N < f(b)).',
    ],
    intuition:
      'Si dibujas una curva sin levantar el lápiz desde la altura f(a) hasta la altura f(b), necesariamente pasas por todas las alturas intermedias.',
    example:
      'f(x) = x³ − x − 1 es continua en [1, 2], con f(1) = −1 y f(2) = 5. Como 0 está entre −1 y 5, existe c en (1, 2) con f(c) = 0: la ecuación tiene una solución allí (aproximadamente 1,32).',
    warning:
      'Si f no es continua, el teorema no dice nada. Con f(x) = 1/x en [−1, 1] se tiene f(−1) = −1 y f(1) = 1, pero f(x) = 0 nunca ocurre (y f ni siquiera está definida en 0). Que no se cumplan las condiciones no prueba que la conclusión falle: simplemente no queda garantizada.',
    plot: {
      curves: [{ f: (x) => x * x * x - x - 1, tone: 'primary', label: 'f(x) = x³ − x − 1', domain: [-1.2, 2.2] }],
      xRange: [-1.5, 2.5],
      yRange: [-4, 8],
      hlines: [0],
      vlines: [1, 2],
      points: [
        { x: 1, y: -1, label: '(1, −1)' },
        { x: 2, y: 5, label: '(2, 5)' },
        { x: 1.3247, y: 0, tone: 'orange', label: 'c ≈ 1,32' },
      ],
    },
    plotTitle: 'La curva x³ − x − 1 cruza el eje x entre 1 y 2',
  },
  {
    slug: 'valor-extremo',
    title: 'Teorema del valor extremo',
    statement:
      'Si f es continua en un intervalo cerrado y acotado [a, b], entonces f alcanza un valor máximo absoluto y un valor mínimo absoluto en [a, b].',
    conditions: ['f es continua en [a, b].', 'El intervalo es cerrado (incluye a y b) y acotado.'],
    intuition:
      'Una curva continua dibujada sobre un tramo con extremos incluidos no puede "escaparse" hacia arriba o hacia abajo: tiene un punto más alto y un punto más bajo.',
    example:
      'f(x) = x² en [−1, 2] es continua. Su mínimo absoluto es 0 (en x = 0) y su máximo absoluto es 4 (en x = 2).',
    warning:
      'Si el intervalo no es cerrado, no hay garantía. f(x) = x en (0, 1) es continua, pero no tiene máximo ni mínimo: se acerca a 1 y a 0 sin llegar a ellos. Tampoco se garantiza con discontinuidades, como 1/x en [−1, 1].',
    plot: {
      curves: [{ f: (x) => x * x, tone: 'primary', label: 'f(x) = x² en [−1, 2]', domain: [-1, 2] }],
      xRange: [-2, 3],
      yRange: [-1, 6],
      points: [
        { x: -1, y: 1, label: '(−1, 1)' },
        { x: 0, y: 0, tone: 'orange', label: 'mínimo' },
        { x: 2, y: 4, tone: 'orange', label: 'máximo' },
      ],
    },
    plotTitle: 'Parábola x² sobre [−1, 2] con mínimo en x = 0 y máximo en x = 2',
  },
  {
    slug: 'rolle',
    title: 'Teorema de Rolle',
    advanced: true,
    statement:
      'Si f es continua en [a, b], derivable en (a, b) y f(a) = f(b), entonces existe al menos un c en (a, b) tal que f′(c) = 0.',
    conditions: [
      'f es continua en [a, b].',
      'f es derivable en todo punto del intervalo abierto (a, b).',
      'f(a) = f(b).',
    ],
    intuition:
      'Si sales y regresas a la misma altura siguiendo un camino suave, en algún momento la pendiente de la tangente tiene que ser cero (la cima o el fondo del recorrido).',
    example:
      'f(x) = x² − 4x + 3 en [1, 3]: es continua y derivable, y f(1) = f(3) = 0. Entonces existe c en (1, 3) con f′(c) = 0. En efecto, f′(x) = 2x − 4 se anula en c = 2.',
    warning:
      'Si falla una condición, el teorema no se aplica. f(x) = |x| en [−1, 1] cumple f(−1) = f(1) = 1 y es continua, pero no es derivable en x = 0, y no existe ningún c con f′(c) = 0.',
    plot: {
      curves: [{ f: (x) => x * x - 4 * x + 3, tone: 'primary', label: 'f(x) = x² − 4x + 3' }],
      xRange: [-1, 5],
      yRange: [-3, 6],
      hlines: [-1],
      points: [
        { x: 1, y: 0, label: '(1, 0)' },
        { x: 3, y: 0, label: '(3, 0)' },
        { x: 2, y: -1, tone: 'orange', label: 'c = 2: tangente horizontal' },
      ],
    },
    plotTitle: 'Parábola con f(1) = f(3) y tangente horizontal en x = 2',
  },
  {
    slug: 'inyectividad-e-inversa',
    title: 'Criterio de inyectividad para la función inversa',
    statement:
      'Si f: A → B es inyectiva, entonces f es una biyección de A sobre su imagen f(A), y existe la función inversa f⁻¹: f(A) → A. Para que la inversa esté definida en todo B (f⁻¹: B → A), f debe ser, además, sobreyectiva respecto de B, es decir, f(A) = B.',
    conditions: [
      'f es inyectiva en A (entradas distintas dan salidas distintas).',
      'Para que el dominio de f⁻¹ sea todo el codominio B: f(A) = B (f sobreyectiva).',
    ],
    intuition:
      'Para "deshacer" f, cada salida debe provenir de una sola entrada (inyectividad). Y solo se puede deshacer lo que f realmente produce: el dominio de f⁻¹ es la imagen de f.',
    example:
      'f(x) = eˣ de ℝ en ℝ es inyectiva, pero su imagen es (0, ∞), no ℝ. Su inversa es ln, definida únicamente sobre (0, ∞). Para f(x) = x² en ℝ no hay inversa, pero restringida a [0, ∞) sí: f⁻¹(x) = √x.',
    warning:
      'Si f no es inyectiva (como x² en ℝ, con f(−2) = f(2) = 4), no existe inversa sobre todo el dominio: habría que decidir si f⁻¹(4) es 2 o −2. La solución es restringir el dominio.',
    plot: {
      curves: [
        { f: (x) => Math.exp(x), tone: 'primary', label: 'f(x) = eˣ' },
        { f: (x) => Math.log(x), tone: 'orange', label: 'f⁻¹(x) = ln(x)' },
        { f: (x) => x, tone: 'gray', dashed: true, label: 'y = x' },
      ],
      xRange: [-3, 5],
      yRange: [-3, 5],
    },
    plotTitle: 'Las gráficas de eˣ y ln(x) son reflejos respecto de la recta y = x',
  },
];
