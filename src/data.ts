import type { PasoCamino, Reto, TestimonioSobre, Valor, PostBlog, Faq, SeoMeta, VideoDia, CategoriaTienda, RedSocial, ReelInstagram } from './types';

export const FRASE_FIRMA = 'Anímate, atrévate, acompáñame y comparte';

export const CAMINO: PasoCamino[] = [
  {
    id: 'animate',
    numero: '01',
    verbo: 'Anímate',
    titulo: 'El primer paso es solo decidirlo',
    descripcion: 'Sé que empezar da pereza, y a veces hasta un poco de miedo. Yo también lo sentí. Pero te prometo que no hace falta ser atleta ni tener 20 años: hace falta un ratito al día y ganas de sentirte mejor.',
  },
  {
    id: 'atrevete',
    numero: '02',
    verbo: 'Atrévete',
    titulo: 'Muévete aunque sea despacito',
    descripcion: 'No importa si hoy solo puedes hacer la mitad del ejercicio o si tus piernas tiemblan un poco. Atreverte es venir aunque no estés segura. Yo te guío paso a paso, sin prisa y sin juzgarte.',
  },
  {
    id: 'acompaname',
    numero: '03',
    verbo: 'Acompáñame',
    titulo: 'No lo vas a hacer sola',
    descripcion: 'Aquí no eres un número más. Estoy contigo en cada rutina, en cada reto, en cada mensaje. Y también te vas a encontrar con otras mujeres que están en el mismo camino que tú.',
  },
  {
    id: 'comparte',
    numero: '04',
    verbo: 'Comparte',
    titulo: 'Tu progreso anima a otra',
    descripcion: 'Cuando cuentas cómo te sientes después de una semana moviéndote, le das valor a alguien que todavía no se atreve. Esta comunidad crece porque unas a otras nos empujamos hacia adelante.',
  },
];

export const VALORES: Valor[] = [
  {
    id: 'v1',
    icono: 'heart',
    titulo: 'Ejercicio de verdad, hecho para ti',
    descripcion: 'Nada de rutinas copiadas de chicos de 25 años. Cada movimiento está pensado para proteger tus rodillas, tu espalda y tu equilibrio.',
  },
  {
    id: 'v2',
    icono: 'users',
    titulo: 'Una comunidad que no juzga',
    descripcion: 'Aquí nadie te va a mirar mal por ir "más lenta". Todas empezamos en algún punto, y todas nos apoyamos.',
  },
  {
    id: 'v3',
    icono: 'sparkles',
    titulo: 'Resultados que se sienten, no solo se ven',
    descripcion: 'Más energía para jugar con tus nietos, subir escaleras sin quedarte sin aire, y dormir mejor por la noche.',
  },
  {
    id: 'v4',
    icono: 'shield',
    titulo: 'Seguridad primero, siempre',
    descripcion: 'Sin saltos raros ni impacto que dañe tus articulaciones. Cada reto tiene modificaciones para que lo hagas a tu manera.',
  },
];

export const VIDEOS_RETO_VUELVO_A_MOVERME: VideoDia[] = [
  { dia: 1, titulo: 'Camina en casa, no hay excusas', youtubeId: 'mPYcX6I65Jc' },
  { dia: 2, titulo: 'Equilibrio y evita caídas', youtubeId: 'SPMMnvdbnCM' },
  { dia: 3, titulo: 'Hombros, brazos y espalda', youtubeId: 'j5K9KKFcAtE' },
  { dia: 4, titulo: 'Fortalece tus rodillas en silla', youtubeId: 'Qj_5I1VilR4' },
  { dia: 5, titulo: 'Abdominales en silla', youtubeId: '_i4ni1dCl34' },
  { dia: 6, titulo: 'Ejercicio de rodillas en silla', youtubeId: 'dGrerdSBvfs' },
  { dia: 7, titulo: 'Brazos sin pesas en silla', youtubeId: 'u99KSvg-IQ4' },
  { dia: 8, titulo: 'Piernas con ligas', youtubeId: 'g7JKPdbY6tY' },
  { dia: 9, titulo: 'Brazos con ligas', youtubeId: '84f7HDnG1a8' },
  { dia: 10, titulo: 'Caderas y artrosis', youtubeId: 'u6kBXpifdhg' },
  { dia: 11, titulo: 'Pies, tobillos y pantorrillas', youtubeId: 'NTXhUWqCbRA' },
  { dia: 12, titulo: 'Cardio de bajo impacto, activa todo tu cuerpo', youtubeId: 'wLuPz-jGi9E' },
  { dia: 13, titulo: 'Sentadillas para piernas y glúteos', youtubeId: 'PjEAY7Ob8Ho' },
  { dia: 14, titulo: 'Baja el cortisol y reduce el estrés', youtubeId: 'lK2IavJXyKQ' },
  { dia: 15, titulo: 'Potencia tus músculos con pesa rusa', youtubeId: 'hUIElpm9hv4' },
  { dia: 16, titulo: 'Gana músculo en piernas', youtubeId: 'YxdlTs9GCwc' },
  { dia: 17, titulo: 'Bíceps y tríceps con pesas', youtubeId: '9Z9KbiwFNY4' },
  { dia: 18, titulo: 'Gana músculo en piernas (parte 2)', youtubeId: '6gHY_-Re9eg' },
  { dia: 19, titulo: 'Fortalece brazos y espalda', youtubeId: 'nOexcdOyowc' },
  { dia: 20, titulo: 'Abdomen bajo', youtubeId: 'arjK4pQvRxU' },
  { dia: 21, titulo: 'Brazos y abdomen en pared', youtubeId: 'Z4w8Xm0mz-E' },
];

export const RETOS: Reto[] = [
  {
    id: 'r1',
    slug: 'vuelvo-a-moverme',
    nombre: 'Reto Vuelvo a Moverme',
    duracionDias: 21,
    precio: 9.99,
    precioAntes: 14.99,
    nivel: 'principiante',
    problema: 'Piernas débiles, falta de equilibrio y miedo a caerte',
    beneficios: [
      'Rutinas de 15-20 minutos, sin salir de casa',
      'Ejercicios para fortalecer piernas y mejorar el equilibrio',
      'Acompañamiento diario conmigo, paso a paso',
    ],
    destacado: true,
    paypalLink: 'https://www.paypal.com/ncp/payment/MBX9FUEFA2JSC',
    diasIncluidos: VIDEOS_RETO_VUELVO_A_MOVERME,
  },
];

export const TESTIMONIOS: TestimonioSobre[] = [
  {
    id: 't1',
    nombre: 'Carmen',
    edad: 67,
    ciudad: 'Valencia, España',
    cita: 'Llevaba años sin agacharme sin dolor. Con las rutinas de Nani volví a jugar en el suelo con mi nieta.',
    logro: 'Recuperó movilidad en rodillas',
  },
  {
    id: 't2',
    nombre: 'Rosa',
    edad: 63,
    ciudad: 'Buenos Aires, Argentina',
    cita: 'Empecé con miedo a caerme al caminar. Hoy subo las escaleras de mi edificio sin agarrarme del pasamanos.',
    logro: 'Mejoró su equilibrio',
  },
  {
    id: 't3',
    nombre: 'Marisol',
    edad: 71,
    ciudad: 'Madrid, España',
    cita: 'Me sentía sola desde que enviudé. En el grupo del reto encontré amigas de verdad.',
    logro: 'Encontró comunidad',
  },
];

export const FAQS: Faq[] = [
  {
    id: 'f1',
    pregunta: '¿Necesito experiencia previa haciendo ejercicio?',
    respuesta: 'No, para nada. La mayoría de las mujeres que empiezan conmigo nunca habían hecho ejercicio de forma constante. Cada rutina tiene una versión más suave para que la adaptes a ti.',
  },
  {
    id: 'f2',
    pregunta: '¿Necesito comprar algo para empezar?',
    respuesta: 'No necesitas equipo especial. Con una silla y un poco de espacio en tu casa es suficiente para la mayoría de las rutinas.',
  },
  {
    id: 'f3',
    pregunta: '¿Qué pasa si tengo alguna lesión o condición de salud?',
    respuesta: 'Siempre te recomiendo consultarlo antes con tu médico. Además, en cada rutina te muestro modificaciones para que cuides tu cuerpo.',
  },
];

export const BLOG_POSTS: PostBlog[] = [
  {
    "id": "b8",
    "slug": "progreso-mas-alla-de-la-bascula-despues-de-los-60",
    "titulo": "Tu progreso no se mide solo en la báscula: pequeños logros después de los 60",
    "resumen": "Disfrutar de un paseo, moverte con más confianza o encontrar tu ritmo también cuenta. Aprende a reconocer los avances de tu día a día.",
    "categoria": "Bienestar y motivación",
    "fecha": "2026-09-27",
    "minutosLectura": 3,
    "imagen": "/og-cover.jpg",
    "contenido": [
      "¿Alguna vez has terminado una semana en la que te has movido, te has dedicado tiempo y has disfrutado de tus rutinas, pero al mirar la báscula has sentido que no habías avanzado? Ese número puede ocupar tanto espacio en nuestra cabeza que nos hace pasar por alto otras cosas que también importan.",
      "Quiero proponerte una mirada más amable: prestar atención a cómo vives tu día. No todo avance se ve en el espejo; algunos se sienten en tu día a día. Disfrutar de un paseo, animarte a participar en una actividad o encontrar una forma de moverte que te guste también merece reconocimiento.",
      "El movimiento tiene beneficios que van más allá del peso. La Organización Mundial de la Salud recoge beneficios de la actividad física para el bienestar, el sueño y la salud física y mental de las personas mayores. Eso no significa que todas notemos los mismos cambios ni al mismo tiempo. Tu punto de partida, tu salud y tus circunstancias también cuentan.",
      "Piensa en las cosas que te gustaría hacer con más comodidad. Quizá sea recorrer el parque, levantarte de tu silla habitual o acompañar a tu familia en una salida. Si con el tiempo alguna de esas actividades te resulta más llevadera, puedes anotarlo como un avance personal. No necesitas convertirlo en una competición ni probar tus límites para demostrar nada.",
      "La confianza también merece un espacio. Puede que todavía necesites el mismo apoyo para caminar, pero ahora te resulte más fácil pedir compañía para salir. O que hayas encontrado una rutina adaptada con la que te sientes a gusto. Reconocer ese paso no exige dejar de usar apoyos ni hacer movimientos que te den inseguridad.",
      "Otro logro es hacerte un hueco sin castigarte. Haber retomado el movimiento después de una pausa, haber aprendido a adaptar una sesión o haber respetado un día de descanso son decisiones que puedes valorar. La constancia no necesita una semana perfecta para existir.",
      "Prueba a llevar un pequeño cuaderno durante unas semanas. Elige dos o tres cosas que tengan sentido para ti y apunta ejemplos concretos: «Hoy disfruté del paseo con mi amiga», «Encontré un horario cómodo» o «Terminé la rutina adaptada sin sentir que tenía que seguir el ritmo de otra persona». Son ejemplos para inspirarte, no resultados que debas conseguir.",
      "Al revisar tus notas, mira el conjunto. Habrá días con más energía y otros con menos. Una tarde difícil no borra lo que has construido, y una buena mañana tampoco te obliga a hacer más al día siguiente. Si aún no notas cambios, tus esfuerzos siguen mereciendo respeto; puedes revisar tus objetivos y buscar acompañamiento para adaptarlos.",
      "La báscula puede ser una herramienta cuando tiene un propósito dentro de tu seguimiento de salud. Si un profesional te ha indicado controlar tu peso, mantén ese seguimiento. La idea es que ese dato no sea tu única forma de valorar cómo te cuidas ni de decidir si tu esfuerzo merece la pena.",
      "Esta semana, antes de preguntarte cuánto has cambiado por fuera, prueba con otra pregunta: «¿Qué momento de mi día he disfrutado más gracias a dedicarme un poco de atención?». Puede ser algo pequeño. Aquí también celebramos esos logros: a tu ritmo, con cariño y sin compararte con nadie."
    ],
    "fuentes": [
      {
        "titulo": "Organización Mundial de la Salud: actividad física",
        "url": "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
      }
    ]
  },
  {
  "id": "b7",
  "slug": "crear-habito-moverte-despues-de-los-60",
  "titulo": "Cómo crear el hábito de moverte después de los 60, sin agobiarte",
  "resumen": "Pequeños pasos, un horario que encaje contigo y menos exigencia: ideas para hacer del movimiento una parte de tu día.",
  "categoria": "Hábitos y bienestar",
  "fecha": "2026-09-09",
  "minutosLectura": 3,
  "imagen": "/og-cover.jpg",
  "contenido": [
    "Quizá te ha pasado: un día decides que vas a hacer ejercicio todas las mañanas y empiezas con mucha ilusión. Después llega una semana complicada, faltas un par de días y piensas que ya lo has estropeado. Pero no has fallado. Tu rutina necesita encajar en tu vida, también cuando las cosas no salen como esperabas.",
    "No necesitas hacerlo perfecto; empieza con lo que hoy puedes hacer. La Organización Mundial de la Salud recuerda que cualquier cantidad de actividad física cuenta y que hacer algo es mejor que no hacer nada. Un comienzo pequeño puede ser tu punto de partida, sin convertirse en una obligación imposible de mantener.",
    "Empieza con algo que puedas repetir. En lugar de proponerte una sesión larga desde el primer día, elige un momento breve para caminar o hacer una rutina que ya conozcas y esté adaptada a ti. Por ejemplo, cinco minutos pueden servirte para empezar a organizar el hábito. Es un primer paso, no una meta que tengas que mantener para siempre ni una cantidad suficiente para todas tus necesidades.",
    "Une el movimiento a algo que ya haces. Puedes reservar un rato después del desayuno o antes de tu programa favorito. Lo importante es que sea un momento posible para ti. Deja preparado lo que necesites y decide de antemano qué vas a hacer: así tendrás una decisión menos cuando llegue la hora.",
    "Ten una versión sencilla para los días difíciles. Si hoy no te apetece tu rutina habitual, quizá puedas dar un paseo más corto o dedicar unos minutos a movimientos que te resulten cómodos. Y si necesitas descansar, descansa. Escuchar cómo te encuentras también forma parte de cuidarte; no hace falta compensar mañana haciendo el doble.",
    "Fíjate en avances que tengan sentido para ti. Además de marcar en el calendario los días que te has movido, anota cómo te has sentido. Tal vez hayas disfrutado de salir a pasear, hayas encontrado un horario que te funciona o te haya costado menos empezar. Los cambios en fuerza o autonomía llevan su propio ritmo: no necesitas compararte con nadie.",
    "Busca compañía si te ayuda. Quedar para caminar, compartir tu propósito con una amiga o seguir una rutina guiada puede hacer que ese rato resulte más agradable. Elige algo que disfrutes y puedas adaptar a tus posibilidades. Si tienes una lesión, síntomas o dudas sobre qué actividad te conviene, consulta con un profesional sanitario antes de probar ejercicios nuevos.",
    "Prueba esta semana con un plan pequeño: elige una actividad, decide en qué momento la harás y prepara una alternativa más breve. Al terminar la semana, pregúntate qué te ha resultado fácil y qué cambiarías. No se trata de aprobar un examen, sino de descubrir cómo hacerte un hueco.",
    "Y si un día no lo haces, vuelve en la siguiente oportunidad. Tu esfuerzo no desaparece por una pausa. Vamos paso a paso, con paciencia y cariño: hoy puedes dar un pequeño comienzo a algo que quieras seguir construyendo."
  ],
  "fuentes": [
    {
      "titulo": "Organización Mundial de la Salud: actividad física",
      "url": "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    }
  ]
},
  {
    id: 'b1',
    slug: 'fortalecer-piernas-despues-de-los-60',
    titulo: 'Cómo fortalecer las piernas después de los 60 sin lastimarte',
    resumen: 'Tres ejercicios sencillos que puedes hacer en casa, con una silla, para ganar fuerza y seguridad al caminar.',
    categoria: 'Fuerza y equilibrio',
    fecha: '2026-08-26',
    minutosLectura: 4,
    imagen: '/blog/piernas-fuertes.jpg',
    contenido: [
      'Te lo digo siempre en mis vídeos: unas piernas fuertes son tu mejor seguro contra las caídas. No hace falta ir al gimnasio ni levantar pesas enormes, hace falta constancia con los movimientos correctos.',
      'El primero es tan simple como sentarte y levantarte de una silla, despacio, sin usar las manos si puedes. Repítelo 8 veces. Vas a sentir cómo trabajan tus muslos.',
      'El segundo es el paso lateral: de pie, sujeta el respaldo de una silla y da pasos cortos hacia un lado y hacia el otro. Esto fortalece los músculos que te sostienen cuando caminas por la calle.',
      'Y el tercero, mi favorito: elevar un talón a la vez, como si te pusieras de puntillas, sujeta y baja. Este solo ya mejora muchísimo tu equilibrio.',
      'Hazlos 3 veces por semana y en un mes vas a notar la diferencia al subir escaleras. Y si quieres que te acompañe día a día, ya sabes dónde encontrarme.',
    ],
  },
  {
    id: 'b2',
    slug: 'miedo-a-empezar-a-hacer-ejercicio',
    titulo: 'Si tienes miedo a empezar a hacer ejercicio a los 60, lee esto',
    resumen: 'El miedo a lastimarte o a "no poder" es el motivo número uno por el que muchas mujeres no empiezan. Aquí te cuento cómo lo trabajamos juntas.',
    categoria: 'Motivación',
    fecha: '2026-08-26',
    minutosLectura: 3,
    imagen: '/blog/miedo-a-empezar.jpg',
    contenido: [
      'Cada semana recibo mensajes que empiezan igual: "Nani, tengo miedo de lastimarme" o "ya no tengo edad para esto". Y quiero decirte algo de corazón: ese miedo es normal, y no significa que no puedas.',
      'El error no es sentir miedo, es dejar que el miedo decida por ti. Por eso en mis rutinas siempre empezamos suave, y tú decides cuánto avanzar cada día.',
      'No se trata de compararte con nadie, ni siquiera conmigo. Se trata de moverte un poquito más que ayer. Eso ya es una victoria.',
      'Si hoy sientes ese miedo, te invito a que lo pruebes 5 minutos. Solo 5. Y luego me cuentas cómo te sentiste.',
    ],
  },
  {
    id: 'b3',
    slug: 'combatir-la-soledad-moviendote',
    titulo: 'Cómo combatir la soledad moviéndote (y por qué la comunidad importa)',
    resumen: 'El ejercicio no solo fortalece el cuerpo. Te cuento por qué crear comunidad ha sido tan importante en este camino.',
    categoria: 'Comunidad',
    fecha: '2026-08-26',
    minutosLectura: 3,
    imagen: '/blog/comunidad.jpg',
    contenido: [
      'Muchas veces me escriben mujeres que viven solas, cuyos hijos ya se fueron de casa, y que sienten que el día a día se les hace largo y silencioso.',
      'Cuando empiezas a moverte con constancia, no solo cambia tu cuerpo: cambia tu ánimo. Y cuando lo haces en comunidad, cambia también tu semana entera, porque tienes con quién compartirlo.',
      'Por eso cada reto tiene su grupo. No es solo para que te corrija la postura, es para que sientas que alguien te espera cada mañana.',
      'Si te sientes sola hoy, ven a moverte conmigo. Aquí siempre hay un lugar para ti.',
    ],
  },
  {
    id: 'b4',
    slug: 'dieta-antiinflamatoria-7-dias',
    titulo: 'Dieta antiinflamatoria de 7 días para desinflamar y activar tu cuerpo',
    resumen:
      'Un menú semanal sencillo, con alimentos de verdad, para bajar la inflamación y sentirte más ligera y con más energía.',
    categoria: 'Nutrición',
    fecha: '2026-09-01',
    minutosLectura: 6,
    imagen: '/blog/dieta-antiinflamatoria.jpg',
    contenido: [
      'Muchas me preguntáis qué como en el día a día, así que os dejo un menú de 7 días pensado para desinflamar el cuerpo y devolverte esa energía que a veces sientes que se te escapa. No hace falta nada complicado ni ingredientes raros, solo elegir bien.',
      'Lunes||Desayuno: avena con leche de avena, canela y arándanos.||Comida: salmón al horno con verduras asadas y arroz integral.||Cena: crema de calabaza con pan integral tostado.',
      'Martes||Desayuno: yogur natural con nueces y miel.||Comida: pechuga de pollo a la plancha con ensalada de espinacas y aguacate.||Cena: tortilla de verduras con ensalada verde.',
      'Miércoles||Desayuno: tostadas de pan integral con aceite de oliva y tomate.||Comida: lentejas con zanahoria y apio.||Cena: merluza al vapor con brócoli y un toque de limón.',
      'Jueves||Desayuno: batido de plátano, espinacas y leche de almendras.||Comida: arroz integral con verduras salteadas y huevo pochado.||Cena: sopa de pollo con verduras.',
      'Viernes||Desayuno: tostadas con aguacate y huevo revuelto.||Comida: sardinas al horno con patata cocida y ensalada.||Cena: crema de zanahoria con semillas de lino.',
      'Sábado||Desayuno: yogur natural con fresas y semillas de chía.||Comida: pollo al horno con boniato y judías verdes.||Cena: ensalada de atún con garbanzos y pepino.',
      'Domingo||Desayuno: porridge de avena con manzana y canela.||Comida: merluza con arroz y verduras al vapor.||Cena: crema de puerros con pan integral.',
      'Los alimentos que más me ayudan a desinflamar son el salmón, el aguacate, la cúrcuma, los frutos rojos y las nueces. Y trato de evitar el azúcar, las harinas refinadas, el alcohol, las frituras y el exceso de sal. Y muy importante: bebe al menos 8 vasos de agua al día.',
      'Como siempre te digo: esto es orientativo, no un mandamiento. Si tienes alguna condición de salud específica, coméntaselo antes a tu médico. Y si te animas a probarlo, cuéntame cómo te sientes.',
    ],
  },
  {
    id: 'b5',
    slug: 'dieta-para-masa-muscular-7-dias',
    titulo: 'Dieta para mantener tu masa muscular después de los 60',
    resumen:
      'Un menú de 7 días pensado para conservar tu fuerza y tu músculo, con proteína en cada comida y sin complicarte la vida.',
    categoria: 'Nutrición',
    fecha: '2026-09-01',
    minutosLectura: 6,
    imagen: '/blog/dieta-masa-muscular.jpg',
    contenido: [
      'Una de las cosas que más me preocupaba al cumplir años era perder fuerza sin darme cuenta. La buena noticia es que se puede frenar, y mucho tiene que ver con lo que comemos. Aquí te dejo mi menú de 7 días para mantener el músculo.',
      'Lunes||Desayuno: huevos revueltos con tostada integral y zumo de naranja.||Comida: pechuga de pollo a la plancha con quinoa y espinacas.||Cena: salmón al horno con patata cocida y ensalada verde.',
      'Martes||Desayuno: yogur griego con nueces, plátano y semillas de chía.||Comida: lentejas con arroz integral y zanahoria.||Cena: tortilla de 3 huevos con verduras salteadas.',
      'Miércoles||Desayuno: porridge de avena con leche entera y almendras.||Comida: merluza al horno con brócoli y arroz integral.||Cena: pavo a la plancha con ensalada de garbanzos.',
      'Jueves||Desayuno: tostadas con aguacate, huevo pochado y tomate.||Comida: ternera magra a la plancha con patata al horno y judías verdes.||Cena: crema de lentejas con pan integral tostado.',
      'Viernes||Desayuno: batido de leche, plátano, avena y mantequilla de cacahuete.||Comida: atún fresco a la plancha con quinoa y verduras asadas.||Cena: revuelto de huevos con espinacas y queso fresco.',
      'Sábado||Desayuno: yogur griego con frutos rojos y granola sin azúcar.||Comida: pollo al horno con boniato y brócoli.||Cena: sardinas a la plancha con ensalada de garbanzos y pepino.',
      'Domingo||Desayuno: tortita de avena con huevo y plátano.||Comida: salmón con arroz integral y espárragos.||Cena: sopa de pollo con verduras y fideos integrales.',
      'La clave de todo esto es simple: come proteína en cada comida, no te saltes el desayuno, y come cada 3-4 horas. Lo que más destruye el músculo es justo lo contrario: saltarse comidas, el exceso de azúcar, el alcohol y el sedentarismo.',
      'Como siempre: esto es orientativo. Si tienes alguna condición de salud, consúltalo primero con tu médico. Y recuerda, la fuerza que no se usa, se pierde — por eso este menú va de la mano con moverte a diario.',
    ],
  },
  {
    id: 'b6',
    slug: 'dieta-anti-estres-anti-cortisol-7-dias',
    titulo: 'Dieta anti-estrés: cómo bajar el cortisol con la alimentación',
    resumen:
      'Un menú de 7 días con alimentos que ayudan a calmar el estrés desde dentro, para acompañar tus rutinas de movimiento.',
    categoria: 'Nutrición',
    fecha: '2026-09-01',
    minutosLectura: 6,
    imagen: '/blog/dieta-anti-estres.jpg',
    contenido: [
      'El estrés no solo se siente en la cabeza, también se siente en el cuerpo — y lo que comemos puede ayudar mucho a calmarlo. Aquí te dejo un menú de 7 días pensado para bajar el cortisol de forma natural.',
      'Lunes||Desayuno: avena con leche de avena, plátano y semillas de chía.||Comida: salmón al horno con arroz integral y espinacas.||Cena: crema de calabaza con semillas de calabaza tostadas.',
      'Martes||Desayuno: yogur griego con frutos rojos y nueces.||Comida: pechuga de pavo con quinoa y brócoli al vapor.||Cena: tortilla de huevos con espinacas y queso fresco.',
      'Miércoles||Desayuno: tostadas integrales con aguacate y huevo pochado.||Comida: lentejas con zanahoria, apio y cúrcuma.||Cena: merluza al vapor con patata cocida y ensalada verde.',
      'Jueves||Desayuno: batido de plátano, leche de almendras, cacao puro y avena.||Comida: pollo al horno con boniato y judías verdes.||Cena: sopa de verduras con fideos integrales.',
      'Viernes||Desayuno: porridge de avena con manzana, canela y almendras.||Comida: atún fresco a la plancha con arroz integral y espárragos.||Cena: revuelto de huevos con champiñones y tostada integral.',
      'Sábado||Desayuno: yogur griego con plátano, miel y semillas de lino.||Comida: sardinas al horno con patata y ensalada de pepino.||Cena: crema de brócoli con queso fresco y pan integral.',
      'Domingo||Desayuno: tostadas con mantequilla de almendras y plátano.||Comida: salmón con quinoa y verduras asadas.||Cena: sopa de pollo con verduras y arroz integral.',
      'Los alimentos que más ayudan a bajar el cortisol son el plátano, el aguacate, el salmón, la cúrcuma, el chocolate negro de +70% y las nueces. Y lo que más lo sube es el café en exceso, el azúcar, el alcohol, los ultraprocesados y saltarse comidas.',
      'Y algo que repito siempre: el ejercicio es el mejor antidepresivo natural que existe. Combina este menú con tus rutinas de movimiento y vas a notar la diferencia. Como siempre, esto es orientativo — consulta con tu médico si tienes alguna condición de salud específica.',
    ],
  },
];

export const AMAZON_ESCAPARATE_LINK = 'https://amzn.eu/d/07bfyARy';

export const CATEGORIAS_TIENDA: CategoriaTienda[] = [
  {
    id: 'ropa',
    nombre: 'Ropa deportiva',
    icono: 'shirt',
    descripcion: 'Lo que uso yo misma para entrenar: cómoda, fresca y que aguanta cada rutina.',
    link: 'https://amzn.eu/d/0fogmxBz',
  },
  {
    id: 'mancuernas',
    nombre: 'Mancuernas',
    icono: 'dumbbell',
    descripcion: 'Sets ligeros, perfectos para empezar a ganar fuerza en casa sin agobiarte.',
    link: 'https://amzn.eu/d/0aTV7Xhd',
  },
  {
    id: 'ligas',
    nombre: 'Ligas de resistencia',
    icono: 'activity',
    descripcion: 'Mi herramienta favorita para tonificar piernas y brazos sin cargar peso.',
    link: 'https://amzn.eu/d/00QQXtc1',
  },
  {
    id: 'facial',
    nombre: 'Cuidado facial',
    icono: 'sparkles',
    descripcion: 'Los productos que uso a diario para cuidar mi piel, dentro y fuera del entrenamiento.',
    link: 'https://amzn.eu/d/02TrSGMi',
  },
  {
    id: 'manualidades',
    nombre: 'Manualidades',
    icono: 'scissors',
    descripcion: 'Ideas para esos ratitos de calma, lejos de las pantallas.',
    link: 'https://amzn.eu/d/033yqcnR',
  },
];

export const REELS_INSTAGRAM: ReelInstagram[] = [
  { id: 'video1', url: 'https://youtu.be/BN9zTilPoA4' },
  { id: 'video2', url: 'https://youtu.be/sgeir4eWnP0' },
  { id: 'video3', url: 'https://youtu.be/ZCAUdjTbbYg' },
  { id: 'video4', url: 'https://youtu.be/_byKR_Om3MM' },
  { id: 'video5', url: 'https://youtu.be/n4uFexY3EF0' },
];

export const REDES_SOCIALES: RedSocial[] = [
  {
    id: 'instagram',
    nombre: 'Instagram',
    icono: 'instagram',
    seguidores: '455 mil',
    link: 'https://www.instagram.com/lananifitness',
  },
  {
    id: 'facebook',
    nombre: 'Facebook',
    icono: 'facebook',
    seguidores: '426 mil',
    link: 'https://www.facebook.com/lananifitness',
  },
  {
    id: 'youtube',
    nombre: 'YouTube',
    icono: 'youtube',
    seguidores: '63,3 mil',
    link: 'https://www.youtube.com/@lananifitness',
  },
  {
    id: 'tiktok',
    nombre: 'TikTok',
    icono: 'tiktok',
    seguidores: '43,1 mil',
    link: 'https://www.tiktok.com/@lananifitness',
  },
  {
    id: 'threads',
    nombre: 'Threads',
    icono: 'threads',
    seguidores: '106 mil',
    link: 'https://www.threads.net/@lananifitness',
  },
];

export const SEO_PAGINAS: Record<string, SeoMeta> = {
  home: {
    title: 'La Nani Fitness — Ejercicio en casa para mujeres +60',
    description: 'Rutinas seguras y acompañamiento real para mujeres +60. Fortalece piernas, mejora tu equilibrio y recupera energía con La Nani.',
    path: '/',
  },
  retos: {
    title: 'Retos de La Nani Fitness — Rutinas guiadas para +60',
    description: 'Descubre el Reto Vuelvo a Moverme y otros programas guiados por La Nani, pensados para mujeres +60 que quieren moverse con seguridad.',
    path: '/retos',
  },
  sobre: {
    title: 'Sobre La Nani — Mi historia y mi método',
    description: 'Conoce mi historia y por qué creé un espacio de ejercicio pensado especialmente para mujeres +60.',
    path: '/sobre',
  },
  blog: {
    title: 'Blog de La Nani Fitness — Rutinas, comida y motivación',
    description: 'Artículos sobre rutinas, alimentación, motivación y comunidad para mujeres +60 que quieren cuidarse.',
    path: '/blog',
  },
  contacto: {
    title: 'Contacto — La Nani Fitness',
    description: 'Escríbeme y cuéntame en qué punto de tu camino estás. Estoy para acompañarte.',
    path: '/contacto',
  },
  gracias: {
    title: 'Bienvenida al reto — La Nani Fitness',
    description: 'Tu acceso al Reto Vuelvo a Moverme está listo. Empecemos.',
    path: '/gracias-reto',
  },
  tienda: {
    title: 'Mi tienda recomendada — La Nani Fitness',
    description: 'Lo que uso de verdad: ropa deportiva, mancuernas, ligas y cuidado facial, en mi escaparate de Amazon.',
    path: '/tienda',
  },
};
