import type { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    slug: 'que-es-una-funcion',
    order: 1,
    title: 'Qué es una función',
    summary: 'Una regla que asigna a cada entrada exactamente una salida.',
    minutes: 8,
    level: 'Básico',
    definition:
      'Una función f de un conjunto A en un conjunto B es una regla que asigna a cada elemento x de A exactamente un elemento f(x) de B. El conjunto A se llama dominio y B se llama codominio.',
    notation: ['f: A → B', 'x ↦ f(x)', 'y = f(x)  (x es la entrada o variable independiente; y es la salida)'],
    example: {
      title: 'Estudiantes y documentos',
      body: [
        'Si a cada estudiante de un curso le asignamos su número de documento, obtenemos una función: cada estudiante tiene exactamente un número.',
        'En cambio, "a cada persona asignarle sus hermanos" no es una función: una persona puede tener varios hermanos (varias salidas) o ninguno (ninguna salida).',
        'Fíjate en esto: dos entradas distintas sí pueden tener la misma salida. En f(x) = x² se cumple f(−2) = f(2) = 4 y sigue siendo una función.',
      ],
    },
    pitfalls: [
      'Una misma entrada nunca puede tener dos salidas distintas.',
      'Que dos entradas distintas compartan salida NO impide que sea función.',
      'No toda ecuación con x e y define a y como función de x: por ejemplo x = y² da dos valores de y para cada x > 0.',
    ],
    graphLink:
      'Prueba de la recta vertical: una curva es la gráfica de una función de x si toda recta vertical la corta, como máximo, en un punto. La parábola y = x² la cumple.',
    plot: {
      curves: [{ f: (x) => x * x, tone: 'primary', label: 'y = x²' }],
      xRange: [-4, 4],
      yRange: [-2, 10],
      vlines: [1.5],
      points: [{ x: 1.5, y: 2.25, label: 'un solo punto' }],
    },
    plotTitle: 'Parábola y = x² cortada por una recta vertical en un solo punto',
    activity: {
      id: 'act-que-es-una-funcion',
      prompt: '¿Cuál de estas relaciones NO define a y como función de x?',
      options: [
        { text: 'y = 2x + 1' },
        { text: 'y = x²' },
        { text: 'x = y² (para x > 0 salen dos valores de y)' },
        { text: 'y = |x|' },
      ],
      correctIndex: 2,
      hint: 'Elige un valor positivo de x, por ejemplo x = 4, y mira cuántos valores de y salen en cada opción.',
      explanation:
        'Con x = y² y x = 4 se obtiene y = 2 o y = −2: una entrada, dos salidas. Por eso no es función de x. Las otras tres dan un único y para cada x.',
      feedbackIncorrect:
        'Casi. Prueba con x = 4 en cada relación y cuenta cuántos valores de y obtienes. Una función permite solo uno.',
    },
  },
  {
    slug: 'notacion-y-evaluacion',
    order: 2,
    title: 'Notación y evaluación de funciones',
    summary: 'Cómo leer f(x) y cómo sustituir valores sin equivocarte.',
    minutes: 8,
    level: 'Básico',
    definition:
      'f(x) se lee "f de x" y es el valor que la función f asigna a x. Evaluar una función en un número a significa reemplazar la x por a en la regla y calcular el resultado f(a).',
    notation: ['f(x) = 3x² − 2x + 1', 'f(a): sustituir x por a', 'f(a + h): sustituir x por la expresión completa a + h'],
    example: {
      title: 'Evaluar f(x) = 3x² − 2x + 1',
      body: [
        'f(2) = 3·(2)² − 2·(2) + 1 = 12 − 4 + 1 = 9.',
        'f(−1) = 3·(−1)² − 2·(−1) + 1 = 3 + 2 + 1 = 6. Usa paréntesis al sustituir negativos.',
        'f(a + 1) = 3(a + 1)² − 2(a + 1) + 1 = 3a² + 6a + 3 − 2a − 2 + 1 = 3a² + 4a + 2.',
      ],
      table: [
        ['x', '−1', '0', '1', '2'],
        ['f(x)', '6', '1', '2', '9'],
      ],
    },
    pitfalls: [
      'f(x) no significa "f multiplicada por x": es el nombre de la función aplicado a x.',
      'En general f(a + b) ≠ f(a) + f(b). Por ejemplo, con f(x) = x²: f(1 + 2) = 9, pero f(1) + f(2) = 5.',
      'Al sustituir un número negativo en x², escribe (−2)² = 4, no −2² = −4.',
    ],
    graphLink:
      'Evaluar f en 2 equivale a mirar la altura de la gráfica sobre x = 2: el punto (2, f(2)) = (2, 9) pertenece a la gráfica.',
    plot: {
      curves: [{ f: (x) => 3 * x * x - 2 * x + 1, tone: 'primary', label: 'f(x) = 3x² − 2x + 1' }],
      xRange: [-2, 3],
      yRange: [-2, 14],
      points: [
        { x: 2, y: 9, label: '(2, 9)' },
        { x: -1, y: 6, label: '(−1, 6)' },
      ],
    },
    plotTitle: 'Gráfica de f(x) = 3x² − 2x + 1 con los puntos (2, 9) y (−1, 6)',
    activity: {
      id: 'act-notacion-y-evaluacion',
      prompt: 'Si f(x) = x² − 3x, ¿cuánto vale f(−2)?',
      options: [{ text: '−2' }, { text: '10' }, { text: '−10' }, { text: '2' }],
      correctIndex: 1,
      hint: 'Sustituye con paréntesis: (−2)² − 3·(−2).',
      explanation: 'f(−2) = (−2)² − 3·(−2) = 4 + 6 = 10. El signo menos de −3·(−2) se vuelve suma.',
      feedbackIncorrect:
        'Revisa los signos. Escribe la sustitución con paréntesis, (−2)² − 3·(−2), y calcula cada parte por separado.',
    },
  },
  {
    slug: 'dominio-y-rango',
    order: 3,
    title: 'Dominio y rango',
    summary: 'Qué entradas están permitidas y qué salidas se obtienen.',
    minutes: 10,
    level: 'Básico',
    definition:
      'El dominio de f es el conjunto de valores de x para los que f(x) está definida (aquí, trabajamos con números reales). El rango o imagen es el conjunto de valores y que f realmente toma. El codominio es el conjunto de llegada declarado, y el rango siempre está contenido en él.',
    notation: ['Dom(f) = { x ∈ ℝ : f(x) está definida }', 'Rango(f) = { f(x) : x ∈ Dom(f) }', 'Intervalos: [2, ∞) incluye al 2; (2, ∞) no lo incluye'],
    example: {
      title: 'Dominio y rango de f(x) = √(x − 2)',
      body: [
        'La raíz cuadrada real exige que lo de adentro sea mayor o igual que 0: x − 2 ≥ 0, es decir, x ≥ 2. Dominio: [2, ∞).',
        'Como la raíz cuadrada nunca es negativa y toma todos los valores desde 0 hacia arriba, el rango es [0, ∞).',
      ],
    },
    pitfalls: [
      'Denominador: nunca puede ser 0. En f(x) = 1/(x + 4) hay que excluir x = −4.',
      'Raíz de índice par: lo de adentro debe ser ≥ 0.',
      'Logaritmo: el argumento debe ser > 0 (estrictamente positivo).',
      'Rango y codominio no son lo mismo: f: ℝ → ℝ con f(x) = x² tiene rango [0, ∞), no todo ℝ.',
    ],
    graphLink:
      'En la gráfica, el dominio es la "sombra" de la curva sobre el eje x y el rango es su sombra sobre el eje y. Aquí la curva empieza en x = 2 y nunca baja de y = 0.',
    plot: {
      curves: [{ f: (x) => Math.sqrt(x - 2), tone: 'primary', label: 'f(x) = √(x − 2)' }],
      xRange: [-2, 10],
      yRange: [-2, 4],
      points: [{ x: 2, y: 0, label: '(2, 0)' }],
    },
    plotTitle: 'Gráfica de f(x) = √(x − 2), que comienza en el punto (2, 0)',
    activity: {
      id: 'act-dominio-y-rango',
      prompt: '¿Cuál es el dominio de f(x) = 1/(x + 4)?',
      options: [{ text: 'ℝ' }, { text: 'ℝ excepto x = 4' }, { text: 'ℝ excepto x = −4' }, { text: '[−4, ∞)' }],
      correctIndex: 2,
      hint: '¿Qué valor de x vuelve cero el denominador x + 4?',
      explanation: 'x + 4 = 0 cuando x = −4, y no se puede dividir entre 0. Se excluye solo ese valor: Dom(f) = ℝ ∖ {−4}.',
      feedbackIncorrect:
        'Resuelve la ecuación "denominador = 0". El valor que encuentres es el único que debes excluir.',
    },
  },
  {
    slug: 'representaciones',
    order: 4,
    title: 'Tablas, reglas, diagramas y gráficas',
    summary: 'Cuatro formas de representar la misma función.',
    minutes: 9,
    level: 'Básico',
    definition:
      'Una misma función puede representarse con una regla (fórmula), una tabla de valores, un diagrama de flechas entre conjuntos o una gráfica de puntos (x, f(x)) en el plano cartesiano. Cada representación destaca algo distinto.',
    notation: ['Regla: f(x) = 2x − 1', 'Tabla: pares (x, f(x))', 'Diagrama: flechas de A hacia B', 'Gráfica: puntos (x, f(x))'],
    example: {
      title: 'f(x) = 2x − 1 de cuatro maneras',
      body: [
        'Regla: se duplica la entrada y se resta 1.',
        'Tabla: se evalúa la regla en varios valores.',
        'Diagrama: −1 → −3, 0 → −1, 1 → 1, 2 → 3. De cada elemento del dominio sale exactamente una flecha.',
        'Gráfica: los puntos (−1, −3), (0, −1), (1, 1), (2, 3) están alineados sobre una recta.',
      ],
      table: [
        ['x', '−1', '0', '1', '2'],
        ['f(x)', '−3', '−1', '1', '3'],
      ],
    },
    pitfalls: [
      'Una tabla solo muestra algunos valores: no basta para saber qué pasa entre ellos.',
      'Unir los puntos con una línea solo tiene sentido si el dominio es continuo (como los números reales).',
      'En un diagrama de flechas, dos flechas saliendo del mismo elemento indican que NO es función.',
    ],
    graphLink:
      'Los puntos de la tabla caen sobre la recta y = 2x − 1. Al unir todos los puntos posibles del dominio real se obtiene la gráfica completa.',
    plot: {
      curves: [{ f: (x) => 2 * x - 1, tone: 'primary', label: 'f(x) = 2x − 1' }],
      xRange: [-4, 4],
      yRange: [-6, 6],
      points: [
        { x: -1, y: -3 },
        { x: 0, y: -1 },
        { x: 1, y: 1 },
        { x: 2, y: 3 },
      ],
    },
    plotTitle: 'Recta y = 2x − 1 con los puntos de la tabla',
    activity: {
      id: 'act-representaciones',
      prompt: 'Una tabla muestra: x = 1, 2, 3 y f(x) = 4, 7, 10. ¿Qué regla la produce?',
      options: [{ text: 'f(x) = x + 3' }, { text: 'f(x) = 3x + 1' }, { text: 'f(x) = 4x' }, { text: 'f(x) = 2x + 2' }],
      correctIndex: 1,
      hint: 'Cada vez que x sube 1, f(x) sube 3. Eso te dice la pendiente; luego ajusta el valor inicial.',
      explanation: 'Con f(x) = 3x + 1: f(1) = 4, f(2) = 7 y f(3) = 10. Las otras reglas fallan en al menos un valor.',
      feedbackIncorrect: 'Comprueba cada opción con los tres valores de la tabla; la regla correcta debe acertar los tres.',
    },
  },
  {
    slug: 'tipos-de-funciones',
    order: 5,
    title: 'Tipos y representaciones de funciones',
    summary: 'Familias de funciones y cómo reconocerlas por su regla y su gráfica.',
    minutes: 12,
    level: 'Intermedio',
    definition:
      'Las funciones se agrupan en familias según su regla: lineales (mx + b), cuadráticas (ax² + bx + c con a ≠ 0), con raíz cuadrada, racionales (cociente de polinomios), exponenciales (aˣ con a > 0 y a ≠ 1), con valor absoluto, periódicas como seno y coseno, y definidas por tramos.',
    notation: [
      'Lineal: f(x) = mx + b  (m: pendiente, b: ordenada en el origen)',
      'Cuadrática: f(x) = ax² + bx + c, a ≠ 0  (vértice en x = −b/(2a))',
      'Exponencial: f(x) = aˣ, a > 0, a ≠ 1',
      'Racional: f(x) = P(x)/Q(x), con Q(x) ≠ 0',
    ],
    example: {
      title: 'Analizar f(x) = x² − 4x + 3',
      body: [
        'Es cuadrática con a = 1 > 0, así que abre hacia arriba.',
        'Factorizando: x² − 4x + 3 = (x − 1)(x − 3), por lo que los ceros son x = 1 y x = 3.',
        'Vértice: x = −b/(2a) = 4/2 = 2 y f(2) = 4 − 8 + 3 = −1. El vértice es (2, −1), el punto más bajo.',
      ],
    },
    pitfalls: [
      'No confundas función exponencial 2ˣ (la variable está en el exponente) con potencia x² (la variable es la base).',
      'En una cuadrática, a no puede ser 0: si a = 0 la expresión se vuelve lineal.',
      'La pendiente m es (cambio en y) ÷ (cambio en x), no al revés.',
    ],
    graphLink:
      'La gráfica de una cuadrática es una parábola: simétrica respecto de la recta vertical que pasa por el vértice. Los ceros son los cortes con el eje x.',
    plot: {
      curves: [{ f: (x) => x * x - 4 * x + 3, tone: 'primary', label: 'f(x) = x² − 4x + 3' }],
      xRange: [-2, 6],
      yRange: [-3, 9],
      vlines: [2],
      points: [
        { x: 1, y: 0, label: '(1, 0)' },
        { x: 3, y: 0, label: '(3, 0)' },
        { x: 2, y: -1, label: 'vértice (2, −1)', tone: 'orange' },
      ],
    },
    plotTitle: 'Parábola f(x) = x² − 4x + 3 con ceros en 1 y 3 y vértice en (2, −1)',
    activity: {
      id: 'act-tipos-de-funciones',
      prompt: '¿Cuál de estas reglas corresponde a una función exponencial?',
      options: [{ text: 'y = x³' }, { text: 'y = 3ˣ' }, { text: 'y = 3x' }, { text: 'y = √x' }],
      correctIndex: 1,
      hint: 'En una exponencial, la variable x aparece en el exponente.',
      explanation: 'y = 3ˣ tiene la variable en el exponente y una base constante positiva distinta de 1. y = x³ es una potencia, y = 3x es lineal y y = √x es una raíz.',
      feedbackIncorrect: 'Busca dónde está la x: en una exponencial va arriba, como exponente, y la base es un número fijo.',
    },
  },
  {
    slug: 'transformaciones',
    order: 6,
    title: 'Transformaciones de gráficas',
    summary: 'Desplazar, estirar y reflejar una gráfica a partir de su regla.',
    minutes: 12,
    level: 'Intermedio',
    definition:
      'Si partimos de la gráfica de f, la función g(x) = a·f(x − h) + k tiene una gráfica obtenida así: se desplaza h unidades horizontalmente (a la derecha si h > 0), k unidades verticalmente (hacia arriba si k > 0), y se estira verticalmente por el factor |a| (con reflexión respecto del eje x si a < 0).',
    notation: ['g(x) = f(x − h) + k  (desplazamientos)', 'g(x) = a·f(x)  (estiramiento vertical; a < 0 refleja)', 'g(x) = f(−x)  (reflexión respecto del eje y)'],
    example: {
      title: 'De f(x) = x² a g(x) = −2(x + 1)² + 3',
      body: [
        'Escribimos x + 1 como x − (−1): el desplazamiento horizontal es h = −1, es decir, 1 unidad a la izquierda.',
        'El factor a = −2 estira la parábola al doble y la refleja: ahora abre hacia abajo.',
        'k = 3 la sube 3 unidades. El vértice pasa de (0, 0) a (−1, 3).',
      ],
    },
    pitfalls: [
      'El signo dentro del paréntesis "engaña": (x + 1) mueve la gráfica a la izquierda, no a la derecha.',
      'Los cambios dentro de la función afectan a x (horizontal); los de fuera afectan a y (vertical).',
      'Cuando se combinan varias transformaciones, el orden importa: estira/refleja primero y desplaza después.',
    ],
    graphLink:
      'La gráfica punteada es g(x) = −2(x + 1)² + 3. Compárala con y = x² (línea continua) y localiza el vértice (−1, 3).',
    plot: {
      curves: [
        { f: (x) => x * x, tone: 'gray', label: 'f(x) = x²' },
        { f: (x) => -2 * (x + 1) * (x + 1) + 3, tone: 'orange', dashed: true, label: 'g(x) = −2(x + 1)² + 3' },
      ],
      xRange: [-5, 5],
      yRange: [-6, 8],
      points: [
        { x: 0, y: 0, tone: 'gray' },
        { x: -1, y: 3, tone: 'orange', label: 'vértice (−1, 3)' },
      ],
    },
    plotTitle: 'Parábola y = x² y su transformada g(x) = −2(x + 1)² + 3',
    activity: {
      id: 'act-transformaciones',
      prompt: '¿Qué le hace a la gráfica de f la regla g(x) = f(x − 3) + 2?',
      options: [
        { text: '3 unidades a la derecha y 2 hacia arriba' },
        { text: '3 unidades a la izquierda y 2 hacia arriba' },
        { text: '3 unidades a la derecha y 2 hacia abajo' },
        { text: '3 unidades a la izquierda y 2 hacia abajo' },
      ],
      correctIndex: 0,
      hint: 'Compara con f(x − h) + k. El signo dentro del paréntesis es el contrario al sentido del movimiento horizontal.',
      explanation: 'En f(x − 3) se tiene h = 3 (derecha) y el + 2 de fuera es k = 2 (arriba).',
      feedbackIncorrect: 'Recuerda: lo que está dentro (x − 3) mueve en horizontal y con signo contrario; lo de fuera (+ 2) mueve en vertical con el signo natural.',
    },
  },
  {
    slug: 'operaciones-y-composicion',
    order: 7,
    title: 'Operaciones y composición',
    summary: 'Sumar, multiplicar y encadenar funciones.',
    minutes: 11,
    level: 'Intermedio',
    definition:
      'Con dos funciones f y g se definen (f + g)(x) = f(x) + g(x), (f·g)(x) = f(x)·g(x) y (f/g)(x) = f(x)/g(x) cuando g(x) ≠ 0. La composición (g∘f)(x) = g(f(x)) significa "primero f, luego g"; su dominio contiene los x del dominio de f tales que f(x) está en el dominio de g.',
    notation: ['(f + g)(x) = f(x) + g(x)', '(f/g)(x) = f(x) / g(x),  g(x) ≠ 0', '(g∘f)(x) = g(f(x))'],
    example: {
      title: 'Composición con f(x) = x + 2 y g(x) = x²',
      body: [
        '(g∘f)(x) = g(f(x)) = g(x + 2) = (x + 2)².',
        '(f∘g)(x) = f(g(x)) = f(x²) = x² + 2.',
        'Son funciones distintas: la composición, en general, no es conmutativa. Por ejemplo, en x = 1 dan 9 y 3.',
        'Con dominio: si f(x) = x − 1 y g(x) = √x, entonces (g∘f)(x) = √(x − 1), con dominio [1, ∞).',
      ],
    },
    pitfalls: [
      'Composición no es multiplicación: (g∘f)(x) ≠ g(x)·f(x).',
      'Se lee de derecha a izquierda: en g∘f se aplica f primero.',
      'El dominio de la composición puede ser menor que el de f: hay que revisar que f(x) esté en el dominio de g.',
    ],
    graphLink:
      'Las dos composiciones producen parábolas distintas: (x + 2)² es x² desplazada 2 a la izquierda, mientras que x² + 2 es x² subida 2 unidades.',
    plot: {
      curves: [
        { f: (x) => (x + 2) * (x + 2), tone: 'primary', label: '(g∘f)(x) = (x + 2)²' },
        { f: (x) => x * x + 2, tone: 'orange', dashed: true, label: '(f∘g)(x) = x² + 2' },
      ],
      xRange: [-6, 4],
      yRange: [-1, 12],
    },
    plotTitle: 'Las composiciones (x + 2)² y x² + 2 dan gráficas distintas',
    activity: {
      id: 'act-operaciones-y-composicion',
      prompt: 'Si f(x) = 2x y g(x) = x + 3, ¿cuánto vale (g∘f)(1)?',
      options: [{ text: '5' }, { text: '8' }, { text: '6' }, { text: '4' }],
      correctIndex: 0,
      hint: 'Primero calcula f(1) y después aplica g a ese resultado.',
      explanation: 'f(1) = 2 y g(2) = 2 + 3 = 5. Ojo: (f∘g)(1) sería f(4) = 8, que es otra cosa.',
      feedbackIncorrect: '(g∘f)(1) = g(f(1)). Calcula f(1) primero y luego usa ese número como entrada de g.',
    },
  },
  {
    slug: 'funcion-inversa',
    order: 8,
    title: 'Función inversa',
    summary: 'Deshacer una función: cuándo existe y cómo se calcula.',
    minutes: 13,
    level: 'Intermedio',
    definition:
      'Si f: A → B es biyectiva, su función inversa f⁻¹: B → A cumple f⁻¹(f(x)) = x para todo x de A y f(f⁻¹(y)) = y para todo y de B. Si f solo es inyectiva, tiene inversa definida sobre su imagen f(A), que es el rango de f.',
    notation: ['f⁻¹(f(x)) = x', 'f(f⁻¹(y)) = y', 'f⁻¹ NO es 1/f'],
    example: {
      title: 'Inversa de f(x) = 2x + 3',
      body: [
        'Escribimos y = 2x + 3.',
        'Intercambiamos los papeles de x e y: x = 2y + 3.',
        'Despejamos y: 2y = x − 3, luego y = (x − 3)/2. Así, f⁻¹(x) = (x − 3)/2.',
        'Comprobación: f⁻¹(f(x)) = (2x + 3 − 3)/2 = x.',
      ],
    },
    pitfalls: [
      'f⁻¹(x) no es 1/f(x). El "−1" indica función inversa, no exponente.',
      'No toda función tiene inversa: f(x) = x² en ℝ no es inyectiva (f(−2) = f(2)). Se arregla restringiendo el dominio, por ejemplo a [0, ∞), donde la inversa es √x.',
      'Para que la inversa esté definida en todo un codominio B, f debe ser además sobreyectiva respecto de B.',
    ],
    graphLink:
      'La gráfica de f⁻¹ es el reflejo de la gráfica de f respecto de la recta y = x. Cada punto (a, b) de f corresponde al punto (b, a) de f⁻¹.',
    plot: {
      curves: [
        { f: (x) => 2 * x + 3, tone: 'primary', label: 'f(x) = 2x + 3' },
        { f: (x) => (x - 3) / 2, tone: 'orange', label: 'f⁻¹(x) = (x − 3)/2' },
        { f: (x) => x, tone: 'gray', dashed: true, label: 'y = x (eje de reflexión)' },
      ],
      xRange: [-8, 8],
      yRange: [-8, 8],
      points: [
        { x: 0, y: 3, label: '(0, 3)' },
        { x: 3, y: 0, tone: 'orange', label: '(3, 0)' },
      ],
    },
    plotTitle: 'Gráficas de f(x) = 2x + 3 y de su inversa, simétricas respecto de y = x',
    activity: {
      id: 'act-funcion-inversa',
      prompt: '¿Cuál es la inversa de f(x) = 3x − 6?',
      options: [
        { text: 'f⁻¹(x) = (x + 6)/3' },
        { text: 'f⁻¹(x) = (x − 6)/3' },
        { text: 'f⁻¹(x) = 3x + 6' },
        { text: 'f⁻¹(x) = 1/(3x − 6)' },
      ],
      correctIndex: 0,
      hint: 'Escribe y = 3x − 6, intercambia x e y (x = 3y − 6) y despeja y.',
      explanation: 'De x = 3y − 6 se obtiene 3y = x + 6, es decir, y = (x + 6)/3. La última opción es 1/f, que no es la inversa.',
      feedbackIncorrect: 'Al despejar, el −6 pasa al otro lado sumando. Comprueba tu candidata calculando f(f⁻¹(x)): debe darte x.',
    },
  },
];

export function getLesson(slug: string | undefined): Lesson | undefined {
  return lessons.find((l) => l.slug === slug);
}
