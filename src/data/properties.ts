import type { FunctionProperty } from '../types';

export const properties: FunctionProperty[] = [
  {
    slug: 'creciente-decreciente',
    title: 'Funciones crecientes y decrecientes',
    definition:
      'f es creciente en un intervalo I si, al tomar x₁ < x₂ en I, se cumple f(x₁) < f(x₂) (estrictamente creciente; si solo se pide f(x₁) ≤ f(x₂) se dice no decreciente). Es decreciente en I si x₁ < x₂ implica f(x₁) > f(x₂).',
    formal: 'x₁ < x₂ ⟹ f(x₁) < f(x₂)  (creciente)      x₁ < x₂ ⟹ f(x₁) > f(x₂)  (decreciente)',
    graphMeaning:
      'Leyendo de izquierda a derecha, la gráfica sube en una zona creciente y baja en una zona decreciente.',
    example:
      'f(x) = x² es decreciente en (−∞, 0] y creciente en [0, ∞). En cambio, f(x) = 2x + 1 es creciente en todo ℝ.',
    warnings: [
      'Creciente no significa "positiva": f(x) = x − 10 es creciente aunque tome valores negativos.',
      'Una función puede cambiar de comportamiento: hay que indicar en qué intervalo se cumple.',
    ],
    domainNote:
      'Que una función sea creciente o decreciente depende del intervalo considerado, no solo de la regla.',
    plot: {
      curves: [{ f: (x) => x * x, tone: 'primary', label: 'f(x) = x²' }],
      xRange: [-4, 4],
      yRange: [-2, 10],
      points: [
        { x: 0, y: 0, tone: 'orange', label: 'cambio de sentido' },
        { x: -2, y: 4 },
        { x: 2, y: 4 },
      ],
    },
    plotTitle: 'Parábola y = x²: baja hasta x = 0 y luego sube',
  },
  {
    slug: 'pares',
    title: 'Funciones pares',
    definition:
      'f es par si su dominio es simétrico respecto del 0 y f(−x) = f(x) para todo x del dominio.',
    formal: 'f(−x) = f(x)',
    graphMeaning: 'La gráfica es simétrica respecto del eje y: el lado izquierdo es el reflejo del derecho.',
    example: 'f(x) = x⁴ − 3x² es par: f(−2) = 16 − 12 = 4 = f(2).',
    warnings: [
      'Probar un solo valor no demuestra que sea par: debe cumplirse para todo x del dominio.',
      'Una función puede no ser par ni impar, como f(x) = x² + x.',
    ],
    domainNote:
      'El dominio debe ser simétrico. Por ejemplo, f(x) = x² restringida a [0, 3] no es par, porque −1 no está en su dominio.',
    plot: {
      curves: [{ f: (x) => Math.pow(x, 4) - 3 * x * x, tone: 'primary', label: 'f(x) = x⁴ − 3x²' }],
      xRange: [-3, 3],
      yRange: [-4, 8],
      vlines: [0],
      points: [
        { x: -2, y: 4, label: '(−2, 4)' },
        { x: 2, y: 4, label: '(2, 4)' },
      ],
    },
    plotTitle: 'Gráfica de f(x) = x⁴ − 3x², simétrica respecto del eje y',
  },
  {
    slug: 'impares',
    title: 'Funciones impares',
    definition:
      'f es impar si su dominio es simétrico respecto del 0 y f(−x) = −f(x) para todo x del dominio.',
    formal: 'f(−x) = −f(x)',
    graphMeaning:
      'La gráfica es simétrica respecto del origen: al girarla 180° alrededor de (0, 0) coincide consigo misma.',
    example: 'f(x) = x³ − 3x es impar: f(−2) = −8 + 6 = −2 y −f(2) = −(8 − 6) = −2.',
    warnings: [
      'Si 0 está en el dominio de una función impar, necesariamente f(0) = 0.',
      'Ser impar no significa "no ser par": la única función que es par e impar a la vez, en un dominio simétrico, es f(x) = 0.',
    ],
    domainNote: 'Como en las pares, el dominio debe ser simétrico respecto del 0.',
    plot: {
      curves: [{ f: (x) => Math.pow(x, 3) - 3 * x, tone: 'primary', label: 'f(x) = x³ − 3x' }],
      xRange: [-3, 3],
      yRange: [-6, 6],
      points: [
        { x: -2, y: -2, label: '(−2, −2)' },
        { x: 2, y: 2, label: '(2, 2)' },
        { x: 0, y: 0, tone: 'orange' },
      ],
    },
    plotTitle: 'Gráfica de f(x) = x³ − 3x, simétrica respecto del origen',
  },
  {
    slug: 'inyectivas',
    title: 'Funciones inyectivas',
    definition:
      'f es inyectiva si entradas distintas dan salidas distintas: x₁ ≠ x₂ implica f(x₁) ≠ f(x₂). De forma equivalente, f(x₁) = f(x₂) implica x₁ = x₂.',
    formal: 'f(x₁) = f(x₂) ⟹ x₁ = x₂',
    graphMeaning:
      'Prueba de la recta horizontal: la función es inyectiva si toda recta horizontal corta la gráfica, como máximo, en un punto.',
    example:
      'f(x) = 2x + 1 es inyectiva en ℝ. En cambio, f(x) = x² no lo es en ℝ porque f(−2) = f(2) = 4, pero sí lo es si el dominio es [0, ∞).',
    warnings: [
      'Ser inyectiva depende del dominio: x² es inyectiva en [0, ∞) y no lo es en ℝ.',
      'Inyectiva no quiere decir que se tomen todos los valores del codominio (eso es sobreyectiva).',
    ],
    domainNote: 'Cambiar el dominio puede convertir una función no inyectiva en inyectiva.',
    plot: {
      curves: [{ f: (x) => x * x, tone: 'primary', label: 'f(x) = x² en ℝ' }],
      xRange: [-4, 4],
      yRange: [-2, 10],
      hlines: [4],
      points: [
        { x: -2, y: 4, tone: 'orange', label: '(−2, 4)' },
        { x: 2, y: 4, tone: 'orange', label: '(2, 4)' },
      ],
    },
    plotTitle: 'La recta horizontal y = 4 corta dos veces la parábola: no es inyectiva en ℝ',
  },
  {
    slug: 'sobreyectivas',
    title: 'Funciones sobreyectivas',
    definition:
      'f: A → B es sobreyectiva si todo elemento y de B es imagen de algún x de A: para cada y ∈ B existe x ∈ A con f(x) = y. Equivale a decir que el rango es igual al codominio.',
    formal: 'Rango(f) = B',
    graphMeaning:
      'Toda recta horizontal que pase por un valor y del codominio debe cortar la gráfica al menos una vez.',
    example:
      'f: ℝ → ℝ, f(x) = x² no es sobreyectiva: ningún x da −2. Pero f: ℝ → [0, ∞), f(x) = x² sí lo es.',
    warnings: [
      'La misma regla puede ser sobreyectiva o no según el codominio que se declare.',
      'Antes de decidir, escribe bien el codominio: f: A → B.',
    ],
    domainNote: 'La sobreyectividad depende del codominio B (y también del dominio A).',
    plot: {
      curves: [{ f: (x) => x * x, tone: 'primary', label: 'f(x) = x²' }],
      xRange: [-4, 4],
      yRange: [-4, 10],
      hlines: [-2],
    },
    plotTitle: 'La recta y = −2 no corta la parábola: x² no alcanza ese valor',
  },
  {
    slug: 'biyectivas',
    title: 'Funciones biyectivas',
    definition:
      'f: A → B es biyectiva si es inyectiva y sobreyectiva a la vez. Entonces cada elemento de B es imagen de exactamente un elemento de A, y existe la función inversa f⁻¹: B → A.',
    formal: 'inyectiva + sobreyectiva',
    graphMeaning:
      'Toda recta horizontal que pase por un valor del codominio corta la gráfica exactamente una vez.',
    example:
      'f: ℝ → ℝ, f(x) = x³ es biyectiva. Y f(x) = eˣ es inyectiva en ℝ pero no sobreyectiva sobre ℝ (solo toma valores positivos); como función ℝ → (0, ∞) sí es biyectiva y su inversa es ln.',
    warnings: [
      'Para hablar de biyectividad hay que fijar dominio y codominio.',
      'Si una función solo es inyectiva, igualmente tiene inversa, pero definida sobre su imagen.',
    ],
    domainNote: 'Cambiar el codominio al conjunto imagen convierte una función inyectiva en biyectiva.',
    plot: {
      curves: [{ f: (x) => x * x * x, tone: 'primary', label: 'f(x) = x³' }],
      xRange: [-3, 3],
      yRange: [-8, 8],
      hlines: [3],
      points: [{ x: Math.cbrt(3), y: 3, tone: 'orange', label: 'un solo corte' }],
    },
    plotTitle: 'La recta y = 3 corta una sola vez la gráfica de x³',
  },
  {
    slug: 'periodicas',
    title: 'Funciones periódicas',
    definition:
      'f es periódica si existe un número T > 0 tal que f(x + T) = f(x) para todo x del dominio (con x + T también en el dominio). El menor T > 0 que cumple esto, si existe, se llama período.',
    formal: 'f(x + T) = f(x)',
    graphMeaning: 'La gráfica repite exactamente el mismo patrón cada T unidades en horizontal.',
    example: 'f(x) = sen(x) tiene período 2π ≈ 6,28. En cambio, f(x) = sen(2x) tiene período π.',
    warnings: [
      'Si T es un período, también lo son 2T, 3T…: se llama "el período" al menor positivo.',
      'Las funciones constantes cumplen la definición para cualquier T, pero no tienen un período mínimo (nota avanzada).',
    ],
    domainNote: 'El dominio debe permitir el desplazamiento: si x está en él, x + T también.',
    plot: {
      curves: [{ f: (x) => Math.sin(x), tone: 'primary', label: 'f(x) = sen(x)' }],
      xRange: [-7, 7],
      yRange: [-2, 2],
      points: [
        { x: 0, y: 0 },
        { x: 2 * Math.PI, y: 0, tone: 'orange', label: 'x = 2π' },
      ],
    },
    plotTitle: 'Gráfica de sen(x), que repite su forma cada 2π',
  },
];
