import type { Game, PlotSpec, Question } from '../types';

/* ───────────── Detective del dominio ───────────── */

const dominio: Question[] = [
  {
    id: 'dom-1',
    prompt: '¿Cuál es el dominio de f(x) = √(x − 3)?',
    options: [{ text: '(−∞, 3]' }, { text: '[3, ∞)' }, { text: '(3, ∞)' }, { text: 'ℝ' }],
    correctIndex: 1,
    hint: 'La raíz cuadrada real necesita que lo de adentro sea mayor o igual que 0.',
    explanation: 'Se exige x − 3 ≥ 0, o sea x ≥ 3. Como 0 sí tiene raíz (√0 = 0), el 3 se incluye: [3, ∞).',
    feedbackIncorrect: 'Plantea la desigualdad "lo de adentro ≥ 0" y despeja x. Fíjate también en si el extremo se incluye.',
  },
  {
    id: 'dom-2',
    prompt: '¿Cuál es el dominio de f(x) = 1/(x − 2)?',
    options: [{ text: 'ℝ' }, { text: 'ℝ excepto x = 2' }, { text: 'ℝ excepto x = −2' }, { text: '(2, ∞)' }],
    correctIndex: 1,
    hint: '¿Para qué valor de x el denominador vale 0?',
    explanation: 'x − 2 = 0 solo si x = 2, y no se puede dividir por 0. Todos los demás reales sirven.',
    feedbackIncorrect: 'Iguala el denominador a 0 y resuelve. Ese es el único valor prohibido.',
  },
  {
    id: 'dom-3',
    prompt: '¿Cuál es el dominio de f(x) = √(4 − x²)?',
    options: [{ text: '[−2, 2]' }, { text: '(−∞, −2] ∪ [2, ∞)' }, { text: '(−2, 2)' }, { text: 'ℝ' }],
    correctIndex: 0,
    hint: 'Resuelve 4 − x² ≥ 0, es decir, x² ≤ 4.',
    explanation: 'x² ≤ 4 equivale a −2 ≤ x ≤ 2. En los extremos la raíz vale 0, así que se incluyen: [−2, 2].',
    feedbackIncorrect: 'Prueba x = 0 (¿se puede calcular?) y x = 3 (¿se puede?). Eso te dice si el dominio es "el centro" o "los extremos".',
  },
  {
    id: 'dom-4',
    prompt: '¿Cuál es el dominio de f(x) = x/(x² − 9)?',
    options: [{ text: 'ℝ excepto x = 3' }, { text: 'ℝ excepto x = −3' }, { text: 'ℝ excepto x = −3 y x = 3' }, { text: 'ℝ' }],
    correctIndex: 2,
    hint: 'Resuelve x² − 9 = 0. Pueden salir dos soluciones.',
    explanation: 'x² − 9 = (x − 3)(x + 3) = 0 en x = 3 y x = −3. Hay que excluir ambos.',
    feedbackIncorrect: 'La ecuación x² = 9 tiene dos soluciones, no una. Factoriza (x − 3)(x + 3) para verlas.',
  },
  {
    id: 'dom-5',
    prompt: '¿Cuál es el dominio de f(x) = ln(x + 1)?',
    options: [{ text: '[−1, ∞)' }, { text: '(−1, ∞)' }, { text: '(0, ∞)' }, { text: 'ℝ' }],
    correctIndex: 1,
    hint: 'El argumento de un logaritmo debe ser estrictamente positivo.',
    explanation: 'Se pide x + 1 > 0, es decir, x > −1. A diferencia de la raíz, ln(0) no existe, así que el −1 no se incluye.',
    feedbackIncorrect: 'En logaritmos la condición es "mayor que 0", sin igualdad. Despeja x en x + 1 > 0.',
  },
  {
    id: 'dom-6',
    prompt: '¿Cuál es el dominio de f(x) = √(x + 5)/(x − 1)?',
    options: [
      { text: '[−5, ∞)' },
      { text: '[−5, ∞) excepto x = 1' },
      { text: '(−5, ∞) excepto x = 1' },
      { text: 'ℝ excepto x = 1' },
    ],
    correctIndex: 1,
    hint: 'Hay dos restricciones: una por la raíz y otra por el denominador. Deben cumplirse las dos.',
    explanation: 'Raíz: x + 5 ≥ 0 → x ≥ −5. Denominador: x − 1 ≠ 0 → x ≠ 1. Como 1 está dentro de [−5, ∞), hay que sacarlo.',
    feedbackIncorrect: 'Escribe cada restricción por separado y luego combínalas: el dominio es lo que cumple ambas a la vez.',
  },
  {
    id: 'dom-7',
    prompt: '¿Cuál es el dominio de f(x) = 1/√x?',
    options: [{ text: '[0, ∞)' }, { text: '(0, ∞)' }, { text: 'ℝ excepto x = 0' }, { text: 'ℝ' }],
    correctIndex: 1,
    hint: 'La raíz pide x ≥ 0, pero la raíz queda en el denominador.',
    explanation: 'Se necesita x ≥ 0 por la raíz y √x ≠ 0 por el denominador. Eso deja x > 0: (0, ∞).',
    feedbackIncorrect: 'Cuando x = 0, la raíz vale 0 y el denominador se anula. ¿Eso es permitido?',
  },
  {
    id: 'dom-8',
    prompt: '¿Cuál es el dominio de f(x) = (x + 1)/(x² + 1)?',
    options: [{ text: 'ℝ excepto x = −1' }, { text: 'ℝ excepto x = 1 y x = −1' }, { text: 'ℝ' }, { text: '(−∞, 0) ∪ (0, ∞)' }],
    correctIndex: 2,
    hint: '¿Puede x² + 1 valer 0 para algún número real?',
    explanation: 'x² ≥ 0 siempre, así que x² + 1 ≥ 1 y nunca se anula. No hay restricciones: el dominio es ℝ.',
    feedbackIncorrect: 'Ojo: lo que no puede valer 0 es el denominador x² + 1, no el numerador. ¿Existe un real con x² = −1?',
  },
];

/* ───────────── Código de gráficas ───────────── */

const R: Pick<PlotSpec, 'xRange' | 'yRange'> = { xRange: [-5, 5], yRange: [-6, 6] };

function plot(f: (x: number) => number, extra: Partial<PlotSpec> = {}): PlotSpec {
  return { curves: [{ f, tone: 'primary' }], ...R, ...extra };
}

const graficas: Question[] = [
  {
    id: 'graf-1',
    prompt: '¿Qué gráfica corresponde a f(x) = x² − 2?',
    options: [
      { text: 'Gráfica A', plot: plot((x) => 2 - x * x) },
      { text: 'Gráfica B', plot: plot((x) => x * x - 2) },
      { text: 'Gráfica C', plot: plot((x) => x * x + 2) },
      { text: 'Gráfica D', plot: plot((x) => (x - 2) * (x - 2)) },
    ],
    correctIndex: 1,
    hint: 'Es una parábola con a = 1 (abre hacia arriba). ¿En qué punto del eje y está el vértice?',
    explanation: 'f(x) = x² − 2 es y = x² bajada 2 unidades: abre hacia arriba y su vértice es (0, −2). La gráfica B cumple ambas cosas.',
    feedbackIncorrect: 'Mira dos pistas: hacia dónde abre la parábola y dónde queda el vértice. Con "− 2" la gráfica baja.',
  },
  {
    id: 'graf-2',
    prompt: '¿Cuál gráfica es simétrica respecto del origen (función impar)?',
    options: [
      { text: 'Gráfica A', plot: plot((x) => x * x) },
      { text: 'Gráfica B', plot: plot((x) => Math.abs(x)) },
      { text: 'Gráfica C', plot: plot((x) => x * x * x / 4) },
      { text: 'Gráfica D', plot: plot((x) => 2 * Math.cos(x)) },
    ],
    correctIndex: 2,
    hint: 'Si giras la gráfica media vuelta alrededor del origen, debe quedar igual. Una función impar cumple f(−x) = −f(x).',
    explanation: 'La gráfica C (x³/4) cumple f(−x) = −f(x): al girar 180° coincide consigo misma. Las otras son pares (simétricas respecto del eje y).',
    feedbackIncorrect: 'Comprueba con un punto: si (2, y) está en la gráfica, ¿está (−2, −y)? Las gráficas simétricas respecto del eje y NO son impares.',
  },
  {
    id: 'graf-3',
    prompt: '¿Qué gráfica corresponde a f(x) = √x?',
    options: [
      { text: 'Gráfica A', plot: plot((x) => Math.sqrt(-x)) },
      { text: 'Gráfica B', plot: plot((x) => -Math.sqrt(x)) },
      { text: 'Gráfica C', plot: plot((x) => Math.sqrt(x), { points: [{ x: 0, y: 0 }] }) },
      { text: 'Gráfica D', plot: plot((x) => x * x / 4) },
    ],
    correctIndex: 2,
    hint: '¿Para qué valores de x existe √x? ¿Los resultados son positivos o negativos?',
    explanation: '√x solo existe para x ≥ 0 y sus valores son ≥ 0: la curva nace en el origen y crece hacia la derecha, como en la gráfica C.',
    feedbackIncorrect: 'Piensa en el dominio (¿a la derecha o a la izquierda de 0?) y en el signo de los resultados de una raíz.',
  },
  {
    id: 'graf-4',
    prompt: '¿Cuál gráfica corresponde a una función periódica?',
    options: [
      { text: 'Gráfica A', plot: plot((x) => x * x / 4) },
      { text: 'Gráfica B', plot: plot((x) => 3 * Math.sin(x), { xRange: [-7, 7] }) },
      { text: 'Gráfica C', plot: plot((x) => Math.abs(x)) },
      { text: 'Gráfica D', plot: plot((x) => Math.exp(x / 2) - 1) },
    ],
    correctIndex: 1,
    hint: 'Busca la que repite exactamente el mismo patrón a intervalos regulares.',
    explanation: 'Solo la gráfica B (una onda senoidal) repite su forma cada cierto período T. Las otras crecen sin repetirse.',
    feedbackIncorrect: 'Una función periódica se ve como una "onda" que se repite. Descarta las que solo suben o solo tienen forma de V o U.',
  },
  {
    id: 'graf-5',
    prompt: '¿Qué gráfica corresponde a f(x) = 1/x?',
    options: [
      { text: 'Gráfica A', plot: plot((x) => -1 / x) },
      { text: 'Gráfica B', plot: plot((x) => 1 / (x * x)) },
      { text: 'Gráfica C', plot: plot((x) => 1 / x) },
      { text: 'Gráfica D', plot: plot((x) => x) },
    ],
    correctIndex: 2,
    hint: 'Evalúa en x = 1 y en x = −1. ¿En qué cuadrantes quedan los puntos?',
    explanation: 'f(1) = 1 y f(−1) = −1: la curva ocupa el primer y el tercer cuadrante, con asíntotas en los ejes (no está definida en x = 0).',
    feedbackIncorrect: 'Prueba con x = 2 y x = −2: 1/x da un valor positivo y otro negativo. Eso descarta las gráficas que se quedan arriba o en otros cuadrantes.',
  },
  {
    id: 'graf-6',
    prompt: '¿Cuál gráfica es la de una función biyectiva de ℝ en ℝ?',
    options: [
      { text: 'Gráfica A', plot: plot((x) => x * x / 4) },
      { text: 'Gráfica B', plot: plot((x) => Math.exp(x / 2)) },
      { text: 'Gráfica C', plot: plot((x) => x * x * x / 4) },
      { text: 'Gráfica D', plot: plot((x) => Math.abs(x)) },
    ],
    correctIndex: 2,
    hint: 'Biyectiva significa que toda recta horizontal corta la gráfica exactamente una vez, a cualquier altura.',
    explanation: 'x³/4 sube sin parar y alcanza todas las alturas, y cada altura exactamente una vez. La exponencial es inyectiva pero solo toma valores positivos; x²/4 y |x| repiten valores.',
    feedbackIncorrect: 'Imagina rectas horizontales a distintas alturas, también negativas. En la correcta, cada una corta la curva una sola vez.',
  },
];

/* ───────────── Reto de teoremas ───────────── */

const teoremas: Question[] = [
  {
    id: 'teo-1',
    prompt: 'f(x) = x³ − x − 1 es continua en [1, 2], con f(1) = −1 y f(2) = 5. ¿Qué teorema garantiza que existe c en (1, 2) con f(c) = 0?',
    options: [
      { text: 'Teorema del valor intermedio' },
      { text: 'Teorema del valor extremo' },
      { text: 'Teorema de Rolle' },
      { text: 'Ninguno lo garantiza' },
    ],
    correctIndex: 0,
    hint: 'Se trata de que la función "pasa por" una altura intermedia (0) entre f(1) y f(2).',
    explanation: 'f es continua en [1, 2] y 0 está entre f(1) = −1 y f(2) = 5, así que el teorema del valor intermedio asegura un c con f(c) = 0.',
    feedbackIncorrect: 'Pregúntate qué afirma cada teorema: uno habla de alturas intermedias, otro de máximos y mínimos, otro de pendiente cero.',
  },
  {
    id: 'teo-2',
    prompt: 'f(x) = 1/x en [−1, 1]: f(−1) = −1 y f(1) = 1. ¿El teorema del valor intermedio garantiza un c con f(c) = 0?',
    options: [
      { text: 'Sí, porque f(−1) < 0 < f(1)' },
      { text: 'No se aplica: f no es continua en [−1, 1] (ni está definida en 0)' },
      { text: 'Sí, porque f es derivable' },
      { text: 'Sí, por el teorema del valor extremo' },
    ],
    correctIndex: 1,
    hint: 'Antes de usar un teorema, revisa que se cumplan todas sus condiciones. ¿Qué pasa con f en x = 0?',
    explanation: 'f no está definida en 0, así que no es continua en todo [−1, 1]. El teorema no se aplica; y de hecho 1/x nunca vale 0.',
    feedbackIncorrect: 'Que los signos de los extremos sean distintos no basta: la condición clave es la continuidad en todo el intervalo cerrado.',
  },
  {
    id: 'teo-3',
    prompt: 'f(x) = x² en [−1, 2]. ¿Qué teorema asegura que f alcanza un máximo y un mínimo absolutos?',
    options: [
      { text: 'Teorema del valor extremo' },
      { text: 'Teorema del valor intermedio' },
      { text: 'Teorema de Rolle' },
      { text: 'Criterio de inyectividad' },
    ],
    correctIndex: 0,
    hint: 'La palabra clave es "máximo y mínimo absolutos" sobre un intervalo cerrado.',
    explanation: 'f es continua en el intervalo cerrado y acotado [−1, 2]. El teorema del valor extremo garantiza máximo y mínimo: aquí 4 (en x = 2) y 0 (en x = 0).',
    feedbackIncorrect: 'Busca el teorema cuya conclusión menciona valores máximo y mínimo.',
  },
  {
    id: 'teo-4',
    prompt: 'f(x) = x² − 4x + 3 en [1, 3]. ¿Se cumplen las condiciones del teorema de Rolle?',
    options: [
      { text: 'Sí: es continua en [1, 3], derivable en (1, 3) y f(1) = f(3) = 0' },
      { text: 'No: f(1) ≠ f(3)' },
      { text: 'No: no es derivable en (1, 3)' },
      { text: 'No: no es continua en [1, 3]' },
    ],
    correctIndex: 0,
    hint: 'Calcula f(1) y f(3). Los polinomios son continuos y derivables en todas partes.',
    explanation: 'f(1) = 1 − 4 + 3 = 0 y f(3) = 9 − 12 + 3 = 0. Al ser un polinomio, es continua y derivable. Por Rolle existe c con f′(c) = 0: c = 2.',
    feedbackIncorrect: 'Evalúa f en los dos extremos del intervalo y compara. Luego recuerda que los polinomios no tienen saltos ni picos.',
  },
  {
    id: 'teo-5',
    prompt: 'f(x) = |x| en [−1, 1] cumple f(−1) = f(1) = 1 y es continua. ¿Por qué no se puede aplicar el teorema de Rolle?',
    options: [
      { text: 'No es continua en [−1, 1]' },
      { text: 'No es derivable en x = 0, que está dentro de (−1, 1)' },
      { text: 'Porque f(−1) ≠ f(1)' },
      { text: 'Sí se puede aplicar: existe c con f′(c) = 0' },
    ],
    correctIndex: 1,
    hint: '¿Cómo es la gráfica de |x| en x = 0? ¿Tiene tangente allí?',
    explanation: '|x| tiene un pico en x = 0 y no es derivable allí. Falta una condición y el teorema no se aplica; de hecho, f′(x) vale −1 o 1, nunca 0.',
    feedbackIncorrect: 'Dos de las condiciones sí se cumplen (continuidad y f(−1) = f(1)). Revisa la que queda: la derivabilidad.',
  },
  {
    id: 'teo-6',
    prompt: 'Quieres definir la inversa de f(x) = x² con dominio ℝ. ¿Cuál es el problema y cómo se arregla?',
    options: [
      { text: 'f no es inyectiva (f(−2) = f(2)); se restringe el dominio, por ejemplo a [0, ∞)' },
      { text: 'f no es continua; se cambia por una función continua' },
      { text: 'f no es derivable; se usa la derivada' },
      { text: 'No hay problema: la inversa es √x en todo ℝ' },
    ],
    correctIndex: 0,
    hint: '¿Puede haber una salida (por ejemplo, 4) que provenga de dos entradas distintas?',
    explanation: 'Como f(−2) = f(2) = 4, no se sabría si f⁻¹(4) es 2 o −2. Con el dominio [0, ∞), f es inyectiva y su inversa es √x.',
    feedbackIncorrect: 'Piensa en el criterio de inyectividad: para tener inversa, cada salida debe venir de una sola entrada.',
  },
  {
    id: 'teo-7',
    prompt: 'f(x) = x en el intervalo abierto (0, 1). ¿Alcanza un valor máximo absoluto?',
    options: [
      { text: 'Sí, en x = 1' },
      { text: 'No: el intervalo no es cerrado, el teorema no aplica y de hecho no hay máximo' },
      { text: 'Sí, porque es continua' },
      { text: 'Sí, por el teorema del valor intermedio' },
    ],
    correctIndex: 1,
    hint: '¿Pertenece x = 1 al intervalo (0, 1)? ¿Hay un valor más grande que cualquiera que elijas?',
    explanation: 'En (0, 1) no está el 1: para cualquier x elegido, hay otro más cercano a 1 con valor mayor. No hay máximo. El teorema del valor extremo exige un intervalo cerrado.',
    feedbackIncorrect: 'Revisa si el intervalo incluye sus extremos. Sin extremos incluidos, la función puede acercarse a un valor sin alcanzarlo.',
  },
];

/* ───────────── Caza de errores ───────────── */

const errores: Question[] = [
  {
    id: 'err-1',
    prompt: 'Una estudiante halla el dominio de f(x) = √(x − 4)/(x − 6). ¿En qué paso se equivoca?',
    steps: [
      'Paso 1: la raíz exige x − 4 ≥ 0, entonces x ≥ 4.',
      'Paso 2: el denominador exige x − 6 ≠ 0, entonces x ≠ 6.',
      'Paso 3: por lo tanto, el dominio es [4, ∞).',
    ],
    options: [{ text: 'Paso 1' }, { text: 'Paso 2' }, { text: 'Paso 3' }, { text: 'No hay errores' }],
    correctIndex: 2,
    hint: 'Los pasos 1 y 2 están bien. ¿La conclusión usa las dos restricciones?',
    explanation: 'El paso 3 olvida la restricción x ≠ 6. Como 6 está en [4, ∞), hay que excluirlo: el dominio correcto es [4, ∞) excepto x = 6.',
    feedbackIncorrect: 'Comprueba que la conclusión respeta todas las condiciones obtenidas antes. ¿Pertenece x = 6 a [4, ∞)?',
  },
  {
    id: 'err-2',
    prompt: 'Un estudiante evalúa f(x) = 2x² − 3x en x = −2. ¿En qué paso se equivoca?',
    steps: [
      'Paso 1: f(−2) = 2·(−2)² − 3·(−2).',
      'Paso 2: = 2·(−4) − 3·(−2) = −8 + 6.',
      'Paso 3: = −2.',
    ],
    options: [{ text: 'Paso 1' }, { text: 'Paso 2' }, { text: 'Paso 3' }, { text: 'No hay errores' }],
    correctIndex: 1,
    hint: 'Calcula (−2)² con mucho cuidado.',
    explanation: '(−2)² = 4, no −4. El paso 2 correcto es 2·4 − 3·(−2) = 8 + 6, y el resultado es f(−2) = 14.',
    feedbackIncorrect: 'Un número negativo elevado al cuadrado da positivo. Revisa el paso en el que aparece (−2)².',
  },
  {
    id: 'err-3',
    prompt: 'Con f(x) = x + 1 y g(x) = x², se calcula (f∘g)(x). ¿En qué paso hay un error?',
    steps: [
      'Paso 1: (f∘g)(x) = f(g(x)).',
      'Paso 2: = f(x²).',
      'Paso 3: = (x + 1)².',
    ],
    options: [{ text: 'Paso 1' }, { text: 'Paso 2' }, { text: 'Paso 3' }, { text: 'No hay errores' }],
    correctIndex: 2,
    hint: 'f suma 1 a lo que reciba. ¿Qué recibe en f(x²)?',
    explanation: 'f(x²) = x² + 1, porque f le suma 1 a su entrada, que aquí es x². Lo que se escribió, (x + 1)², sería g(f(x)), la composición en el otro orden.',
    feedbackIncorrect: 'Aplica la regla de f a la entrada x²: "sumar 1 a la entrada". No te olvides del orden de la composición.',
  },
  {
    id: 'err-4',
    prompt: 'Se busca la inversa de f(x) = 2x + 3. ¿En qué paso está el error?',
    steps: [
      'Paso 1: y = 2x + 3.',
      'Paso 2: se intercambian las variables: x = 2y + 3.',
      'Paso 3: se despeja y: 2y = x + 3, luego y = (x + 3)/2.',
    ],
    options: [{ text: 'Paso 1' }, { text: 'Paso 2' }, { text: 'Paso 3' }, { text: 'No hay errores' }],
    correctIndex: 2,
    hint: 'Al despejar, el +3 pasa al otro lado. ¿Con qué signo?',
    explanation: 'De x = 2y + 3 se obtiene 2y = x − 3, y por tanto f⁻¹(x) = (x − 3)/2. Comprobación: f(f⁻¹(x)) = 2·(x − 3)/2 + 3 = x.',
    feedbackIncorrect: 'Cuando un término pasa al otro lado de la igualdad, cambia de signo. Prueba tu inversa componiendo con f.',
  },
  {
    id: 'err-5',
    prompt: 'Se afirma que f(x) = x² es inyectiva en ℝ. ¿Qué paso del razonamiento falla?',
    steps: [
      'Paso 1: se calculan f(1) = 1, f(2) = 4 y f(3) = 9.',
      'Paso 2: son tres valores distintos para entradas distintas.',
      'Paso 3: por lo tanto, f es inyectiva en ℝ.',
    ],
    options: [{ text: 'Paso 1' }, { text: 'Paso 2' }, { text: 'Paso 3' }, { text: 'No hay errores' }],
    correctIndex: 2,
    hint: '¿Basta con probar unos cuantos valores? ¿Y los negativos?',
    explanation: 'Probar algunos valores no demuestra inyectividad. De hecho f(−2) = f(2) = 4, así que x² no es inyectiva en ℝ (sí lo es en [0, ∞)).',
    feedbackIncorrect: 'Para decir que una función es inyectiva, no puede haber ni un solo par de entradas distintas con la misma salida. Busca uno con números opuestos.',
  },
  {
    id: 'err-6',
    prompt: 'Se calcula el rango de f(x) = x² + 1. ¿En qué paso hay un error?',
    steps: [
      'Paso 1: x² ≥ 0 para todo x real.',
      'Paso 2: entonces x² + 1 ≥ 1.',
      'Paso 3: por lo tanto, el rango es [0, ∞).',
    ],
    options: [{ text: 'Paso 1' }, { text: 'Paso 2' }, { text: 'Paso 3' }, { text: 'No hay errores' }],
    correctIndex: 2,
    hint: 'El paso 2 dice que los valores son al menos 1. ¿La conclusión respeta eso?',
    explanation: 'Si x² + 1 ≥ 1 y se alcanza el 1 (en x = 0), el rango es [1, ∞), no [0, ∞). El vértice de la parábola es (0, 1).',
    feedbackIncorrect: 'Compara el paso 3 con lo que concluye el paso 2. ¿Puede f(x) valer 0 alguna vez?',
  },
  {
    id: 'err-7',
    prompt: 'Se describe la gráfica de g(x) = (x − 3)² a partir de y = x². ¿Dónde está el error?',
    steps: [
      'Paso 1: se parte de f(x) = x².',
      'Paso 2: g(x) = f(x − 3).',
      'Paso 3: como se resta 3 dentro del paréntesis, la gráfica se desplaza 3 unidades a la izquierda.',
    ],
    options: [{ text: 'Paso 1' }, { text: 'Paso 2' }, { text: 'Paso 3' }, { text: 'No hay errores' }],
    correctIndex: 2,
    hint: 'El vértice de g está donde x − 3 = 0. ¿En qué x ocurre eso?',
    explanation: 'x − 3 = 0 en x = 3: el vértice pasa de (0, 0) a (3, 0). La gráfica se desplaza 3 unidades a la derecha, no a la izquierda.',
    feedbackIncorrect: 'Averigua dónde queda el vértice resolviendo x − 3 = 0. Su ubicación te dice hacia dónde se movió la parábola.',
  },
];

export const games: Game[] = [
  {
    id: 'detective-del-dominio',
    title: 'Detective del dominio',
    tagline: 'Encuentra las restricciones ocultas.',
    description:
      'Raíces, denominadores y logaritmos: descubre qué valores de x están prohibidos y escribe el dominio correcto.',
    icon: 'search',
    level: 'Básico',
    questions: dominio,
  },
  {
    id: 'codigo-de-graficas',
    title: 'Código de gráficas',
    tagline: 'Descifra qué gráfica encaja.',
    description:
      'Relaciona fórmulas y propiedades (simetría, periodicidad, biyectividad) con la gráfica que les corresponde.',
    icon: 'chart',
    level: 'Intermedio',
    questions: graficas,
  },
  {
    id: 'reto-de-teoremas',
    title: 'Reto de teoremas',
    tagline: 'Elige el teorema y revisa sus condiciones.',
    description:
      'Decide qué teorema aplicar, comprueba si se cumplen sus condiciones y detecta cuándo no se puede aplicar.',
    icon: 'scale',
    level: 'Avanzado',
    questions: teoremas,
  },
  {
    id: 'caza-de-errores',
    title: 'Caza de errores',
    tagline: 'Detecta el fallo en la solución.',
    description:
      'Lee soluciones paso a paso y encuentra dónde se equivocó quien las escribió. Aprender a revisar es aprender a resolver.',
    icon: 'bug',
    level: 'Intermedio',
    questions: errores,
  },
];

export function getGame(id: string | undefined): Game | undefined {
  return games.find((g) => g.id === id);
}
