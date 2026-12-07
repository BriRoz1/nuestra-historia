// =====================================================================
//  NUESTRA HISTORIA — contenido de la página
//  Los números son las fotos de la carpeta img/ (p000.jpg ... p129.jpg)
//  Puedes editar cualquier texto entre comillas.
// =====================================================================

const INICIO = "2023-12-07T00:00:00-05:00"; // el día que empezó todo

const CAPITULOS = [
  {
    fecha: "2022 — 2024",
    lugar: "Bogotá",
    titulo: "Donde todo empezó",
    texto: "Nos conocimos a finales de 2022 y, dos meses después, ya estábamos juntos prendiendo velitas el 7 de diciembre. Antes de ser «nosotros» ya éramos tú y yo: las primeras salidas, las primeras fotos y esa sonrisa tuya que me enamoro desde el principio. Exactamente un año después de esa noche, el 7 de diciembre de 2023, le pusimos nombre a lo que ya sentíamos.",
    fotos: [131, 14, 15, 16, 17, 18, 130]
  },
  {
    fecha: "Septiembre — Octubre 2024",
    lugar: "Bogotá",
    titulo: "Lo cotidiano también es nuestro",
    texto: "Almuerzos, algun que otro paseo de domingo y tu mano en la mía. Descubrí que los días normales contigo nunca son normales, que cada día hace special nuestra historia.",
    fotos: [19, 20, 21, 22, 136]
  },
  {
    fecha: "6 — 8 de diciembre de 2024",
    lugar: "Bogotá",
    titulo: "Nuestro primer aniversario",
    texto: "Un año. Lo celebramos con entradas (no quisimos plato fuerte :v), cocteles, y tu, en el restaurante de la puerta rosa. Fue el primero de muchos mas...",
    fotos: [23, 24, 25, 26, 27]
  },
  {
    fecha: "15 — 16 de diciembre de 2024",
    lugar: "Girardot",
    titulo: "Sol, piscina y Navidad",
    texto: "Nos escapamos del frío, aunque siempre calientes jaja :3, piscina, calor, besos al sol y las luces de diciembre de noche, viajes que aunque son simples, a tu lado los hace especiales.",
    fotos: [28, 29, 30, 31, 32, 5]
  },
  {
    fecha: "18 — 20 de enero de 2025",
    lugar: "Medellín y Guatapé",
    titulo: "La ciudad de la eterna primavera",
    texto: "Empezamos el año viajando. Medellín de noche y la Piedra del Peñol, aunque subimos enojados, en cada escalon te iba cuidando desde atras, porque mi enojo jamas causara que te abandone, y claro que si. Valió cada escalón.",
    fotos: [33, 34, 35, 132, 36, 37, 38, 39, 40]
  },
  {
    fecha: "Abril — Junio 2025",
    lugar: "Bogotá",
    titulo: "Planes de fin de semana",
    texto: "Salitre magico, restaurantes nuevos y cualquier excusa para estar juntos.",
    fotos: [41, 42, 49]
  },
  {
    fecha: "17 — 19 de mayo de 2025",
    lugar: "Cartagena",
    titulo: "Atardeceres en el Caribe",
    texto: "El mar, la brisa, el atardecer sobre la muralla y tu mano otra vez en la mía. me enseñaste el mar por primera vez, y descubri, que ningun atardecer se compara a la belleza de tus ojos. Cartagena se volvió nuestra.",
    fotos: [43, 44, 45, 46, 47, 48, 11]
  },
  {
    fecha: "Junio — Agosto 2025",
    lugar: "Boyacá y Hacienda Nápoles",
    titulo: "Escapadas por Colombia",
    texto: "Del Puente de Boyacá a los dinosaurios de Hacienda Nápoles: cualquier carretera es buena si vamos juntos, sin importar obstaculos, miedos, cada momento a tu lado, me da vida.",
    fotos: [50, 51, 52]
  },
  {
    fecha: "25 de octubre — 12 de noviembre de 2025",
    lugar: "Alemania · Italia · Francia · Países Bajos",
    titulo: "Nuestra gran aventura",
    texto: "El viaje con el que tantas veces soñamos. Dieciocho días, cuatro países, mil fotos, peleas, pero siempre cuidandonos el uno al otro.",
    grande: true,
    fotos: [133],
    paradas: [
      { lugar: "Alemania", titulo: "Otoño de verdad", texto: "Hojas naranjas, bosque y mucho frío. Nuestro primer otoño juntos. aunque odies las fotos, para mi, son especiales.", fotos: [53, 54, 55, 56, 57] },
      { lugar: "Roma", titulo: "Roma, la ciudad eterna", texto: "San Pedro bajo la luna, el Castel Sant'Angelo de noche, el Coliseo, el Foro y la Fontana di Trevi. Caminamos por siglos de historia escribiendo la nuestra, cansados y destrozados, pero tomados de la mano en cada paso.", fotos: [58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80] },
      { lugar: "Venecia", titulo: "Entre canales", texto: "Puentes, góndolas y calles de agua, nos llovio, hizo mal dia, pero eso jamas nos quitara lo que vivimos.", fotos: [81, 82, 83, 84, 85, 86, 87] },
      { lugar: "Pisa", titulo: "Sosteniendo la torre", texto: "Hicimos la foto obligatoria… y también unas cuantas de beshitos.", fotos: [88, 89, 91, 0, 90] },
      { lugar: "Florencia y Milán", titulo: "Florencia de noche, recorriendo sus calles, comiendo helado, Milán de mañana, destruidos pero felices", texto: "El Duomo iluminado, el Arno en silencio y el Castello Sforzesco.", fotos: [92, 93, 94] },
      { lugar: "París", titulo: "París era nuestra", texto: "Notre-Dame, el Arco del Triunfo al atardecer, un brindis con la Torre Eiffel encendida y un beso que no voy a olvidar nunca, una pelea absurda, pero tu sonrisa, y ver tu carita de felicidad, me hizo darme cuenta de lo afortunado que soy", fotos: [95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 114, 115, 116] },
      { lugar: "Disneyland París", titulo: "Un día de cuento", texto: "Orejitas de Minnie, gafas 3D y el castillo de la Bella Durmiente, y un espectaculo de noche que recordaremos por siempre.", fotos: [108, 109, 110, 111, 112, 113] },
      { lugar: "Ámsterdam", titulo: "Casitas que bailan", texto: "Canales, bicicletas y las casas torcidas más bonitas del mundo, aunque, no mas bonita que tu carita mi vida :3.", fotos: [118, 119, 120, 121, 122] },
      { lugar: "Frankfurt y Wiesbaden", titulo: "El cierre del viaje", texto: "Las últimas plazas, las últimas iglesias y las últimas fotos de un viaje que nos va a acompañar toda la vida, antes de tener que volver a Colombia sin Ti...", fotos: [123, 124, 125] }
    ]
  },
  {
    fecha: "Noviembre — Diciembre 2025",
    lugar: "A la distancia",
    titulo: "Aunque fuera por una pantalla",
    texto: "Hubo días de videollamadas y de extrañarnos. Pero hasta a la distancia encontrábamos la forma de estar juntos.",
    fotos: [126, 127]
  },
  {
    fecha: "Mayo 2026",
    lugar: "Panamá",
    titulo: "Volver a volar juntos",
    texto: "Otra vez en un avión, otra vez lado a lado, rumbo a una nueva aventura: mar, arena y atardeceres en Panamá, aunque cometi mis errores, jamas dejare de darte gracias por todo lo que me das, y por todo lo que me enseñas.",
    fotos: [128, 129, 134, 135]
  }
];

// Fotos sin fecha
const MAS_MOMENTOS = [1, 10, 12, 2, 3, 6, 13, 4];
const COSITAS = [8, 7, 9, 117];
const DE_LA_MANO = [21, 45, 57, 97, 100, 102, 122];

// Pie de foto especial (si no hay, se muestra la fecha)
const PIES = {
  1: "¡Graduados!", 4: "Siluetas al atardecer", 5: "Días de piscina",
  11: "Recuerdos de Cartagena", 0: "Pisa en collage", 90: "Pisa ❤",
  21: "Tu mano y la mía", 26: "Feliz aniversario #1", 27: "La Puerta Rosa",
  31: "Luces de diciembre", 33: "Medellín", 35: "La ciudad iluminada",
  36: "Navegando en Guatapé", 37: "Guatapé desde arriba", 38: "Subiendo la Piedra del Peñol", 39: "La Piedra del Peñol",
  45: "Atardecer en Cartagena", 47: "Sol de Cartagena", 48: "Atrapando el sol",
  50: "Puente de Boyacá", 51: "Hacienda Nápoles",
  55: "Otoño en Alemania", 57: "De la mano entre las hojas",
  61: "San Pedro bajo la luna", 64: "Plaza de San Pedro", 65: "Plaza de San Pedro",
  66: "Castel Sant'Angelo", 67: "Castel Sant'Angelo (versión seria)",
  70: "Dentro del Coliseo", 73: "Arco de Constantino", 74: "Foro Romano", 77: "El Coliseo", 80: "Fontana di Trevi",
  84: "Góndolas en Venecia", 86: "Un jardín escondido",
  89: "Sosteniendo la torre (y mi mano)", 91: "Un beso en Pisa",
  92: "Duomo de Florencia", 93: "El Arno de noche", 94: "Castello Sforzesco, Milán",
  95: "Notre-Dame", 97: "Bajo la Torre Eiffel", 98: "Arco del Triunfo", 100: "Arco del Triunfo al atardecer",
  102: "La Torre Eiffel encendida", 103: "Beso con vista", 106: "Un brindis con la Torre", 107: "Nuestro beso en París",
  108: "Disneyland París", 113: "El castillo", 115: "Candados sobre el Sena", 116: "El Sena",
  118: "Ámsterdam", 122: "De la mano en Ámsterdam",
  123: "Römerberg, Frankfurt", 124: "Wiesbaden",
  126: "Videollamadas", 130: "Con los amigos", 131: "Noche de velitas, 2022",
  132: "Mirador de Medellín", 133: "Salidas internacionales: ¡nos vamos!",
  134: "Playas de Panamá", 135: "Recuerdos de Panamá", 128: "Rumbo a Panamá", 129: "Panamá"
};

// Lugares del mapa
const LUGARES = [
  { n: "Bogotá", c: [4.65, -74.10], f: 20 },
  { n: "Girardot", c: [4.30, -74.80], f: 29 },
  { n: "Medellín", c: [6.24, -75.58], f: 33 },
  { n: "Guatapé", c: [6.23, -75.16], f: 37 },
  { n: "Cartagena", c: [10.40, -75.55], f: 47 },
  { n: "Puente de Boyacá", c: [5.45, -73.43], f: 50 },
  { n: "Hacienda Nápoles", c: [5.92, -74.72], f: 51 },
  { n: "Panamá", c: [8.35, -80.15], f: 129 },
  { n: "Frankfurt", c: [50.11, 8.68], f: 123 },
  { n: "Wiesbaden", c: [50.08, 8.23], f: 124 },
  { n: "Roma", c: [41.89, 12.49], f: 77 },
  { n: "Venecia", c: [45.44, 12.33], f: 84 },
  { n: "Pisa", c: [43.72, 10.40], f: 89 },
  { n: "Florencia", c: [43.77, 11.26], f: 92 },
  { n: "Milán", c: [45.47, 9.18], f: 94 },
  { n: "París", c: [48.86, 2.29], f: 107 },
  { n: "Disneyland París", c: [48.87, 2.78], f: 113 },
  { n: "Ámsterdam", c: [52.37, 4.89], f: 121 }
];

// =====================================================================
//  CARTA — escribe aquí tu carta (deja una línea en blanco entre párrafos).
//  Mientras esté vacía, la sección de la carta no aparece.
// =====================================================================
const CARTA = `
¿Qué te digo? Tres años… aunque, si soy sincero, cuatro sería lo correcto. Es algo extraño, algo único y, sobre todo, algo que jamás llegué a imaginar. Después de mis relaciones fallidas, nunca esperé encontrar a alguien como tú: con tu carisma, tu amor, tu alegría, tu luz, tu sinceridad y tu dedicación.

En estos años he aprendido y vivido tantas cosas que aquel Andrés de ocho años jamás imaginó experimentar, y todo es gracias a ti. Has estado en tantos momentos de mi vida que todo parece encajar, como si hubieras sido hecha a mi medida. Más allá de todo, fuiste el ángel que llegó a rescatar a este hombre.

Cada día me demuestras lo equivocado que estaba sobre lo que significa amar a alguien. Eso que yo creía que era amar, o ser amado, nunca fue real… hasta que llegaste tú y me enseñaste lo que de verdad es ser amado por una persona. No tengo forma de agradecerte ni de expresarte lo agradecido que estoy contigo: me enseñaste a creer, a vivir y a amar, y cada día me enseñas algo nuevo que me hace mejor.

Sé que en nuestros inicios fui realmente jodido, hiriente, pero cada día intentaba ser mejor para ti, cambiar todo eso que te lastimaba, para amarte como realmente lo mereces. Sé que he cometido errores, cosas que jamás debí haber hecho, y no sabes el peso que cargo por ellas. Pero también me han enseñado. Créeme que día a día pienso en qué hago mal, en cómo corregirlo y en cómo mostrarte la persona que soy y que quiero ser; en cómo darte la mejor versión de mí, así como tú me das la mejor versión de ti.

Amor, ya son cuatro años desde que te conocí. Cuatro años de experiencias, peleas, discusiones, ratos amargos y ratos alegres, pero, sobre todo, de momentos de felicidad: nuestros viajes, nuestros problemas, todo eso nos hace ser quienes somos. Para mí, una discusión es un momento de desahogo que compartimos y superamos juntos, y eso es lo que hace especial lo nuestro.

Espero pronto poder vivir a tu lado en una casita y formar el hogar que tanto hemos soñado: bailar contigo, cenar a tu lado y despertar cada día junto a ti. Porque hoy extraño esa sensación de abrir los ojos y verte a mi lado.

Sabes bien todo lo que hemos vivido y cómo eso nos ha hecho más fuertes cada día. Es increíble a dónde ha llegado nuestra relación: una relación sana, fuerte, dedicada y, lo más importante, llena de amor.

Gracias, amor, por todo lo que haces por mí: por cada detalle, por cada regalo que siento que es demasiado (obvio, nunca me habían dado algo así), por cada pelea, cada beso, cada viaje y cada instante en el que solo somos tú y yo. Gracias por mostrarme tu corazón, tu vida, tu pasado, tu presente y tus sueños; sueños que comparto y que, cada vez que cumples uno, se vuelven nuestros pequeños logros, de esos de los que deberíamos estar orgullosos. No sabes lo feliz que me hace tenerte a mi lado.

Hoy también quiero pedirte perdón. Perdón por cada lágrima derramada, por cada momento en que dudaste de mi amor, por cada noche de duda y por cada mal trago. Perdóname por todo lo que te hice vivir. Créeme que día a día, noche a noche, intento dar lo mejor de mí y superar mis problemas y mi tristeza, porque tú eres la única que pudo rescatarme de ese vacío en el que me encontraba.

Fuiste tú quien me enseñó a superarme y a creer en mí. Eres la mujer que ha dedicado cuatro años a amarme y a enseñarme a dar los pasos que jamás me atreví a dar solo. Me enseñaste a soñar, a volar y a vencer mis miedos; me enseñaste que, por fin, esa espera de años se había acabado.

Infinitas gracias por amarme siempre, por dedicarme tu tiempo, por mantenerme vivo y por darme esperanzas y sueños. Y, lo más importante, por darme el motivo más grande para seguir luchando en esta vida: tú.

Te amo con toda mi alma y todo mi corazón, mi pedacito de galaxia eterna.
`;
