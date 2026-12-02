export const CATEGORIES = [
  'Desayuno',
  'Comida',
  'Cena',
  'Postre',
  'Bebida',
];

export const BEAR_CHEF_IMAGE = require('../../assets/bear-chef.jpg');

export const SAMPLE_RECIPES = [
  {
    id: '1',
    title: 'Sushi',
    duration: 90,
    categories: ['Comida'],
    image: require('../../assets/recipes/sushi.jpg'),
    ingredients: [
      '2 tazas de arroz para sushi',
      '4 hojas de alga nori',
      '200 g de salmón fresco',
      '1 aguacate en tiras',
      '1/2 pepino en tiras',
      '3 cucharadas de vinagre de arroz',
    ],
    steps: [
      'Paso 1: Lavar el arroz varias veces hasta que el agua salga clara y cocerlo a fuego lento.',
      'Paso 2: Mezclar el arroz tibio con el vinagre de arroz, azúcar y sal.',
      'Paso 3: Colocar el alga nori sobre el tapete de bambú, extender el arroz y agregar el salmón, aguacate y pepino.',
      'Paso 4: Enrollar firmemente y cortar en piezas iguales para servir con salsa de soya.',
    ],
  },
  {
    id: '2',
    title: 'Chocoflan',
    duration: 80,
    categories: ['Comida', 'Postre'],
    image: require('../../assets/recipes/chocoflan.jpg'),
    ingredients: [
      '5 Huevos',
      'una taza de leche',
      'una lata de lechera',
      'una cucharada de vainilla',
      '1 caja de harina para pastel de chocolate',
      '1/2 taza de cajeta o caramelo líquido',
    ],
    steps: [
      'Paso 1: mezclar la leche con 5 huevos, la lata de lechera y la cucharada de vainilla en la licuadora a potencia baja hasta que se combinen por completo.',
      'Paso 2: Preparar la mezcla del pastel de chocolate siguiendo las instrucciones del empaque.',
      'Paso 3: Cubrir el fondo de un molde con cajeta, verter primero la mezcla de chocolate y encima con cuidado la mezcla del flan.',
      'Paso 4: Hornear a baño María a 180 °C durante 60 minutos, dejar enfriar y desmoldar.',
    ],
  },
  {
    id: '3',
    title: 'Huevo Revuelto',
    duration: 15,
    categories: ['Desayuno'],
    image: require('../../assets/recipes/huevo-revuelto.jpg'),
    ingredients: [
      '3 huevos frescos',
      '1 cucharada de mantequilla',
      '2 cucharadas de leche',
      'Sal y pimienta al gusto',
      'Perejil fresco picado',
    ],
    steps: [
      'Paso 1: Batir los huevos junto con la leche, sal y pimienta hasta integrar.',
      'Paso 2: Derretir la mantequilla en un sartén antiadherente a fuego medio-bajo.',
      'Paso 3: Verter los huevos y mover suavemente con espátula hasta obtener una textura cremosa.',
      'Paso 4: Servir acompañado de pan tostado y decorar con perejil fresco.',
    ],
  },
  {
    id: '4',
    title: 'Quesadilla Frita',
    duration: 30,
    categories: ['Cena'],
    image: require('../../assets/recipes/quesadilla-frita.jpg'),
    ingredients: [
      '500 g de masa de maíz nixtamalizada',
      '250 g de queso Oaxaca deshebrado',
      'Lechuga picada al gusto',
      'Crema ácida y queso fresco rallado',
      'Aceite vegetal para freír',
    ],
    steps: [
      'Paso 1: Formar bolitas de masa y aplanarlas en una prensa para tortilla.',
      'Paso 2: Colocar el relleno de queso Oaxaca en el centro, doblar y sellar bien las orillas.',
      'Paso 3: Freír en aceite caliente hasta que estén doradas y crujientes.',
      'Paso 4: Escurrir el exceso de aceite y servir con lechuga, crema, queso y salsa.',
    ],
  },
];

export const SEARCH_PLACEHOLDER_RECIPES = [
  SAMPLE_RECIPES[1],
  {
    id: '5',
    title: 'Flan Napolitano',
    duration: 60,
    categories: ['Comida', 'Postre'],
    image: null,
    ingredients: ['4 huevos', '1 lata de leche condensada', '1 lata de leche evaporada'],
    steps: ['Paso 1: Licuar todos los ingredientes y hornear a baño María por 50 minutos.'],
  },
  {
    id: '6',
    title: 'Pay de Limón',
    duration: 35,
    categories: ['Comida', 'Postre'],
    image: null,
    ingredients: ['2 paquetes de galletas María', '1 lata de lechera', 'Jugo de 6 limones'],
    steps: ['Paso 1: Mezclar el jugo de limón con las leches y alternar capas con galletas.'],
  },
  {
    id: '7',
    title: 'Arroz con Leche',
    duration: 45,
    categories: ['Comida', 'Postre'],
    image: null,
    ingredients: ['1 taza de arroz', '1 litro de leche', '1 rama de canela'],
    steps: ['Paso 1: Cocer el arroz con canela y agregar las leches hasta espesar.'],
  },
  {
    id: '8',
    title: 'Carlota de Mango',
    duration: 25,
    categories: ['Comida', 'Postre'],
    image: null,
    ingredients: ['2 mangos maduros', '1 lata de leche evaporada', 'Galletas de vainilla'],
    steps: ['Paso 1: Licuar la pulpa de mango con la leche y refrigerar en capas.'],
  },
];

export const PROJECT_INFO = {
  appName: 'Mi Recetario',
  subject: 'Desarrollo de Aplicaciones Web en la Nube y Móviles',
  professor: 'Por asignar (editar en src/data/recipes.js)',
  calendar: '2026-B',
  members: [
    'Integrante 1 — Líder técnico / Repositorio',
    'Integrante 2 — Frontend / Pantallas',
    'Integrante 3 — Funcionalidad / Lógica',
    'Integrante 4 — UI, README y Evidencias',
  ],
};
