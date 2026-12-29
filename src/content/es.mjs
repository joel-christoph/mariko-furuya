export default {
  code: 'es', name: 'Español', og: 'es_ES',
  slugs: { home: '', lessons: 'clases', trip: 'japones-para-viajar', exam: 'examen-noken-jlpt', companies: 'empresas', about: 'sobre-mariko', test: 'prueba-de-nivel', contact: 'contacto', privacy: 'privacidad', local: 'clases-de-japones-castellon' },
  ui: {
    skip: 'Ir al contenido', menu: 'Menú', language: 'Idioma', perPerson: 'por persona', newTab: 'se abre en otra pestaña',
    nav: { lessons: 'Clases y precios', companies: 'Empresas', about: 'Sobre Mariko', test: 'Prueba de nivel' },
    cta: 'Primera clase gratis', prices: 'Ver precios',
    sheetGrip: 'Desliza la lámina roja', sheetName: 'Lámina roja', sheetOn: 'Las soluciones están tapadas', sheetOff: 'Las soluciones se ven', sheetCover: 'Tapar el rojo', sheetUncover: 'Quitar la lámina',
    source: 'Fuente', footerPlace: 'Clases online y en Alcossebre, Castellón', footerMore: 'Más páginas'
  },
  home: {
    title: 'Clases de japonés online y en Alcossebre | Mariko Furuya',
    desc: 'Clases de japonés con profesora nativa, coautora de una gramática de la Fundación Japón, Madrid. Online o en Alcossebre (Castellón). Primera clase gratis.',
    h1: 'Clases de japonés con Mariko Furuya',
    lead: 'Es japonesa y coautora de la gramática <cite>Marugoto</cite> B1-2, que publica la Fundación Japón en Madrid. Da clases online en toda Europa y en persona en Alcossebre, Castellón.',
    study: {
      q: 'Ya conoces esta palabra. ¿Qué dice?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'caqui',
      note: 'En Japón, muchos libros de estudio llevan las soluciones en rojo. Con una lámina roja encima, el rojo desaparece. Así se repasa.',
      done: 'Caqui. Acabas de leer tu primera palabra en japonés.', doneCta: 'La segunda, en la primera clase'
    },
    goals: {
      h2: '¿Para qué quieres aprender japonés?',
      items: [
        ['Para un viaje a Japón', '6 clases en grupo', '{trip6}', 'trip'],
        ['Para empezar desde cero', 'clase particular de 60 minutos', '{private}', 'lessons'],
        ['Para aprobar el Noken (JLPT)', '12 clases en grupo', '{exam12}', 'exam'],
        ['Para practicar con más gente', 'grupo de 3 a 6, precio por clase', '{groupPerClass}', 'lessons#group'],
        ['Para mis hijos, que tienen raíces japonesas', 'grupo semanal, precio al mes', '{kidsMonth}', 'lessons#kids'],
        ['Para mi trabajo o mi empresa', 'hasta 6 personas, precio por hora', 'desde {companyFrom}', 'companies']
      ]
    },
    who: {
      h2: 'Quién te enseña',
      p: ['Mariko se licenció en Literatura Japonesa en la Universidad Meiji de Tokio. Enseñó nueve años en tres universidades de Múnich. También ha dado clase en la Oficina Europea de Patentes.',
        'En clase habla japonés desde el primer día. Si algo no se entiende, lo explica en tu idioma.'],
      link: 'Trayectoria y publicaciones'
    },
    words: {
      h2: 'Palabras que ya hicieron el viaje',
      p: 'El japonés y el español comparten palabras desde hace siglos. Tapa el rojo con la lámina y mira cuántas reconoces.',
      a: 'Del japonés al español', b: 'De Europa al japonés',
      rowsA: [['屏風', 'byōbu', 'biombo'], ['刀', 'katana', 'catana'], ['津波', 'tsunami', '«ola de puerto»']],
      rowsB: [['パン', 'pan', 'pan, del portugués <i lang="pt">pão</i>'], ['カルタ', 'karuta', 'carta, la de la baraja'], ['カステラ', 'kasutera', 'Castilla: así llaman a un bizcocho']]
    },
    start: {
      h2: 'Cómo se empieza',
      steps: [['一', 'ichi', 'Escribes a Mariko', 'Le cuentas tu objetivo, tu nivel y tus horarios.'],
        ['二', 'ni', 'Hacéis la primera clase', 'Es online, dura {firstLessonMinutes} minutos y es gratis.'],
        ['三', 'san', 'Eliges cómo seguir', 'Mariko te propone un plan. Tú decides el formato.']]
    },
    reviews: { h2: 'Opiniones de alumnos', p: 'Están publicadas en dos webs de profesores.', line: '{rating} de 5, con {count} opiniones', link: 'Leer en {site}' },
    end: { h2: 'Escribe a Mariko en tu idioma', p: 'Habla seis idiomas, así que puedes escribirle en el que prefieras.' }
  },
  lessons: {
    title: 'Clases de japonés online: precios y formatos | Mariko Furuya',
    desc: 'Precios de las clases de japonés con Mariko Furuya: particulares, en pareja, en grupo, para viajar, Noken y niños. Primera clase online gratis.',
    h1: 'Clases y precios',
    lead: 'Todas las clases se pueden hacer online. El precio es el mismo en toda Europa.',
    head: ['Formato', 'Qué incluye', 'Precio'],
    rows: [
      ['first', 'Primera clase', '{firstLessonMinutes} minutos online para conocerse y ver tu nivel.', 'gratis', '', 'contact'],
      ['private', 'Clase particular', '60 minutos solo para ti, online o en Alcossebre.', '{private}', '10 clases, {pack10}', ''],
      ['pair', 'Clase para dos', '60 minutos con tu pareja o con un amigo.', '{pair}', 'por persona', ''],
      ['group', 'Grupo pequeño', '10 clases de 60 minutos. De 3 a 6 personas del mismo nivel.', '{group10}', 'por persona', ''],
      ['trip', 'Japonés para viajar', '6 clases de 60 minutos en grupo pequeño.', '{trip6}', 'por persona', 'trip'],
      ['exam', 'Noken (JLPT)', '12 clases de 60 minutos con personas de tu nivel.', '{exam12}', 'por persona', 'exam'],
      ['kids', 'Niños con raíces japonesas', 'Una clase de 45 minutos por semana en grupo pequeño. Para familias que quieren mantener el japonés en casa.', '{kidsMonth}', 'al mes', ''],
      ['companies', 'Empresas y centros', '60 minutos, hasta 6 personas.', 'desde {companyFrom}', 'por clase', 'companies']
    ],
    method: {
      h2: 'Cómo es una clase',
      p: ['Se habla japonés desde el primer día. Cuando hace falta, Mariko explica en tu idioma.',
        'Corrige tus ejercicios y tus redacciones. Practica contigo la pronunciación. Te recomienda lecturas y aplicaciones para seguir por tu cuenta.',
        'Prepara sus propios materiales y enseña con juegos.']
    },
    rules: { h2: 'Cambios y cancelaciones', p: ['Cancelar es gratis hasta 24 horas antes. Si avisas más tarde, pagas la mitad de la clase.'] },
    faq: {
      h2: 'Preguntas frecuentes',
      items: [
        ['¿Tengo que saber leer japonés antes de empezar?', 'No. Se empieza desde cero, también con la escritura.'],
        ['¿Qué necesito para la clase online?', 'Un ordenador o una tableta con cámara, conexión a internet y un cuaderno.'],
        ['¿Con qué libro se trabaja?', 'Depende de tu nivel y de tu objetivo. Mariko conoce por dentro el método <cite>Marugoto</cite>: es coautora de su gramática en español para el nivel B1-2.'],
        ['¿Hay una edad máxima?', 'No. Sus alumnos han tenido entre 12 y 93 años.']
      ]
    }
  },
  trip: {
    title: 'Japonés para viajar a Japón: curso online de 6 clases | Mariko Furuya',
    desc: 'Curso online de japonés para tu viaje a Japón: 6 clases en grupo pequeño con profesora nativa. Aprende a pedir, preguntar y leer carteles.',
    h1: 'Japonés para tu viaje',
    lead: 'Seis clases online en grupo pequeño. Al final sabrás pedir en un restaurante, preguntar por un andén y leer los carteles que más se repiten.',
    price: '{trip6} por persona, 6 clases de 60 minutos', alt: 'También puedes hacerlo en clases particulares, con tus fechas.',
    phrases: {
      h2: 'Ocho frases que vas a usar', p: 'Léelas una vez. Después tapa el rojo con la lámina e intenta decirlas.',
      rows: [['すみません', 'sumimasen', 'Perdone. Sirve para llamar a alguien o pedir paso.'],
        ['これをください', 'kore o kudasai', 'Esto, por favor.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', '¿Qué me recomienda?'],
        ['トイレはどこですか', 'toire wa doko desu ka', '¿Dónde está el baño?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', '¿Se puede pagar con tarjeta?'],
        ['だいじょうぶです', 'daijōbu desu', 'Está bien, gracias. No hace falta.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Otra vez, por favor.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Gracias por la comida. Se dice al salir.']]
    },
    plan: {
      h2: 'Las seis clases',
      items: ['Saludar, presentarte y dar las gracias', 'Leer la carta y pedir', 'Trenes, andenes y direcciones', 'Tiendas, tallas y precios', 'Hotel, ryokan y baños termales', 'Farmacia, objetos perdidos y ayuda']
    }
  },
  exam: {
    title: 'Preparar el Noken (JLPT) online, del N5 al N1 | Mariko Furuya',
    desc: 'Preparación online del examen Noken (JLPT) con profesora nativa: gramática, kanji, lectura y audio. 12 clases en grupo de tu nivel o clases particulares.',
    h1: 'Preparar el examen Noken (JLPT)',
    lead: 'El JLPT es el examen oficial de japonés más conocido. En España se llama Noken. Según la ciudad, se celebra en julio, en diciembre o en los dos meses.',
    price: '{exam12} por persona, 12 clases de 60 minutos', alt: 'También hay preparación en clases particulares.',
    levels: {
      h2: 'Qué pide cada nivel', head: ['Nivel', 'Lo que entiendes'],
      rows: [['N5', 'Frases básicas y textos muy cortos.'], ['N4', 'Conversaciones lentas y textos sencillos de la vida diaria.'], ['N3', 'Situaciones cotidianas a velocidad casi normal y titulares de prensa.'], ['N2', 'Artículos escritos con claridad, conversaciones y noticias.'], ['N1', 'Textos complejos, conferencias y noticias a velocidad normal.']],
      after: '¿No sabes cuál es el tuyo?', link: 'Haz la prueba de nivel'
    },
    work: {
      h2: 'Cómo se prepara',
      p: ['El examen tiene tres partes: vocabulario y gramática, lectura, comprensión oral. Cada clase trabaja las tres con ejercicios del mismo tipo.',
        'El examen no evalúa si hablas o escribes. En clase sí se habla, porque después lo vas a necesitar.'],
      link: 'Web oficial del JLPT'
    }
  },
  companies: {
    title: 'Japonés para empresas y centros: formación online | Mariko Furuya',
    desc: 'Clases de japonés para empresas, universidades y colegios. Grupos de hasta 6 personas, online o en la provincia de Castellón. Con experiencia en la Oficina Europea de Patentes.',
    h1: 'Japonés para empresas',
    lead: 'Formación para equipos que trabajan con Japón. Grupos de hasta seis personas, online o en la provincia de Castellón.',
    price: 'Desde {companyFrom} por clase de 60 minutos, hasta 6 personas', cta: 'Pedir un presupuesto',
    phrases: {
      h2: 'Cuatro frases que cambian una reunión', p: 'Tapa el rojo. ¿Sabe tu equipo qué significan?',
      rows: [['はじめまして', 'hajimemashite', 'Encantado. Se dice al dar la tarjeta, con las dos manos.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Gracias por su colaboración. Abre casi todos los correos de trabajo.'],
        ['検討いたします', 'kentō itashimasu', 'Lo estudiaremos. A menudo es un no dicho con educación.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'Un momento, por favor.']]
    },
    use: {
      h2: 'Para qué sirve',
      items: [['Recibir visitas', 'Saludo, presentación e intercambio de tarjetas.'], ['Escribir y llamar', 'Fórmulas fijas de correo y teléfono.'], ['Viajar o trasladarse', 'Preparación de la persona que se va a Japón y de su familia.']]
    },
    proof: { h2: 'Experiencia', p: ['Mariko ha enseñado en la Oficina Europea de Patentes y en la Universidad Técnica de Múnich. Explica en español, inglés, francés o alemán, según el equipo.'] },
    schools: { h2: 'Colegios, bibliotecas y asociaciones', p: ['También prepara talleres de una sesión sobre escritura y lengua japonesa. Dile a Mariko la edad del grupo y la fecha.'] }
  },
  about: {
    title: 'Mariko Furuya, profesora de japonés: trayectoria y publicaciones',
    desc: 'Mariko Furuya (古屋まり子): licenciada por la Universidad Meiji, 15 años de experiencia, coautora de Marugoto Gramática B1-2 de la Fundación Japón, Madrid.',
    h1: 'Mariko Furuya',
    p: ['Mariko Furuya es japonesa y profesora de japonés. Se licenció en Literatura Japonesa en la Universidad Meiji de Tokio. Después completó una formación de 420 horas para enseñar japonés a extranjeros.',
      'Tiene 15 años de experiencia en los Países Bajos, Alemania y España. En Múnich enseñó nueve años en tres universidades: japonés clásico en la LMU, japonés moderno en la Universidad Técnica.',
      'Habla japonés, español, inglés, francés, alemán y neerlandés. Conoce el camino de sus alumnos, porque también ha aprendido lenguas muy lejanas a la suya.',
      'Prepara sus propios materiales y enseña con juegos.'],
    works: {
      h2: 'Publicaciones y formación de profesores',
      rows: [['2020', 'Coeditora de las actas del V Simposio de la Asociación de Profesores de Japonés en España (APJE).', 'uab'],
        ['2018', 'Coautora de <cite>Marugoto Gramática B1-2</cite>, Fundación Japón, Madrid. Se descarga gratis.', 'marugoto'],
        ['2017', 'Autora de cuatro crónicas sobre encuentros de profesores de la APJE, en japonés.', 'apje'],
        ['2014', 'Ponente en el seminario de profesores de la Fundación Japón en Colonia: reseñas de restaurantes con la plataforma Moodle.', 'koeln']]
    },
    taught: { h2: 'Dónde ha enseñado', items: ['LMU de Múnich', 'Universidad Técnica de Múnich', 'Volkshochschule de Múnich', 'Oficina Europea de Patentes', 'International School of Amsterdam', 'British School de La Haya'] }
  },
  test: {
    title: 'Prueba de nivel de japonés gratis, en 3 minutos | Mariko Furuya',
    desc: 'Prueba de nivel de japonés online y gratis: hasta 12 preguntas, de kana a N2. Sin registro.',
    h1: '¿Qué nivel de japonés tienes?',
    lead: 'Hasta doce preguntas, tres minutos. Sin registro. La prueba se para sola cuando encuentra tu nivel.',
    start: 'Empezar', q: 'Pregunta {n}', read: '¿Cómo se lee?', gap: '¿Qué falta?', dunno: 'No lo sé', again: 'Repetir la prueba', send: 'Enviar el resultado a Mariko', nojs: 'Esta prueba necesita JavaScript. También puedes hacerla con Mariko en la primera clase.',
    results: [['Empiezas desde cero', 'Buen momento para empezar con los sonidos y los dos silabarios.', 'lessons'], ['Ya lees kana', 'Lo siguiente es formar frases. El nivel N5 está cerca.', 'lessons'], ['Estás en torno al N5', 'Un grupo de nivel inicial encaja contigo.', 'lessons#group'], ['Estás en torno al N4', 'Puedes preparar el N4 o empezar con el N3.', 'exam'], ['Estás en torno al N3', 'Ya te mueves en la vida diaria. El siguiente paso es el N2.', 'exam'], ['Estás en el N2 o más arriba', 'Lo que más te ayudará es hablar, leer y escribir con correcciones.', 'lessons#private']],
    see: 'Ver el curso', note: 'Es una orientación. No mide cómo hablas. Mariko lo comprueba en la primera clase.'
  },
  contact: {
    title: 'Reserva la primera clase de japonés gratis | Mariko Furuya',
    desc: 'Reserva la primera clase de japonés con Mariko Furuya: {firstLessonMinutes} minutos online, gratis. Cuéntale tu objetivo, tu nivel y tus horarios.',
    h1: 'Primera clase gratis',
    lead: 'Dura {firstLessonMinutes} minutos y es online. Cuéntale a Mariko qué buscas. Puedes escribir en el idioma que prefieras.',
    goal: 'Quiero aprender japonés', goals: ['para un viaje', 'desde cero', 'para el Noken (JLPT)', 'para conversar', 'para mis hijos', 'para mi trabajo o mi empresa', 'por otro motivo'],
    level: 'Mi nivel', levels: ['ninguno', 'leo kana', 'N5', 'N4', 'N3', 'N2 o más', 'no lo sé'],
    when: 'Me va bien', whens: ['por la mañana', 'por la tarde', 'por la noche', 'el fin de semana'],
    name: 'Nombre', email: 'Correo electrónico', message: 'Mensaje', optional: 'opcional',
    consent: 'Mariko usará estos datos solo para contestarte.', privacy: 'Privacidad',
    submit: 'Enviar a Mariko', prepare: 'Preparar el mensaje', required: 'Rellena este campo.', badEmail: 'Escribe un correo completo, por ejemplo ana@correo.es.',
    ready: 'Tu mensaje está listo', readyP: 'Cópialo y envíaselo a Mariko desde su perfil de Superprof. Allí contesta en una hora de media.', copy: 'Copiar el mensaje', copied: 'Copiado', open: 'Abrir Superprof',
    sent: 'Mensaje enviado', sentP: 'Mariko te contestará por correo.', failed: 'El mensaje no ha salido. Cópialo y envíalo por correo.',
    whatsapp: 'Escribir por WhatsApp', mail: 'Escribir un correo', subject: 'Primera clase de japonés', subjectCompany: 'Japonés para empresa'
  },
  privacy: {
    title: 'Privacidad | Mariko Furuya', desc: 'Qué datos usa esta web y para qué.',
    h1: 'Privacidad',
    items: [['Quién es responsable', 'Mariko Furuya, profesora de japonés, Alcossebre (Castellón, España).'],
      ['Qué datos se usan', 'Solo los que escribes en el formulario: nombre, correo, objetivo, nivel, horarios y mensaje. Sirven para contestarte y organizar las clases. No se ceden a nadie más.'],
      ['Cuánto tiempo se guardan', 'Mientras dure la conversación o el curso. Después se borran, salvo lo que la ley obligue a guardar.'],
      ['Cookies', 'Esta web no usa cookies ni mide tus visitas. Las letras y las imágenes se cargan desde la propia web.'],
      ['Alojamiento', 'La web está en GitHub Pages. GitHub puede registrar la dirección IP de quien entra, por seguridad.'],
      ['Tus derechos', 'Puedes pedir a Mariko ver, corregir o borrar tus datos. Si crees que algo no se ha hecho bien, puedes reclamar ante la Agencia Española de Protección de Datos.']]
  },
  local: {
    title: 'Clases de japonés en Castellón, en Alcossebre | Mariko Furuya',
    desc: 'Clases de japonés en persona en Alcossebre, Castellón, con profesora nativa. Particulares, para dos o en grupo pequeño. Primera clase online gratis.',
    h1: 'Clases de japonés en Castellón',
    lead: 'Mariko da clases en persona en Alcossebre, en la costa norte de Castellón. Queda cerca de Peñíscola, Torreblanca y Oropesa.',
    h2: 'Qué se puede hacer en persona',
    p: ['Clases particulares, clases para dos y grupos pequeños. El precio es el mismo que online.',
      'Puedes combinar las dos cosas: venir en persona cuando quieras y seguir online el resto del año.',
      'La primera clase es siempre online. Así ahorras el viaje si el horario no encaja.'],
    price: 'Clase particular, {private}. Diez clases, {pack10}.'
  },
  notFound: { title: 'Página no encontrada', h1: 'Esta página no existe', kana: 'ありません', romaji: 'arimasen', meaning: 'no hay', link: 'Ir al inicio' }
};
