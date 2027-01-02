export default {
  code: 'es', name: 'Español', og: 'es_ES',
  slugs: { home: '', lessons: 'clases', trip: 'japones-para-viajar', exam: 'examen-noken-jlpt', companies: 'empresas', mini: 'miniclase', test: 'prueba-de-nivel', about: 'sobre-mariko', contact: 'contacto', privacy: 'privacidad', languages: 'clases-de-frances-y-aleman', local: 'clases-de-japones-valencia', kana: 'tabla-hiragana-katakana', gift: 'regalar-clases-de-japones', kids: 'japones-para-ninos', live: 'japones-para-vivir-en-japon', names: 'tu-nombre-en-japones', pay: 'pagar' },
  ui: {
    skip: 'Ir al contenido', menu: 'Menú', language: 'Idioma', newTab: 'se abre en otra pestaña', together: 'Probar una clase juntos', more: 'Más páginas', source: 'Fuente',
    place: 'Online en todo el mundo, en persona a petición', here: 'Esta web en español',
    size: 'Tamaño de la letra', smaller: 'Letra más pequeña', larger: 'Letra más grande', dark: 'Modo oscuro', light: 'Modo claro',
    nav: { lessons: 'Clases y precios', mini: 'Miniclase', about: 'Sobre mí', companies: 'Empresas' },
    cta: 'Primera clase gratis', ctaLong: 'Reserva {firstLessonMinutes} minutos gratis', tryMini: 'Haz una clase de 5 minutos', speaks: 'Doy clase en español, inglés, francés, alemán, neerlandés y japonés.', prices: 'Niños, grupos y empresas',
    sheetGrip: 'Desliza la lámina roja', sheetName: 'Lámina roja', sheetOn: 'Las soluciones están tapadas', sheetOff: 'Las soluciones se ven', sheetCover: 'Tapar el rojo', sheetUncover: 'Quitar la lámina',
    listen: 'Escuchar', voice: 'La voz es la voz automática de tu dispositivo.', noVoice: 'Tu dispositivo no tiene voz japonesa. En la primera clase lo escuchas de mí.'
  },
  foot: { lessons: 'Clases y precios', trip: 'Japonés para viajar', exam: 'Examen Noken (JLPT)', companies: 'Empresas y centros', local: 'Clases en Valencia', kana: 'Tabla de hiragana y katakana', mini: 'Miniclase', test: 'Prueba de nivel', about: 'Sobre mí', contact: 'Contacto', privacy: 'Privacidad', languages: 'Francés y alemán', gift: 'Regalar clases', kids: 'Niños y adolescentes', live: 'Vivir en Japón', names: 'Tu nombre en japonés', pay: 'Pagar' },
  home: {
    title: 'Clases de japonés online con profesora nativa | Mariko Furuya',
    desc: 'Clases de japonés con profesora nativa, coautora de Marugoto Gramática B1-2. Para una o dos personas, para viajar y para el Noken. Primera clase gratis.',
    h1: 'Habla japonés desde la primera clase',
    lead: 'Soy Mariko, profesora nativa de japonés con más de 15 años de experiencia. Dime algo que te gustaría decir y lo practicamos en la clase.',
    after: 'Una clase individual cuesta {one}. Cuatro clases al mes, {oneMonth}.', afterLink: 'Precios para dos y para grupos',
    proof: ['{rating} de 5 en {count} opiniones de alumnos', 'Coautora de <cite>Marugoto Gramática B1-2</cite>, Fundación Japón, Madrid'],
    study: {
      q: 'Ya conoces esta palabra. ¿Qué dice?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'caqui',
      note: 'En Japón, muchos libros de estudio llevan las soluciones en rojo. Con una lámina roja encima, el rojo desaparece. Así se repasa.',
      done: 'Caqui. Acabas de leer tu primera palabra en japonés.', doneCta: 'Seguir con la miniclase'
    },
    goals: {
      h2: '¿Para qué quieres aprender japonés?',
      items: [
        ['tea', 590, 435, 'Para hablar y leer', 'Empiezas de cero o retomas lo que ya sabías. Me cuentas tu semana en japonés y de ahí sale la gramática. Más adelante leemos cuentos.', 'Cómo son las clases', 'lessons'],
        ['torii', 610, 450, 'Para viajar a Japón', 'Trae tu itinerario y ensayamos cómo pedir un billete, reservar una mesa y entender la respuesta.', 'Japón en seis clases', 'trip'],
        ['brush', 570, 452, 'Para aprobar el Noken (JLPT)', 'Trabajamos con preguntas como las del examen. Aprendes a ver qué pista descarta cada respuesta.', 'Preparar el examen', 'exam']
      ],
      also: 'También doy clase a [parejas y amigos](lessons), a [grupos pequeños](lessons#group), a [niños y adolescentes](kids), a quien [se muda a Japón](live) y a [empresas](companies). Enseño además [francés y alemán](languages). ¿Es para otra persona? [Regala clases](gift).'
    },
    me: {
      h2: 'Hola, soy Mariko',
      p: ['Estudié Literatura Japonesa en la Universidad Meiji de Tokio. Ahora vivo en España.',
        'En la universidad, en Múnich, mis alumnos escribían en japonés sobre restaurantes que conocían. Uno recuerda mejor cómo se dice «estaba delicioso» cuando se acuerda del plato.',
        'En clase hablamos japonés desde el primer día. Si algo no se entiende, te lo explico en español.'],
      list: [['Soy coautora de <cite>Marugoto Gramática B1-2</cite>, la gramática en español de la Fundación Japón', 'marugoto'],
        ['He enseñado en la LMU y en la Universidad Técnica de Múnich', null],
        ['Completé una formación de 420 horas para enseñar japonés a extranjeros', null]],
      link: 'Más sobre mí'
    },
    reviews: {
      h2: 'Lo que dicen mis alumnos',
      quote: '«Con su enseñanza, los progresos no se hacen esperar.»', by: 'Un alumno en Tusclasesparticulares. Traducido del francés.',
      p: 'También destacan la paciencia, las clases prácticas y que hablamos japonés desde el principio.',
      line: '{rating} de 5 en {count} opiniones'
    }
  },
  prices: {
    h2: 'Precios',
    head: ['Clase', '1 persona', '2 personas'], each: '{x} por clase', pp: '{x} por persona', both: '{x} por persona y clase',
    rows: [['Cada semana, a tu hora', '4 clases de 60 minutos al mes', '{oneMonth}', '{twoMonth}'],
      ['Una clase suelta', '60 minutos', '{one}', '{two}'],
      ['Japón en seis clases', '6 clases de 60 minutos antes del viaje', '{oneTrip}', '{twoTrip}'],
      ['Vivir en Japón, doce clases', '12 clases de 60 minutos antes de mudarte', '{oneLive}', '{twoLive}']],
    more: [['group', 'Grupo de 3 a 6.', '4 clases de 60 minutos al mes. Precio por persona.', '{groupMonth}', 'Lista de espera', 'contact?wait=group'],
      ['club', 'Club de lectura en japonés, desde N2.', 'Una tarde al mes, 90 minutos, de 4 a 8 personas. Precio por persona.', '{readingClub}', 'Lista de espera', 'contact?wait=club'],
      ['kids', 'Niños y adolescentes.', '4 clases de 45 minutos al mes.', '{kidsMonth}', 'Clases para niños', 'kids'],
      ['languages', 'Francés y alemán.', '4 clases de 60 minutos al mes, explicadas en español.', '{oneMonth}', 'Clases de francés y alemán', 'languages'],
      ['company', 'Empresas y centros.', '60 minutos online, hasta 6 personas.', 'desde {companyFrom}', 'Pedir un presupuesto', 'companies'],
      ['workshop', 'Taller en Valencia.', 'Media jornada para empresas, colegios y asociaciones.', 'desde {workshopFrom}', 'Pedir un presupuesto', 'contact?goal=6'],
      ['gift', 'Tarjeta regalo.', 'Una clase, un mes o un curso. Vale tres años.', 'desde {one}', 'Regalar clases', 'gift']],
    next: 'Próximo grupo: {level}, {date}, {time} (hora de España). Plazas: {places}.', zero: 'desde cero',
    note: 'Precios de {year} para alumnos nuevos. Puedes cancelar una clase gratis hasta 24 horas antes y dejar el plan al final de cada mes.',
    fx: 'Se paga en euros. El importe en tu moneda es aproximado.'
  },
  terms: { fifthTwo: 'Para dos personas cuesta {x}.', makeUp: 'Si cancelas a tiempo, pasamos la clase a otro día dentro de los {x} días siguientes.' },
  faqs: {
    h2: 'Preguntas frecuentes',
    items: [
      ['¿Puedo empezar sin saber leer japonés?', 'Sí. Empezamos con una presentación sencilla. Los primeros signos llegan con las palabras que vas usando.'],
      ['¿En qué idioma explicas?', 'Practicamos en japonés. Las explicaciones pueden ser en español, inglés, francés, alemán o neerlandés.'],
      ['¿Puedo dar clase desde otro país?', 'Sí, desde cualquier país. El formulario me muestra tus horas en la hora de España. El precio es el mismo en todas partes.'],
      ['¿Cómo se paga?', 'Por {by}. El plan se paga al empezar el mes. La primera clase es gratis.'],
      ['¿Y si el mes tiene cinco semanas?', 'El plan incluye cuatro clases. La quinta semana descansas o añades una clase por {perLesson}.{fifthTwo}'],
      ['¿Qué necesito para una clase online?', 'Un ordenador o una tableta con cámara, conexión a internet y un cuaderno.'],
      ['¿Hay una edad máxima?', 'No. Mis alumnos han tenido entre 12 y 93 años.'],
      ['¿Y si tengo que cancelar una clase?', 'Cancelar es gratis hasta 24 horas antes. Si avisas más tarde, pagas la mitad.{makeUp}'],
      ['¿Con qué libro trabajamos?', 'Depende de tu nivel y de tu objetivo. Conozco por dentro el método <cite>Marugoto</cite>, porque soy coautora de su gramática en español para el nivel B1-2.'],
      ['Somos dos y no tenemos el mismo nivel. ¿Podemos dar clase juntos?', 'Si la diferencia es pequeña, sí. Lo vemos en la primera clase.']
    ]
  },
  steps: [['一', 'ichi', 'Me escribes', 'Cuéntame qué quieres conseguir y qué horas te van bien.'],
    ['二', 'ni', 'Hacemos la primera clase', 'Es online, dura {firstLessonMinutes} minutos y es gratis.'],
    ['三', 'san', 'Recibes un plan', 'Te propongo qué trabajar y a qué hora. Tú decides.']],
  talk: { h2: '¿Qué te gustaría decir en japonés?', p: 'Cuéntame tu objetivo. Te contesto yo misma, en español.' },
  lessons: {
    title: 'Clases de japonés online: precios y formatos | Mariko Furuya',
    desc: 'Precios de mis clases de japonés, desde {perLesson} por clase. Para una persona o para dos, viaje a Japón, Noken, niños y empresas. Primera clase gratis.',
    h1: 'Clases y precios',
    lead: 'Las clases son online, desde cualquier país. También puedo dar clase en persona en España, si me lo pides.',
    paths: {
      h2: 'Qué puedes conseguir',
      items: [
        ['Conversar', 'Contar qué hiciste el fin de semana, preguntar lo mismo y entender la respuesta.', '', ''],
        ['Leer', 'Pasar de un diálogo corto a un cuento japonés. Estudié literatura y enseñé japonés clásico en la universidad.', '', ''],
        ['Viajar', 'Pedir, preguntar por tu tren y leer los carteles que más se repiten.', 'Japonés para tu viaje', 'trip'],
        ['Vivir en Japón', 'Piso, ayuntamiento, médico y trabajo.', 'Doce clases antes de mudarte', 'live'],
        ['Aprobar el Noken (JLPT)', 'Practicar las tres partes con preguntas como las del examen.', 'Preparar el examen', 'exam'],
        ['Mantener el japonés en familia', 'Que tus hijos hablen, lean y escriban la lengua de casa.', 'Clases para niños', 'kids']
      ]
    },
    method: {
      h2: 'Cómo es una clase',
      p: ['Hablamos japonés desde el primer día. Si algo no se entiende, te lo explico en español.',
        'Corrijo tus ejercicios y tus redacciones. Practicamos la pronunciación. Te recomiendo lecturas y aplicaciones para los días sin clase.',
        'Preparo mis propios materiales. También aprendemos jugando.']
    },
    rules: { h2: 'Cambios y cancelaciones', p: ['Cancelar es gratis hasta 24 horas antes. Si avisas más tarde, pagas la mitad de la clase.{makeUp}', 'El plan semanal se paga al empezar el mes e incluye cuatro clases. Si hay una quinta semana, descansas o añades una clase por {perLesson}.{fifthTwo} Puedes dejar el plan cuando termine el mes.', 'En los primeros 14 días puedes dejar el plan. Cada clase que hemos hecho cuenta entonces como una cuarta parte del precio mensual. Después de una clase del plan de {oneMonth} pagas {perLesson} y te devuelvo {refund}.'] }
  },
  trip: {
    title: 'Japonés para viajar a Japón: curso de 6 clases | Mariko Furuya',
    desc: 'Curso online de japonés para tu viaje a Japón: 6 clases para una persona o para dos con profesora nativa. Aprende a pedir, preguntar y leer carteles.',
    h1: 'Japonés para tu viaje',
    lead: 'Seis clases antes de salir. Practicamos lo que se oye hoy en Japón. Al final sabrás pedir en un restaurante, preguntar por tu tren y leer los carteles que más se repiten.',
    price: 'Seis clases de 60 minutos: {oneTrip} para una persona, {twoTrip} para dos.', alt: 'Empiezas cuando quieras. Si viajas con alguien, practicáis juntos.', print: 'Imprimir las frases',
    phrases: {
      h2: 'Doce frases que vas a usar', p: 'Léelas una vez. Después tapa el rojo con la lámina e intenta decirlas.',
      rows: [['すみません', 'sumimasen', 'Perdone. Sirve para llamar a alguien o pedir paso.'],
        ['ふたりです', 'futari desu', 'Somos dos. Se dice al entrar en un restaurante.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', '¿Qué me recomienda?'],
        ['これをください', 'kore o kudasai', 'Esto, por favor.'],
        ['だいじょうぶです', 'daijōbu desu', 'Está bien, gracias. No hace falta.'],
        ['おかいけいおねがいします', 'okaikei onegai shimasu', 'La cuenta, por favor.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Gracias por la comida. Se dice al salir.'],
        ['いくらですか', 'ikura desu ka', '¿Cuánto cuesta?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', '¿Se puede pagar con tarjeta?'],
        ['トイレはどこですか', 'toire wa doko desu ka', '¿Dónde está el baño?'],
        ['きょうとにいきますか', 'Kyōto ni ikimasu ka', '¿Va a Kioto? Pregúntalo en el andén.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Otra vez, por favor.']]
    },
    plan: {
      h2: 'Las seis clases',
      items: ['Saludar, presentarte y dar las gracias', 'Leer la carta y pedir', 'Trenes, andenes y direcciones', 'Tiendas, tallas y precios', 'Hotel, ryokan y baños termales', 'Farmacia, objetos perdidos y ayuda']
    }
  },
  exam: {
    title: 'Preparar el Noken (JLPT) online, del N5 al N1 | Mariko Furuya',
    desc: 'Preparación online del examen Noken (JLPT) con profesora nativa: gramática, kanji, lectura y audio. Clases semanales para una persona o para dos.',
    h1: 'Preparar el examen Noken (JLPT)',
    lead: 'El JLPT es el examen oficial de japonés más conocido. En España se llama Noken. Según la ciudad, se celebra en julio, en diciembre o en los dos meses.',
    price: '{oneMonth} al mes, cuatro clases de 60 minutos. Para dos, {twoMonth}.', alt: 'Dime tu nivel y la fecha del examen. Te propongo un calendario hasta ese día.',
    levels: {
      h2: 'Qué pide cada nivel', head: ['Nivel', 'Lo que entiendes'],
      rows: [['N5', 'Frases básicas y textos muy cortos.'], ['N4', 'Conversaciones lentas y textos sencillos de la vida diaria.'], ['N3', 'Situaciones cotidianas a velocidad casi normal y titulares de prensa.'], ['N2', 'Artículos escritos con claridad, conversaciones y noticias.'], ['N1', 'Textos complejos, conferencias y noticias a velocidad normal.']],
      after: '¿No sabes cuál es el tuyo?', link: 'Haz la prueba de nivel'
    },
    work: {
      h2: 'Cómo se prepara',
      p: ['El examen tiene tres partes: vocabulario y gramática, lectura, comprensión oral. Cada clase trabaja las tres con ejercicios del mismo tipo.',
        'El examen no evalúa si hablas o escribes. En clase sí hablamos, porque después lo vas a necesitar.'],
      link: 'Web oficial del JLPT', jpf: 'Exámenes de japonés de la Fundación Japón'
    }
  },
  mini: {
    title: 'Miniclase de japonés gratis, en 5 minutos | Mariko Furuya',
    desc: 'Aprende japonés en cinco minutos: lee una palabra, di qué tal estaba el ramen y toma el tren correcto. Gratis y sin registro.',
    h1: 'Una miniclase de japonés',
    lead: 'Lee una palabra, di qué tal estaba el ramen y toma el tren correcto. Son cinco minutos, sin registro.',
    read: { h2: 'Lee', p: 'Es un plato que conoces. Mira los signos, piensa y desliza la lámina.', long: 'alarga', note: 'Estos signos se llaman katakana. Sirven para palabras que vienen de otras lenguas.', done: 'Rāmen. La raya alarga la vocal anterior.' },
    taste: { h2: 'Di qué tal estaba', p: 'Ayer cenaste ramen en Tokio. Hoy te preguntan cómo estaba. Elige una frase y mira cómo cambia el final.' },
    say: [['Estaba rico', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> significa «rico». Para hablar de ayer, la última <b lang="ja">い</b> se convierte en <b lang="ja">かった</b>.'],
      ['Estaba picante', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> significa «picante». El final cambia igual que antes.'],
      ['No estaba picante', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Para decir que no, la última <b lang="ja">い</b> se convierte en <b lang="ja">くなかった</b>.'],
      ['No estaba rico', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Es el mismo final que en «no estaba picante». Ya puedes decir qué te pareció un plato.']],
    train: { h2: 'Toma el tren', p: 'Estás en el andén. Preguntas si este tren va a Kioto.', you: 'Tú', staff: 'Empleado', q: '¿Qué haces?', opts: ['Subo a este tren', 'Espero el siguiente'], right: 'Eso es. <b lang="ja">いいえ</b> es «no». <b lang="ja">次の電車</b> es «el próximo tren».', wrong: 'Ese tren no va a Kioto. La respuesta empieza con <b lang="ja">いいえ</b>, que significa «no». Prueba otra vez.' },
    test: { h2: 'Comprueba', p: 'Son cuatro preguntas. Si fallas una, te llevo al paso donde se explica.' },
    start: 'Empezar',
    check: [['¿Cómo se lee?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['«Estaba rico»', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['«No estaba picante»', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['¿Qué significa?', '次の電車', ['el próximo tren', 'este tren', 'el último tren', 'el tren de Kioto'], 3]],
    ok: '¡Eso es!', no: 'Casi. La respuesta es:', back: 'Repasar el paso {n}', done: 'Has leído, has opinado y has tomado el tren en japonés.', doneP: 'En la primera clase lo decimos en voz alta. Es gratis y dura {firstLessonMinutes} minutos.', again: 'Repetir las preguntas', next: 'Siguiente'
  },
  words: {
    h2: 'Palabras que ya hicieron el viaje', p: 'El japonés y el español comparten palabras desde hace siglos. Tapa el rojo y mira cuántas reconoces.',
    a: 'Del japonés al español', b: 'De Europa al japonés',
    rowsA: [['屏風', 'byōbu', 'biombo'], ['刀', 'katana', 'catana'], ['津波', 'tsunami', '«ola de puerto»']],
    rowsB: [['パン', 'pan', 'pan, del portugués <i lang="pt">pão</i>'], ['カルタ', 'karuta', 'carta, la de la baraja'], ['カステラ', 'kasutera', 'Castilla: así llaman a un bizcocho']]
  },
  companies: {
    title: 'Japonés para empresas y centros: formación online | Mariko Furuya',
    desc: 'Japonés para empresas, universidades y colegios. Grupos online de hasta 6 personas y talleres en Valencia. Más de 15 años de experiencia.',
    h1: 'Japonés para empresas',
    lead: 'Doy clase a equipos que trabajan con Japón. Las clases son online, para un máximo de seis personas. En Valencia doy talleres de media jornada.',
    price: 'Desde {companyFrom} por clase online de 60 minutos, hasta 6 personas', alt: 'Taller de media jornada en Valencia, desde {workshopFrom}.', cta: 'Pedir un presupuesto', sheet: 'Una página para reenviar (PDF)',
    phrases: {
      h2: 'Cuatro frases que cambian una reunión', p: 'Tapa el rojo. ¿Sabe tu equipo qué significan?',
      rows: [['はじめまして', 'hajimemashite', 'Encantado. Se dice al dar la tarjeta, con las dos manos.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Gracias por su colaboración. Abre casi todos los correos de trabajo.'],
        ['検討いたします', 'kentō itashimasu', 'Lo estudiaremos. A menudo es un no dicho con educación.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'Un momento, por favor.']]
    },
    use: {
      h2: 'Para qué sirve',
      items: [['Recibir visitas', 'Saludo, presentación e intercambio de tarjetas.'], ['Escribir y llamar', 'Fórmulas fijas de correo y teléfono.'], ['Viajar o trasladarse', 'Preparación de la persona que se va a Japón y de su familia.'], ['Revisar textos', 'Correos, presentaciones y webs en japonés. Desde {textHour} por hora. Sabes el precio total antes de empezar.']]
    },
    proof: { h2: 'Experiencia', p: ['He enseñado en la LMU y en la Universidad Técnica de Múnich. Explico en español, inglés, francés o alemán, según el equipo.'] },
    schools: { h2: 'Colegios, bibliotecas y asociaciones', p: ['También preparo talleres de una sesión sobre escritura y lengua japonesa, online o en Valencia. Dime la edad del grupo y la fecha.'] },
    end: '¿Cuántos sois y qué tenéis que hacer en japonés?', endP: 'Con esos dos datos y una fecha te preparo un presupuesto.'
  },
  languages: {
    title: 'Clases de francés y alemán online, desde cero | Mariko Furuya',
    desc: 'Clases particulares de francés y de alemán por videollamada, explicadas en español. Desde cero hasta la conversación de cada día. Primera clase gratis.',
    h1: 'Clases de francés y alemán',
    lead: 'Te explico el francés o el alemán en español, desde cero hasta la conversación de cada día. Las clases son online.',
    price: '{oneMonth} al mes, cuatro clases de 60 minutos. Para dos, {twoMonth}.', alt: 'La primera clase dura {firstLessonMinutes} minutos y es gratis.',
    who: { h2: 'Para quién son', items: [['Te vas a trabajar o a estudiar fuera', 'Preparamos la entrevista, el piso, el banco y el médico con tus propios casos.'], ['Tienes pareja o familia que habla otra lengua', 'Ensayamos las conversaciones que vas a tener con ellos en casa y por teléfono.'], ['Lo estudiaste hace años', 'Vemos qué recuerdas y empezamos a hablar desde ahí.']] },
    how: { h2: 'Quién te enseña', p: ['Soy japonesa. Aprendí francés y alemán desde cero, como tú. Sé dónde se atasca quien empieza.', 'En España doy también clases de francés. En Múnich enseñé japonés en la LMU y en la Universidad Técnica.', 'Para un examen de nivel avanzado o un entrenamiento específico de pronunciación, puedo recomendarte un profesor especializado en ello.'] },
    end: '¿Qué idioma quieres hablar?', endP: 'Dime cuál y para qué. Te contesto yo misma, en español.',
    hello: 'Hola, Mariko. Me interesan las clases de francés o alemán.',
    faqH2: 'Preguntas frecuentes',
    items: [['¿Puedo combinarlo con el japonés?', 'Sí. Puedes cambiar de idioma de una clase a otra dentro del mismo plan.'], ['¿Hay clases para niños?', 'Sí. Duran 45 minutos, y cuatro al mes cuestan {kidsMonth}.'], ['¿Necesito un libro?', 'Al principio no. Si sigues, te recomiendo uno para tu nivel.']]
  },
  about: {
    title: 'Mariko Furuya, profesora nativa de japonés: sobre mí',
    desc: 'Mariko Furuya (古屋まり子): licenciada por la Universidad Meiji, más de 15 años de experiencia, coautora de Marugoto Gramática B1-2 de la Fundación Japón, Madrid.',
    h1: 'Hola, soy Mariko Furuya',
    p: ['Soy japonesa y enseño mi lengua. Me licencié en Literatura Japonesa en la Universidad Meiji de Tokio. Después completé una formación de 420 horas para enseñar japonés a extranjeros.',
      'Tengo más de 15 años de experiencia. En Múnich enseñé japonés clásico en la LMU y japonés moderno en la Universidad Técnica.',
      'Hablo japonés, español, inglés, francés, alemán y neerlandés, y un poco de chino mandarín. Conozco el camino de mis alumnos, porque yo también he aprendido lenguas muy lejanas a la mía.',
      'Preparo mis propios materiales y estudio cómo aprender jugando.'],
    works: { h2: 'Publicación', p: ['Coautora de <cite>Marugoto Gramática B1-2</cite>, Fundación Japón, Madrid. Se descarga gratis.'], link: 'Abrir la gramática (PDF)' }
  },
  test: {
    title: 'Prueba de nivel de japonés gratis, en 3 minutos | Mariko Furuya',
    desc: 'Prueba de nivel de japonés online y gratis: hasta 12 preguntas, de kana a N2. Sin registro.',
    h1: '¿Qué nivel de japonés tienes?',
    lead: 'Hasta doce preguntas, tres minutos. Sin registro. La prueba se para sola cuando encuentra tu nivel.',
    start: 'Empezar', q: 'Pregunta {n}', read: '¿Cómo se lee?', gap: '¿Qué falta?', dunno: 'No lo sé', again: 'Repetir la prueba', send: 'Usar mi resultado para pedir una clase', nojs: 'Esta parte necesita JavaScript. También puedes hacerla conmigo en la primera clase.',
    results: [['Empiezas desde cero', 'Buen momento para empezar con los sonidos y los dos silabarios.', 'lessons'], ['Ya lees kana', 'Lo siguiente es formar frases. El nivel N5 está cerca.', 'lessons'], ['Estás en torno al N5', 'Con una clase por semana puedes preparar el N5 o el N4.', 'exam'], ['Estás en torno al N4', 'Puedes preparar el N4 o empezar con el N3.', 'exam'], ['Estás en torno al N3', 'Ya te mueves en la vida diaria. El siguiente paso es el N2.', 'exam'], ['Podrías estar en el N2 o más arriba', 'La prueba no mide más allá. Lo que más te ayudará es hablar, leer y escribir con correcciones.', 'lessons']],
    see: 'Ver las clases', note: 'Es una orientación. No mide cómo hablas. Lo vemos en la primera clase.'
  },
  contact: {
    heads: { company: 'Pide un presupuesto', gift: 'Regala clases de japonés', wait: 'Apúntate a la lista de espera' },
    title: 'Reserva la primera clase de japonés gratis | Mariko Furuya',
    desc: 'Reserva la primera clase de japonés con Mariko Furuya: {firstLessonMinutes} minutos online, gratis. Cuéntame tu objetivo, tu nivel y tus horarios.',
    goal: '¿Qué te interesa?', goals: ['Japonés desde cero', 'Japonés para un viaje', 'Japonés para el Noken (JLPT)', 'Conversar o retomar el japonés', 'Leer literatura japonesa', 'Japonés para mis hijos', 'Japonés para mi empresa o mi centro', 'Otra cosa', 'Japonés para vivir en Japón', 'Un regalo para alguien', 'Otro idioma: francés o alemán'],
    level: 'Nivel', levels: ['ninguno', 'leo kana', 'N5', 'N4', 'N3', 'N2 o más', 'no lo sé'],
    people: 'Somos', peoples: ['una persona', 'dos personas', 'un grupo'], choose: 'Elige',
    tz: 'Zona horaria', explain: 'Idioma de las explicaciones',
    when: 'Me va bien',
    name: 'Nombre', parent: 'Tu nombre (madre, padre o tutor)', email: 'Correo electrónico', message: 'Mensaje', optional: 'opcional', hint: 'Por ejemplo: viajo en abril con mi hermana.',
    any: 'Escribe en el idioma que quieras. El mensaje lleva también un resumen en japonés para mí.',
    consent: 'Usaré estos datos solo para contestarte.', privacy: 'Privacidad',
    submit: 'Enviar', byWa: 'Enviar por WhatsApp', byMail: 'Abrir el borrador del correo', mailNote: ['Pulsa «Enviar» en tu programa de correo.', 'La hora te la confirmo yo misma.'], required: 'Rellena este campo.', badEmail: 'Escribe un correo completo, por ejemplo ana@correo.es.',
    ready: 'Tu mensaje está listo', readyP: 'Si no se ha abierto nada, elige aquí cómo enviarlo.', mail: 'Correo', copy: 'Copiar el mensaje', copied: 'Copiado', edit: 'Cambiar algo',
    sent: 'Mensaje enviado', sentP: 'Te contestaré por correo.', failed: 'El mensaje no ha salido. Elige aquí otra forma de enviarlo.',
    direct: '¿Prefieres escribir sin formulario?', nojs: 'El formulario no funciona en este navegador. Escríbeme por aquí:',
    giftFields: ['Qué quieres regalar', 'Para (nombre en la tarjeta)', 'Tiene que llegar como tarde el', 'De (tu nombre)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Número de personas', 'Para qué necesitáis el japonés', 'Por ejemplo: recibimos visitas de Osaka y les escribimos correos.', 'Para cuándo', 'Nombre y empresa o centro'],
    badDate: 'Elige hoy o un día posterior.',
    /* What happens after the message, when it is for a company or for a waiting list */
    next: {
      company: [['Me escribes', 'Si aún no hay fecha, deja ese campo vacío.'], ['Recibes un presupuesto', 'Te propongo un curso o un taller y te digo el precio total.'], ['Elegimos las fechas', 'Las clases son online. En Valencia también doy talleres presenciales.']],
      wait: [['Me escribes', 'Dime qué nivel tienes y qué horas te van bien.'], ['Se forma el grupo', 'Cuando haya bastantes personas de tu nivel, te escribo con el día y la hora.'], ['Tú decides', 'Entonces me dices sí o no. Estar en la lista no cuesta nada.']]
    },
    hello: 'Hola, Mariko. Quiero aprender japonés.',
    wait: 'Lista de espera', waitHint: 'Por ejemplo: puedo los martes y los jueves por la tarde, desde marzo.',
    companyLead: 'Dime cuántas personas son, qué necesitan hacer en japonés y para cuándo. Te contesto con un formato y un precio total.',
    hellos: { gift: 'Hola, Mariko. Quiero regalar clases de japonés.', companies: 'Hola, Mariko. Me interesan las clases de japonés para una empresa.', kids: 'Hola, Mariko. Me interesan las clases de japonés para niños.' },
    waits: { group: 'Quiero entrar en la lista de espera para un grupo.', club: 'Quiero entrar en la lista de espera del club de lectura.' },
    subject: 'Primera clase de japonés', subjectCompany: 'Japonés para empresa', subjectCourse: 'Curso online para una empresa o un centro',
    ask: ['Pedir un curso online', 'Pedir un taller en Valencia'], alone: 'Prefiero reservar una clase particular',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'El club de lectura es para personas a partir del nivel N2. ¿Prefieres una primera clase gratis?', group: 'Doy clase a niños y adolescentes aparte del grupo. ¿Prefieres una primera clase gratis?' }
  },
  privacy: {
    title: 'Privacidad | Mariko Furuya', desc: 'Qué datos usa esta web y para qué.',
    h1: 'Privacidad', service: 'El formulario pasa por un servicio de Google que me lo traduce al japonés.',
    cal: 'Las reservas pasan por Cal.com, que apunta la hora en mi calendario y te manda la confirmación.',
    pay: 'Si pagas con tarjeta o PayPal, el pago pasa por Stripe o PayPal. Yo no veo los datos de tu tarjeta.',
    firebase: 'La web está en los servidores de Google (Firebase Hosting). Para detectar abusos, Google guarda durante unos meses la dirección IP de quien entra. Google puede tratar datos también en Estados Unidos.',
    items: [['Quién es responsable', 'Mariko Furuya, profesora de japonés, España.'],
      ['Qué datos se usan', 'Solo los que escribes en el formulario. Sirven para contestarte y organizar las clases. Si eliges WhatsApp o Gmail, el mensaje pasa por ese servicio. Para leerlo en japonés puedo usar Google Translate. No doy tus datos a nadie más.'],
      ['Base legal', 'Tu petición y, si empezamos, el contrato de las clases (artículo 6.1.b del RGPD).'],
      ['Cuánto tiempo se guardan', 'Mientras dure la conversación o el curso. Después los borro, salvo lo que la ley obligue a guardar.'],
      ['Cookies', 'Esta web no usa cookies ni mide tus visitas. Si cambias el idioma, el tamaño de la letra o el modo oscuro, tu navegador lo recuerda. Si cambias de idioma mientras escribes, tu navegador guarda tu texto y las horas elegidas en esta pestaña y rellena el formulario una vez. Después de diez minutos, ya no los usa. Las letras y las imágenes se cargan desde la propia web.'],
      ['Alojamiento', 'La web está en GitHub Pages. GitHub puede registrar la dirección IP de quien entra, por seguridad. GitHub y Google pueden tratar datos también en Estados Unidos.'],
      ['Tus derechos', 'Puedes pedirme ver, corregir o borrar tus datos, recibir una copia o limitar su uso. También puedes oponerte a ese uso o reclamar ante la Agencia Española de Protección de Datos.']]
  },
  poster: { h: ['Clases de japonés', 'con Mariko Furuya'], p: ['Profesora nativa desde hace más de 15 años', 'Clases online, también desde cero', 'Para viajar, conversar o aprobar el Noken'], c: 'Primera clase gratis', d: '30 minutos online', size: 33 },
  local: {
    title: 'Clases de japonés en Valencia, con profesora nativa | Mariko Furuya',
    desc: 'Clases y talleres de japonés en Valencia para empresas, colegios y grupos. Clases particulares online con la misma profesora nativa. Primera clase gratis.',
    h1: 'Clases de japonés en Valencia',
    lead: 'Doy talleres y cursos en Valencia para empresas, centros y grupos. Las clases particulares son online.',
    h2: 'Qué puedes elegir',
    p: ['Un taller de media jornada en Valencia sobre lengua, escritura o cortesía en el trabajo.',
      'Un curso online cada semana, para ti o para dos. Ahorras el desplazamiento y eliges la hora entre más días.',
      '¿Te has quedado sin plaza en la Escuela Oficial de Idiomas? Puedes empezar online cualquier semana.',
      'El examen Noken también se celebra en Valencia. <a href="../examen-noken-jlpt/">Así se prepara.</a>',
      'Una clase en persona, si me lo pides. Escríbeme y lo vemos.'],
    price: 'Taller en Valencia, desde {workshopFrom}. Clases online, {oneMonth} al mes.'
  },
  kana: {
    title: 'Tabla de hiragana y katakana para imprimir | Mariko Furuya',
    desc: 'Tabla de hiragana y katakana con pronunciación, para imprimir gratis. Tapa las lecturas con la lámina roja, escucha cada signo y repasa.',
    h1: 'Tabla de hiragana y katakana',
    lead: 'Son los 46 signos básicos de cada silabario, con su lectura en rojo. Puedes imprimir la tabla gratis.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Tapa el rojo con la lámina y di cada lectura. Si tu dispositivo tiene voz japonesa, toca un signo para oírlo.',
    print: 'Imprimir la tabla', link: 'Leer tu primera palabra',
    h2: 'Cómo aprenderlos',
    p: ['Empieza por una fila al día: a, i, u, e, o. Escribe cada signo cinco veces y di su sonido en voz alta.',
      'El hiragana sirve para las palabras japonesas y la gramática. El katakana sirve para palabras de otras lenguas, como <span lang="ja">ラーメン</span>.',
      'Dos rayitas cambian el sonido: <span lang="ja">か</span> (ka) pasa a <span lang="ja">が</span> (ga). Un círculo convierte <span lang="ja">は</span> (ha) en <span lang="ja">ぱ</span> (pa).']
  },
  notFound: { title: 'Página no encontrada', h1: 'Esta página no existe', kana: 'ありません', romaji: 'arimasen', meaning: 'no hay', link: 'Ir al inicio' },
  gift: {
    title: 'Regalar clases de japonés: tarjeta regalo desde {one} | Mariko Furuya',
    desc: 'Regala clases de japonés online: una clase, un mes entero o seis clases antes de un viaje a Japón. La tarjeta llega en PDF con el nombre en japonés.',
    h1: 'Regala clases de japonés',
    lead: 'Para alguien que viaja a Japón, lee manga o siempre ha querido aprender. Te mando una tarjeta en PDF con su nombre en japonés.',
    cta: 'Pedir una tarjeta',
    card: {
      top: 'Tarjeta regalo',
      to: 'Para {x}',
      by: 'De parte de {x}',
      until: 'Válida hasta el {x}',
      whats: ['Una clase de japonés', 'Un mes de clases de japonés', 'Japonés para viajar, seis clases', 'Japonés para viajar, seis clases para dos'],
      sample: ['Lucía', 'ルシア', 'Marta'], example: 'Ejemplo'
    },
    rowsH2: 'Qué puedes regalar',
    rows: [
      ['Una clase', '60 minutos online', '{one}'],
      ['Un mes', '4 clases de 60 minutos', '{oneMonth}'],
      ['Japón en seis clases', '6 clases antes de un viaje, para una persona', '{oneTrip}'],
      ['Japón en seis clases, para dos', '6 clases para una pareja o dos amigos', '{twoTrip}']
    ],
    stepsH2: 'Cómo funciona',
    steps: [
      ['Me escribes', 'Dime para quién es y qué quieres regalar.'],
      ['Recibes la tarjeta', 'Después del pago te la mando por WhatsApp o por correo. La puedes imprimir o reenviar.'],
      ['Elige cuándo empezar', 'Quien la recibe me escribe y elige la hora. La tarjeta vale tres años.']
    ],
    items: [
      ['¿Y si no sabe nada de japonés?', 'Empezamos de cero. No hace falta preparar nada.'],
      ['¿Llega a tiempo?', 'La tarjeta es un PDF, así que no depende del correo postal. Escríbeme aunque falte poco.'],
      ['¿Y si vive en otro país?', 'Las clases son online. Puede hacerlas desde cualquier país.']
    ],
    end: '¿Para quién es el regalo?',
    endP: 'Dime su nombre y para qué día lo necesitas. Te contesto yo misma.'
  },
  kids: {
    title: 'Clases de japonés para niños y adolescentes, online | Mariko Furuya',
    desc: 'Clases de japonés online para niños y adolescentes con profesora nativa: 45 minutos a la semana, {kidsMonth} al mes. También para familias con raíces japonesas.',
    h1: 'Japonés para niños y adolescentes',
    lead: 'Una clase de 45 minutos cada semana, desde casa y siempre con la misma profesora. También he enseñado en colegios internacionales.',
    price: 'Cuatro clases al mes: {kidsMonth}. Dos hermanos juntos: {kidsTwo}.',
    alt: 'La primera clase dura {firstLessonMinutes} minutos y es gratis.',
    who: {
      h2: 'Para quién es',
      items: [
        ['Familias con raíces japonesas', 'Para hablar con los abuelos, leer cuentos y escribir los primeros kanji.'],
        ['Fans del anime y del manga', 'Empezamos por una viñeta o una frase que ya conocen. De ahí sale la gramática.'],
        ['Familias que se mudan a Japón', 'Ensayamos el primer día de colegio: presentarse, pedir ayuda y hacer amigos.']
      ]
    },
    how: {
      h2: 'Cómo es una clase',
      p: [
        'Hablamos, jugamos y escribimos. Los primeros signos llegan con palabras que ya conocen, como <span lang="ja">すし</span> (sushi).',
        'Preparo mis propios materiales. Un adulto puede quedarse cerca, sobre todo al principio.'
      ]
    },
    faqH2: 'Preguntas de los padres',
    items: [
      ['¿Desde qué edad?', 'A partir de los 7 años, cuando ya leen en su propia lengua. Si es más pequeño, lo probamos en la primera clase.'],
      ['¿En qué idioma explicas?', 'En español, inglés, francés, alemán, neerlandés o japonés.'],
      ['¿Y si no le gusta?', 'La primera clase es gratis. Después podéis dejarlo al final de cada mes.']
    ],
    study: {
      q: 'Ya conocéis esta palabra. Se come.',
      cells: [['す', 'su'], ['し', 'shi']],
      pic: 'sushi',
      word: 'sushi',
      note: 'Mirad los dos signos y moved la lámina roja.',
      done: 'Sushi. Acabáis de leer juntos la primera palabra.'
    }
  },
  live: {
    title: 'Japonés para vivir y trabajar en Japón: 12 clases | Mariko Furuya',
    desc: 'Curso online de japonés antes de mudarte a Japón: 12 clases sobre piso, ayuntamiento, banco, médico y trabajo. Con profesora nativa, {oneLive}.',
    h1: 'Japonés para vivir en Japón',
    lead: 'Doce clases antes de mudarte para estudiar, trabajar o acompañar a tu pareja. Ensayamos las conversaciones de las primeras semanas.',
    price: 'Doce clases de 60 minutos: {oneLive} para una persona, {twoLive} para dos.',
    alt: 'Con una clase por semana, empieza tres meses antes de salir.',
    phrases: {
      h2: 'Cuatro frases para la primera semana',
      p: 'Tapa el rojo con la lámina e intenta decirlas.',
      rows: [
        ['お世話になります', 'osewa ni narimasu', 'Gracias de antemano. Se dice al conocer a un vecino o al casero.'],
        ['引っ越してきました', 'hikkoshite kimashita', 'Acabo de mudarme aquí.'],
        ['転入届を出したいです', 'tennyū todoke o dashitai desu', 'Quiero registrar mi dirección. Se dice en el ayuntamiento.'],
        ['ゆっくり話してください', 'yukkuri hanashite kudasai', 'Hable despacio, por favor.']
      ]
    },
    plan: {
      h2: 'Las doce clases',
      items: [
        'Presentarte a los vecinos y a los compañeros',
        'Buscar piso y hablar con la inmobiliaria',
        'Luz, agua, internet y teléfono',
        'El ayuntamiento y tu dirección',
        'La cuenta en el banco',
        'Compras, basura y reciclaje',
        'Médico, síntomas y farmacia',
        'Trenes, abonos y objetos perdidos',
        'El primer día de trabajo o de clase',
        'Correos y llamadas',
        'Invitaciones, regalos y planes',
        'Terremotos, emergencias y ayuda'
      ]
    },
    after: 'También para quien se va con un visado Working Holiday, una beca o un contrato. Si paga tu empresa, te preparo un presupuesto.',
    link: 'Japonés para empresas'
  },
  names: {
    title: 'Tu nombre en japonés, en katakana | Mariko Furuya',
    desc: 'Escribe tu nombre y míralo en katakana, con la lectura de cada signo. Con una lista de nombres frecuentes y una imagen para guardar. Gratis y sin registro.',
    h1: 'Tu nombre en japonés',
    lead: 'Escríbelo y lo verás en katakana, los signos que se usan en Japón para los nombres de otras lenguas.',
    label: 'Tu nombre',
    go: 'Ver en japonés',
    me: 'Soy {x}.',
    sample: 'Lucía',
    save: 'Guardar como imagen',
    rule: 'Esta forma sale del sonido del nombre en español. Escríbeme y te la confirmo.',
    none: 'Este nombre no está en la lista. Escríbeme y te digo cómo se escribe.',
    ask: 'Preguntar por WhatsApp', askMail: 'Preguntar por correo',
    hello: 'Hola, Mariko. ¿Cómo se escribe mi nombre en japonés? Me llamo {x}.',
    next: 'En la primera clase te presentas con tu nombre. Dura {firstLessonMinutes} minutos y es gratis.',
    how: 'Cómo funciona',
    p: [
      'El katakana escribe sonidos. Lucía tiene tres: ru, shi, a.',
      'En japonés, casi siempre hay una vocal después de la consonante. Marta pasa a ser ma, ru, ta.',
      'La jota se escribe con los signos de ha, hi, hu, he, ho. Por eso Javier es <span lang="ja">ハビエル</span> (Habieru).',
      'La ele y la erre comparten signos. Lola (<span lang="ja">ロラ</span>) y Rocío (<span lang="ja">ロシオ</span>) empiezan igual.'
    ],
    list: 'Nombres frecuentes en katakana',
    note: 'Es la forma más habitual. Algunos nombres tienen más de una.'
  },
  book: {
    h1: 'Reserva tu clase gratis', pick: 'Elige una hora', hint: 'Marca hasta tres horas. Te confirmo una por mensaje.',
    zone: 'Horas en {x}', change: 'Cambiar la zona horaria', none: '¿Ninguna te va bien? Escribe en el mensaje cuándo puedes.', remove: 'Quitar',
    live: 'La hora queda reservada al momento.', loading: 'Buscando horas libres…', go: 'Reservar la clase', done: 'Clase reservada',
    doneP: 'Te llega un correo con el enlace de la videollamada. Desde ahí puedes cambiar o cancelar la hora.', taken: 'Esa hora se acaba de ocupar. Elige otra.'
  },
  pay: {
    title: 'Pagar las clases | Mariko Furuya',
    desc: 'Página para pagar las clases de japonés con Mariko Furuya.',
    h1: 'Pagar', lead: 'Elige lo que hemos acordado.', first: ['¿Todavía no hemos hablado?', 'Reserva la clase gratis'],
    what: 'Qué pagas', other: 'Otro importe', amount: 'Importe en euros', badAmount: 'Escribe el importe así: 85 o 85,50.', badLink: 'No he podido reconocer este enlace de pago. Elige tu clase y comprueba el total.', month: '{x} al mes', total: 'Total',
    card: 'Pagar con tarjeta', cardP: 'Se abre la página segura de Stripe. Según tu país, también puedes pagar con Bizum, Apple Pay o Google Pay. Yo no veo los datos de tu tarjeta.',
    renew: 'El plan se cobra cada mes hasta que lo dejes.', once: 'El importe ya está puesto y no hay renovación automática.', paypal: 'Pagar con PayPal', bizum: 'Bizum (España): {x}',
    plan: 'Plan semanal', by: { card: 'tarjeta', bizum: 'Bizum', transfer: 'transferencia', paypal: 'PayPal' },
    askP: 'Puedes pagar por {byMessage}. Pídeme los datos y te los mando por mensaje.', askWa: 'Pedir los datos por WhatsApp', askMail: 'Pedir los datos por correo',
    hello: 'Hola, Mariko. Quiero pagar: {x}. ¿Me mandas los datos?',
    stopH2: 'Dejar el plan o desistir', stopP: 'Puedes dejar el plan al final de cada mes. En los primeros 14 días puedes desistir del contrato. Entonces pagas una cuarta parte del precio mensual por cada clase que hemos hecho.', stopEx: 'Después de una clase de tu plan de {oneMonth}, pagas {perLesson}. Te devuelvo los otros {refund}.',
    withdrawH2: 'Desistir del contrato', withdrawP: 'En los primeros 14 días puedes desistir del contrato. Entonces pagas solo las clases que hemos hecho.',
    stopWhat: 'Quiero', stops: ['dejar el plan al final del mes', 'desistir del contrato'], stopHello: 'Hola, Mariko. Soy {n}. Quiero {x}.',
    stopWa: 'Confirmar por WhatsApp', stopMail: 'Confirmar por correo', portal: 'Ver o cancelar el cobro mensual'
  }
};
