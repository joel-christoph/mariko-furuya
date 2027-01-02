/* Valencian. The spelling is the one that readers in Catalonia know too. */
export default {
  code: 'ca', name: 'Valencià / Català', og: 'ca_ES',
  slugs: { home: '', lessons: 'classes', trip: 'japones-per-a-viatjar', exam: 'examen-noken-jlpt', companies: 'empreses', mini: 'miniclasse', test: 'prova-de-nivell', about: 'sobre-mariko', contact: 'contacte', privacy: 'privacitat', languages: 'classes-de-frances-i-alemany', local: 'classes-de-japones-valencia', kana: 'taula-hiragana-katakana', gift: 'regalar-classes-de-japones', kids: 'japones-per-a-infants', live: 'japones-per-a-viure-al-japo', names: 'el-teu-nom-en-japones', pay: 'pagar' },
  ui: {
    skip: 'Ves al contingut', menu: 'Menú', language: 'Idioma', newTab: 'en una pestanya nova', together: 'Proveu una classe junts', more: 'Més pàgines', source: 'Font',
    place: 'En línia a tot el món, en persona a petició', here: 'Aquesta web en valencià / català',
    size: 'Mida de la lletra', smaller: 'Lletra més petita', larger: 'Lletra més gran', dark: 'Mode fosc', light: 'Mode clar',
    nav: { lessons: 'Classes i preus', mini: 'Miniclasse', about: 'Sobre mi', companies: 'Empreses' },
    cta: 'Primera classe gratuïta', ctaLong: 'Reserva {firstLessonMinutes} minuts gratis', tryMini: 'Prova 5 minuts de classe', speaks: 'Faig classe en castellà, anglès, francès, alemany, neerlandès i japonès.', prices: 'Infants, grups i empreses',
    sheetGrip: 'Mou la làmina roja', sheetName: 'Làmina roja', sheetOn: 'Les solucions estan tapades', sheetOff: 'Les solucions són visibles', sheetCover: 'Tapa el roig', sheetUncover: 'Destapa el roig',
    listen: 'Escolta', voice: 'La veu és l’automàtica del teu dispositiu.', noVoice: 'El teu dispositiu no té veu japonesa. A la primera classe m’escoltaràs a mi.'
  },
  foot: { lessons: 'Classes i preus', trip: 'Japonès per a viatjar', exam: 'Examen Noken (JLPT)', companies: 'Empreses i centres', local: 'Classes a València', kana: 'Taula de hiragana i katakana', mini: 'Miniclasse', test: 'Prova de nivell', about: 'Sobre mi', contact: 'Contacte', privacy: 'Privacitat', languages: 'Francès i alemany', gift: 'Regalar classes', kids: 'Infants i adolescents', live: 'Viure al Japó', names: 'El teu nom en japonès', pay: 'Pagar' },
  home: {
    title: 'Classes de japonès en línia amb professora nativa | Mariko Furuya',
    desc: 'Classes de japonès amb professora nativa, coautora de Marugoto Gramática B1-2. Per a una o dues persones, viatges i Noken. Primera classe gratuïta.',
    h1: 'Parla japonès des de la primera classe',
    lead: 'Soc Mariko, professora nativa de japonès amb més de 15 anys d’experiència. Digues-me alguna cosa que t’agradaria dir i la practiquem a classe.',
    after: 'Una classe individual costa {one}. Quatre classes al mes, {oneMonth}.', afterLink: 'Preus per a dos i per a grups',
    proof: ['{rating} de 5 en {count} opinions d’alumnes', 'Coautora de <cite>Marugoto Gramática B1-2</cite>, Fundació Japó, Madrid'],
    study: {
      q: 'Ja coneixes aquesta paraula. Què diu?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'caqui',
      note: 'Al Japó, molts llibres d’estudi porten les solucions en roig. Amb una làmina roja damunt, el roig desapareix. Així es repassa.',
      done: 'Caqui. Acabes de llegir en japonès per primera vegada.', doneCta: 'Continua amb la miniclasse'
    },
    goals: {
      h2: 'Per a què vols aprendre japonès?',
      items: [
        ['tea', 590, 435, 'Per a parlar i llegir', 'Comences de zero o reprens el que ja sabies. Parlem de com t’ha anat la setmana, en japonès, i d’aquí ve la gramàtica. Més endavant llegim contes.', 'Com són les classes', 'lessons'],
        ['torii', 610, 450, 'Per a viatjar al Japó', 'Porta l’itinerari i assagem com comprar un bitllet, reservar una taula i entendre la resposta.', 'El Japó en sis classes', 'trip'],
        ['brush', 570, 452, 'Per a aprovar el Noken (JLPT)', 'Treballem amb preguntes com les de l’examen. Aprens a veure quina pista descarta cada resposta.', 'Prepara l’examen', 'exam']
      ],
      also: 'També faig classe a [parelles i amics](lessons), a [grups reduïts](lessons#group), a [infants i adolescents](kids), a qui [es muda al Japó](live) i a [empreses](companies). Faig, a més, classes de [francès i alemany](languages). És per a una altra persona? [Regala classes](gift).'
    },
    me: {
      h2: 'Hola, soc Mariko',
      p: ['Vaig estudiar Literatura Japonesa a la Universitat Meiji de Tòquio. Ara visc a Espanya.',
        'A la universitat, a Munic, els meus alumnes escrivien en japonès sobre restaurants que coneixien. Es recorda millor com es diu «estava boníssim» quan penses en el plat.',
        'A classe parlem japonès des del primer dia. Si alguna cosa no s’entén, te la puc explicar en castellà.'],
      list: [['Soc coautora de <cite>Marugoto Gramática B1-2</cite>, la gramàtica en castellà de la Fundació Japó', 'marugoto'],
        ['He ensenyat a la LMU i a la Universitat Tècnica de Munic', null],
        ['Vaig completar una formació de 420 hores per a ensenyar japonès a estrangers', null]],
      link: 'Més sobre mi'
    },
    reviews: {
      h2: 'Què diuen els meus alumnes',
      quote: '«Amb les seues classes, els progressos no es fan esperar.»', by: 'Opinió publicada a Tusclasesparticulares. Traduïda del francès.',
      p: 'També destaquen la paciència, les classes pràctiques i que parlem japonès des del principi.',
      line: '{rating} de 5 en {count} opinions'
    }
  },
  prices: {
    h2: 'Preus',
    head: ['Classe', '1 persona', '2 persones'], each: '{x} per classe', pp: '{x} per persona', both: '{x} per persona i classe',
    rows: [['Cada setmana, a la teua hora', '4 classes de 60 minuts al mes', '{oneMonth}', '{twoMonth}'],
      ['Una classe solta', '60 minuts', '{one}', '{two}'],
      ['El Japó en sis classes', '6 classes de 60 minuts abans del viatge', '{oneTrip}', '{twoTrip}'],
      ['Viure al Japó, dotze classes', '12 classes de 60 minuts abans de mudar-te', '{oneLive}', '{twoLive}']],
    more: [['group', 'Grup de 3 a 6.', '4 classes de 60 minuts al mes. Preu per persona.', '{groupMonth}', 'Llista d’espera', 'contact?wait=group'],
      ['club', 'Club de lectura en japonès, des d’N2.', 'Una vegada al mes, 90 minuts, de 4 a 8 persones. Preu per persona.', '{readingClub}', 'Llista d’espera', 'contact?wait=club'],
      ['kids', 'Infants i adolescents.', '4 classes de 45 minuts al mes.', '{kidsMonth}', 'Classes per a infants', 'kids'],
      ['languages', 'Francès i alemany.', '4 classes de 60 minuts al mes, explicades en castellà.', '{oneMonth}', 'Classes de francès i alemany', 'languages'],
      ['company', 'Empreses i centres.', '60 minuts en línia, fins a 6 persones.', 'des de {companyFrom}', 'Demana un pressupost', 'companies'],
      ['workshop', 'Taller a València.', 'Mitja jornada per a empreses, escoles i associacions.', 'des de {workshopFrom}', 'Demana un pressupost', 'contact?goal=6'],
      ['gift', 'Targeta regal.', 'Una classe, un mes o un curs. Val tres anys.', 'des de {one}', 'Regalar classes', 'gift']],
    next: 'Pròxim grup: {level}, {date}, {time} (hora d’Espanya). Places: {places}.', zero: 'des de zero',
    note: 'Preus de {year} per a alumnes nous. Pots cancel·lar una classe gratis fins a 24 hores abans i deixar el pla al final de cada mes.',
    fx: 'Es paga en euros. L’import en la teua moneda és aproximat.'
  },
  terms: { fifthTwo: 'Per a dues persones costa {x}.', makeUp: 'Si cancel·les a temps, passem la classe a un altre dia dins dels {x} dies següents.' },
  faqs: {
    h2: 'Preguntes freqüents',
    items: [
      ['Puc començar sense saber llegir japonès?', 'Sí. Comencem amb una presentació senzilla. Els primers signes arriben amb les paraules que ja fas servir.'],
      ['En quin idioma són les explicacions?', 'Practiquem en japonès. Les explicacions poden ser en castellà, anglès, francès, alemany o neerlandès.'],
      ['Puc fer classe des d’un altre país?', 'Sí, des de qualsevol país. El formulari em mostra les teues hores en l’hora d’Espanya. El preu és el mateix a tot arreu.'],
      ['Com es paga?', 'Per {by}. El pla es paga en començar el mes. La primera classe és gratuïta.'],
      ['I si el mes té cinc setmanes?', 'El pla inclou quatre classes. La cinquena setmana descanses o afegeixes una classe per {perLesson}.{fifthTwo}'],
      ['Què cal per a una classe en línia?', 'Un ordinador o una tauleta amb càmera, connexió a internet i una llibreta.'],
      ['Hi ha una edat màxima?', 'No. Els meus alumnes han tingut entre 12 i 93 anys.'],
      ['I si he de cancel·lar una classe?', 'Cancel·lar és gratuït fins a 24 hores abans. Si avises més tard, pagues la meitat.{makeUp}'],
      ['Amb quin llibre treballem?', 'Depèn del teu nivell i del teu objectiu. Conec per dins el mètode <cite>Marugoto</cite>, perquè soc coautora de la gramàtica en castellà per al nivell B1-2.'],
      ['Som dos i no tenim el mateix nivell. Podem fer classe junts?', 'Si la diferència és petita, sí. Ho veiem a la primera classe.']
    ]
  },
  steps: [['一', 'ichi', 'M’escrius', 'Digues-me què vols aconseguir i quines hores et van bé.'],
    ['二', 'ni', 'Fem la primera classe', 'És en línia, dura {firstLessonMinutes} minuts i és gratuïta.'],
    ['三', 'san', 'Reps un pla', 'Et proposaré què treballar i a quina hora. Tu decideixes.']],
  talk: { h2: 'Què t’agradaria dir en japonès?', p: 'Digues-me el teu objectiu. Et respondré jo mateixa, en castellà.' },
  lessons: {
    title: 'Classes de japonès en línia: preus i formats | Mariko Furuya',
    desc: 'Preus de les classes de japonès, des de {perLesson} per classe. Per a una o dues persones, viatge al Japó, Noken, infants i empreses. Primera classe gratuïta.',
    h1: 'Classes i preus',
    lead: 'Les classes són en línia, des de qualsevol país. També en puc fer en persona a Espanya, si m’ho demanes.',
    paths: {
      h2: 'Què pots aconseguir',
      items: [
        ['Conversar', 'Dir què has fet el cap de setmana, preguntar el mateix i entendre la resposta.', '', ''],
        ['Llegir', 'Passar d’un diàleg curt a un conte japonès. Vaig estudiar literatura i he ensenyat japonès clàssic a la universitat.', '', ''],
        ['Viatjar', 'Demanar, preguntar pel tren i llegir els cartells que més es repeteixen.', 'Japonès per al viatge', 'trip'],
        ['Viure al Japó', 'Pis, ajuntament, metge i treball.', 'Dotze classes abans de mudar-te', 'live'],
        ['Aprovar el Noken (JLPT)', 'Practicar les tres parts amb preguntes com les de l’examen.', 'Prepara l’examen', 'exam'],
        ['Mantenir el japonès en família', 'Que els teus fills parlen, lligen i escriguen la llengua de casa.', 'Classes per a infants', 'kids']
      ]
    },
    method: {
      h2: 'Com és una classe',
      p: ['Parlem japonès des del primer dia. Si alguna cosa no s’entén, te la puc explicar en castellà.',
        'Reps corregits els exercicis i les redaccions. Practiquem la pronunciació. Per als dies sense classe, et recomanaré lectures i aplicacions.',
        'Els materials són propis. També aprenem jugant.']
    },
    rules: { h2: 'Canvis i cancel·lacions', p: ['Cancel·lar és gratuït fins a 24 hores abans. Si avises més tard, pagues la meitat de la classe.{makeUp}', 'El pla setmanal es paga en començar el mes i inclou quatre classes. Si hi ha una cinquena setmana, descanses o afegeixes una classe per {perLesson}.{fifthTwo} Pots deixar el pla quan acabe el mes.', 'En els primers 14 dies pots deixar el pla. Cada classe que hem fet compta aleshores com una quarta part del preu mensual. Després d’una classe del pla de {oneMonth} pagues {perLesson} i et torne {refund}.'] }
  },
  trip: {
    title: 'Japonès per a viatjar al Japó: curs de 6 classes | Mariko Furuya',
    desc: 'Curs en línia de japonès per al viatge al Japó: 6 classes per a una o dues persones amb professora nativa. Aprèn a demanar, preguntar i llegir cartells.',
    h1: 'Japonès per al viatge',
    lead: 'Sis classes abans de marxar. Practiquem el que es diu ara al Japó. Al final sabràs demanar en un restaurant, preguntar pel tren i llegir els cartells que més es repeteixen.',
    price: 'Sis classes de 60 minuts: {oneTrip} per a una persona, {twoTrip} per a dues.', alt: 'Comences quan vols. Si viatges amb algú, practiqueu junts.', print: 'Imprimeix les frases',
    phrases: {
      h2: 'Dotze frases que faràs servir', p: 'Llegeix-les una vegada. Després tapa el roig amb la làmina i intenta dir-les.',
      rows: [['すみません', 'sumimasen', 'Perdone. Serveix per a cridar algú o demanar pas.'],
        ['ふたりです', 'futari desu', 'Som dos. Es diu en entrar en un restaurant.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'Què em recomana?'],
        ['これをください', 'kore o kudasai', 'Això, per favor.'],
        ['だいじょうぶです', 'daijōbu desu', 'Està bé, gràcies. No cal.'],
        ['おかいけいおねがいします', 'okaikei onegai shimasu', 'El compte, per favor.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Gràcies pel menjar. Es diu en marxar.'],
        ['いくらですか', 'ikura desu ka', 'Quant costa?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Es pot pagar amb targeta?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'On és el lavabo?'],
        ['きょうとにいきますか', 'Kyōto ni ikimasu ka', 'Va a Kyoto? Pregunta-ho a l’andana.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Una altra vegada, per favor.']]
    },
    plan: {
      h2: 'Les sis classes',
      items: ['Saludar, presentar-te i donar les gràcies', 'Llegir la carta i demanar', 'Trens, andanes i direccions', 'Botigues, talles i preus', 'Hotel, ryokan i banys termals', 'Farmàcia, objectes perduts i ajuda']
    }
  },
  exam: {
    title: 'Preparar el Noken (JLPT) en línia, del N5 al N1 | Mariko Furuya',
    desc: 'Preparació en línia de l’examen Noken (JLPT) amb professora nativa: gramàtica, kanji, lectura i àudio. Classes setmanals per a una o dues persones.',
    h1: 'Preparar l’examen Noken (JLPT)',
    lead: 'El JLPT és l’examen oficial de japonès més conegut. A Espanya es diu Noken. Segons la ciutat, es fa al juliol, al desembre o tots dos mesos.',
    price: '{oneMonth} al mes, quatre classes de 60 minuts. Per a dues persones, {twoMonth}.', alt: 'Digues-me el teu nivell i la data de l’examen. Et proposaré un calendari fins a aquell dia.',
    levels: {
      h2: 'Què demana cada nivell', head: ['Nivell', 'El que entens'],
      rows: [['N5', 'Frases bàsiques i textos molt curts.'], ['N4', 'Converses lentes i textos senzills de la vida diària.'], ['N3', 'Situacions quotidianes a velocitat quasi normal i titulars de premsa.'], ['N2', 'Articles escrits de manera entenedora, converses i notícies.'], ['N1', 'Textos complexos, conferències i notícies a velocitat normal.']],
      after: 'No saps quin és el teu?', link: 'Fes la prova de nivell'
    },
    work: {
      h2: 'Com es prepara',
      p: ['L’examen té tres parts: vocabulari i gramàtica, lectura, comprensió oral. Cada classe treballa les tres amb exercicis del mateix tipus.',
        'L’examen no avalua si parles o escrius. A classe sí que parlem, perquè després ho necessitaràs.'],
      link: 'Web oficial del JLPT', jpf: 'Exàmens de japonès de la Fundació Japó'
    }
  },
  mini: {
    title: 'Miniclasse de japonès gratuïta, en 5 minuts | Mariko Furuya',
    desc: 'Japonès en cinc minuts: llegeix una paraula, digues com estava el ramen i agafa el tren correcte. Gratis i sense registre.',
    h1: 'Una miniclasse de japonès',
    lead: 'Llegeix una paraula, digues com estava el ramen i agafa el tren correcte. Són cinc minuts, sense registre.',
    read: { h2: 'Llegeix', p: 'És un plat que coneixes. Mira els signes, pensa i mou la làmina.', long: 'allarga', note: 'Aquests signes es diuen katakana. Serveixen per a paraules que venen d’altres llengües.', done: 'Rāmen. La ratlla allarga la vocal anterior.' },
    taste: { h2: 'Digues com estava', p: 'Ahir vas sopar ramen a Tòquio. Ara et pregunten com estava. Tria una frase i mira com canvia el final.' },
    say: [['Estava boníssim', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> vol dir «boníssim». Per a parlar d’ahir, l’última <b lang="ja">い</b> es converteix en <b lang="ja">かった</b>.'],
      ['Era picant', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> vol dir «picant». El final canvia igual que abans.'],
      ['No era picant', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Per a dir que no, l’última <b lang="ja">い</b> es converteix en <b lang="ja">くなかった</b>.'],
      ['No estava bo', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'És el mateix final que en «no era picant». Ja pots dir què t’ha semblat un plat.']],
    train: { h2: 'Agafa el tren', p: 'Estàs a l’andana. Preguntes si aquest tren va a Kyoto.', you: 'Tu', staff: 'Personal de l’estació', q: 'Què fas?', opts: ['Pujar a aquest tren', 'Esperar el següent'], right: 'Això mateix. <b lang="ja">いいえ</b> és «no». <b lang="ja">次の電車</b> és «el tren següent».', wrong: 'Aquest tren no va a Kyoto. La resposta comença amb <b lang="ja">いいえ</b>, que vol dir «no». Torna a provar.' },
    test: { h2: 'Comprova', p: 'Són quatre preguntes. Si en falles una, tornes al pas on s’explica.' },
    start: 'Comença',
    check: [['Com es llegeix?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['«Estava boníssim»', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['«No era picant»', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Què vol dir?', '次の電車', ['el tren següent', 'aquest tren', 'l’últim tren', 'el tren de Kyoto'], 3]],
    ok: 'Això mateix!', no: 'Quasi. La resposta és:', back: 'Repassa el pas {n}', done: 'Has llegit, has opinat i has agafat el tren en japonès.', doneP: 'A la primera classe ho diem en veu alta. És gratuïta i dura {firstLessonMinutes} minuts.', again: 'Repeteix les preguntes', next: 'Següent'
  },
  words: {
    h2: 'Paraules que ja han fet el viatge', p: 'El japonès i les llengües d’Europa comparteixen paraules des de fa segles. Tapa el roig i mira quantes en reconeixes.',
    a: 'Del japonès cap ací', b: 'D’Europa al japonès',
    rowsA: [['着物', 'kimono', 'quimono'], ['刀', 'katana', 'catana'], ['津波', 'tsunami', '«ona de port»']],
    rowsB: [['パン', 'pan', 'pa, del portuguès <i lang="pt">pão</i>'], ['カルタ', 'karuta', 'carta, la de la baralla'], ['カステラ', 'kasutera', 'Castella: així en diuen d’un pa de pessic']]
  },
  companies: {
    title: 'Japonès per a empreses i centres: formació en línia | Mariko Furuya',
    desc: 'Japonès per a empreses, universitats i escoles. Grups en línia de fins a 6 persones i tallers a València. Més de 15 anys d’experiència.',
    h1: 'Japonès per a empreses',
    lead: 'Faig classe a equips que treballen amb el Japó. Les classes són en línia, per a un màxim de sis persones. A València faig tallers de mitja jornada.',
    price: 'Des de {companyFrom} per classe en línia de 60 minuts, fins a 6 persones', alt: 'Taller de mitja jornada a València, des de {workshopFrom}.', cta: 'Demana un pressupost', sheet: 'Una pàgina per a reenviar (PDF)',
    phrases: {
      h2: 'Quatre frases que canvien una reunió', p: 'Tapa el roig. Sap el teu equip què volen dir?',
      rows: [['はじめまして', 'hajimemashite', 'Encantat. Es diu en donar la targeta, amb les dues mans.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Gràcies per la col·laboració. Obri quasi tots els correus de faena.'],
        ['検討いたします', 'kentō itashimasu', 'Ho estudiarem. Sovint és un no dit amb educació.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'Un moment, per favor.']]
    },
    use: {
      h2: 'Per a què serveix',
      items: [['Rebre visites', 'Salutació, presentació i intercanvi de targetes.'], ['Escriure i telefonar', 'Fórmules fixes de correu i telèfon.'], ['Viatjar o traslladar-se', 'Preparació de la persona que se’n va al Japó i de la família.'], ['Revisar textos', 'Correus, presentacions i webs en japonès. Des de {textHour} per hora. Sabràs el preu total abans de començar.']]
    },
    proof: { h2: 'Experiència', p: ['He ensenyat a la LMU i a la Universitat Tècnica de Munic. Les explicacions són en castellà, anglès, francès o alemany, segons l’equip.'] },
    schools: { h2: 'Escoles, biblioteques i associacions', p: ['També prepare tallers d’una sessió sobre escriptura i llengua japonesa, en línia o a València. Digues-me l’edat del grup i la data.'] },
    end: 'Quants sou i què heu de fer en japonès?', endP: 'Amb aquestes dues dades i una data puc fer-te un pressupost.'
  },
  languages: {
    title: 'Classes de francès i alemany en línia, des de zero | Mariko Furuya',
    desc: 'Classes particulars de francès i d’alemany per videotrucada, explicades en castellà. Des de zero fins a la conversa de cada dia. Primera classe gratuïta.',
    h1: 'Classes de francès i alemany',
    lead: 'Classes de francès o d’alemany explicades en castellà, des de zero fins a la conversa de cada dia. Són en línia.',
    price: '{oneMonth} al mes, quatre classes de 60 minuts. Per a dues persones, {twoMonth}.', alt: 'La primera classe dura {firstLessonMinutes} minuts i és gratuïta.',
    who: { h2: 'Per a qui són', items: [['Te’n vas a treballar o a estudiar fora', 'Preparem l’entrevista, el pis, el banc i el metge amb els teus propis casos.'], ['Tens parella o família que parla una altra llengua', 'Assagem les converses que tindràs amb ells a casa i per telèfon.'], ['Ho vas estudiar fa anys', 'Veiem què recordes i comencem a parlar des d’ací.']] },
    how: { h2: 'Qui t’ensenya', p: ['Soc japonesa. Vaig aprendre francès i alemany des de zero, com tu. Sé on s’encalla qui comença.', 'A Espanya faig també classes de francès. A Munic vaig ensenyar japonès a la LMU i a la Universitat Tècnica.', 'Per a un examen de nivell avançat o un entrenament específic de pronunciació, et puc recomanar un professor especialitzat en això.'] },
    end: 'Quin idioma vols parlar?', endP: 'Digues-me quin i per a què. Et respondré jo mateixa, en castellà.',
    hello: 'Hola, Mariko. M’interessen les classes de francès o alemany.',
    faqH2: 'Preguntes freqüents',
    items: [['Ho puc combinar amb el japonès?', 'Sí. Pots canviar d’idioma d’una classe a l’altra dins del mateix pla.'], ['Hi ha classes per a infants?', 'Sí. Duren 45 minuts, i quatre al mes costen {kidsMonth}.'], ['Cal un llibre?', 'Al principi no. Si continues, te’n recomanaré un per al teu nivell.']]
  },
  about: {
    title: 'Mariko Furuya, professora nativa de japonès: sobre mi',
    desc: 'Mariko Furuya (古屋まり子): llicenciada per la Universitat Meiji, més de 15 anys d’experiència, coautora de Marugoto Gramática B1-2 de la Fundació Japó, Madrid.',
    h1: 'Hola, soc Mariko Furuya',
    p: ['Soc japonesa i faig classes del meu idioma. Soc llicenciada en Literatura Japonesa per la Universitat Meiji de Tòquio. Després vaig completar una formació de 420 hores per a ensenyar japonès a estrangers.',
      'Tinc més de 15 anys d’experiència. A Munic vaig ensenyar japonès clàssic a la LMU i japonès modern a la Universitat Tècnica.',
      'Els meus idiomes són el japonès, el castellà, l’anglès, el francès, l’alemany i el neerlandès, i una mica de xinès mandarí. Conec el camí dels alumnes, perquè jo també he après llengües molt llunyanes del japonès.',
      'Tinc materials propis i m’interessa com s’aprèn jugant.'],
    works: { h2: 'Publicació', p: ['Coautora de <cite>Marugoto Gramática B1-2</cite>, Fundació Japó, Madrid. Es descarrega gratis.'], link: 'Obrir la gramàtica (PDF)' }
  },
  test: {
    title: 'Prova de nivell de japonès gratuïta, en 3 minuts | Mariko Furuya',
    desc: 'Prova de nivell de japonès en línia i gratuïta: fins a 12 preguntes, de kana a N2. Sense registre.',
    h1: 'Quin nivell de japonès tens?',
    lead: 'Fins a dotze preguntes, tres minuts. Sense registre. La prova s’atura sola quan troba el teu nivell.',
    start: 'Comença', q: 'Pregunta {n}', read: 'Com es llegeix?', gap: 'Què falta?', dunno: 'No ho sé', again: 'Repeteix la prova', send: 'Usa el meu resultat per a demanar una classe', nojs: 'Aquesta part necessita JavaScript. També la pots fer amb mi a la primera classe.',
    results: [['Comences de zero', 'Bon moment per a començar amb els sons i els dos sil·labaris.', 'lessons'], ['Ja llegeixes kana', 'El pas següent és formar frases. El nivell N5 és a prop.', 'lessons'], ['Ets al voltant de l’N5', 'Amb una classe per setmana pots preparar l’N5 o l’N4.', 'exam'], ['Ets al voltant de l’N4', 'Pots preparar l’N4 o començar amb l’N3.', 'exam'], ['Ets al voltant de l’N3', 'Ja et mous en la vida diària. El pas següent és l’N2.', 'exam'], ['Podries estar a l’N2 o més amunt', 'La prova no mesura més enllà. El que més t’ajudarà és parlar, llegir i escriure amb correccions.', 'lessons']],
    see: 'Mira les classes', note: 'És una orientació. No mesura com parles. Ho veiem a la primera classe.'
  },
  contact: {
    heads: { gift: 'Regala classes de japonès', wait: 'Apunta’t a la llista d’espera' },
    title: 'Reserva la primera classe de japonès gratuïta | Mariko Furuya',
    desc: 'Reserva la primera classe de japonès amb Mariko Furuya: {firstLessonMinutes} minuts en línia, gratis. Digues-me l’objectiu, el nivell i els horaris.',
    goal: 'Què t’interessa?', goals: ['Japonès des de zero', 'Japonès per a un viatge', 'Japonès per al Noken (JLPT)', 'Conversar o reprendre el japonès', 'Llegir literatura japonesa', 'Japonès per als meus fills', 'Japonès per a l’empresa o el centre', 'Una altra cosa', 'Japonès per a viure al Japó', 'Un regal per a algú', 'Un altre idioma: francès o alemany'],
    level: 'Nivell', levels: ['cap', 'puc llegir kana', 'N5', 'N4', 'N3', 'N2 o més', 'no ho sé'],
    people: 'Som', peoples: ['una persona', 'dues persones', 'un grup'], choose: 'Tria',
    tz: 'Zona horària', explain: 'Idioma de les explicacions',
    when: 'Em va bé',
    name: 'Nom', parent: 'El teu nom (mare, pare o tutor)', email: 'Correu electrònic', message: 'Missatge', optional: 'opcional', hint: 'Per exemple: vaig al Japó a l’abril amb ma germana.',
    any: 'Escriu en l’idioma que vulgues. El missatge porta també un resum en japonès per a mi.',
    consent: 'Aquestes dades són només per a respondre’t.', privacy: 'Privacitat',
    submit: 'Envia', byWa: 'Envia per WhatsApp', byMail: 'Obri l’esborrany del correu', mailNote: ['Prem «Envia» en el teu programa de correu.', 'L’hora te la confirme jo mateixa.'], required: 'Omple aquest camp.', badEmail: 'Escriu un correu complet, per exemple anna@correu.cat.',
    ready: 'El missatge està preparat', readyP: 'Si no s’ha obert res, tria aquí com enviar-lo.', mail: 'Correu', copy: 'Copia el missatge', copied: 'Copiat', edit: 'Canvia alguna cosa',
    sent: 'Missatge enviat', sentP: 'Et respondré per correu.', failed: 'El missatge no ha eixit. Tria aquí una altra manera d’enviar-lo.',
    direct: 'Prefereixes escriure sense formulari?', nojs: 'El formulari no funciona en este navegador. Escriu-me per ací:',
    giftFields: ['Què vols regalar', 'Per a (nom a la targeta)', 'Ha d’arribar com a molt tard el', 'De (el teu nom)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Nombre de persones', 'Per a què necessiteu el japonès', 'Per exemple: rebem visites d’Osaka i els escrivim correus.', 'Per a quan', 'Nom i empresa o centre'],
    badDate: 'Tria hui o un dia posterior.',
    /* What happens after the message, when it is for a company or for a waiting list */
    next: {
      company: [['M’escrius', 'Si encara no hi ha data, deixa el camp buit.'], ['Reps un pressupost', 'Et proposaré un curs o un taller i et diré el preu total.'], ['Triem les dates', 'Les classes són en línia. A València també faig tallers presencials.']],
      wait: [['M’escrius', 'Digues-me quin nivell tens i quines hores et van bé.'], ['Es forma el grup', 'Quan hi haja prou persones del teu nivell, t’escriuré amb el dia i l’hora.'], ['Tu decideixes', 'Aleshores em dius sí o no. Estar en la llista no costa res.']]
    },
    hello: 'Hola, Mariko. Vull aprendre japonès.',
    wait: 'Llista d’espera', waitHint: 'Per exemple: puc els dimarts i els dijous a la vesprada, des de març.',
    companyLead: 'Digues-me quantes persones són, què necessiten fer en japonès i per a quan. Et respondré amb un format i un preu total.',
    hellos: { gift: 'Hola, Mariko. Vull regalar classes de japonès.', companies: 'Hola, Mariko. M’interessen les classes de japonès per a una empresa.', kids: 'Hola, Mariko. M’interessen les classes de japonès per a infants.' },
    waits: { group: 'Vull entrar en la llista d’espera per a un grup.', club: 'Vull entrar en la llista d’espera del club de lectura.' },
    subject: 'Primera classe de japonès', subjectCompany: 'Japonès per a empresa', subjectCourse: 'Curs en línia per a una empresa o un centre',
    ask: ['Demana un curs en línia', 'Demana un taller a València'], alone: 'Preferisc reservar una classe particular',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'El club de lectura és per a persones a partir del nivell N2. Prefereixes una primera classe gratuïta?', group: 'Faig classe als infants i adolescents a banda del grup. Prefereixes una primera classe gratuïta?' }
  },
  privacy: {
    title: 'Privacitat | Mariko Furuya', desc: 'Quines dades fa servir aquesta web i per a què.',
    h1: 'Privacitat', service: 'El formulari passa per un servei de Google que me’l tradueix al japonès.',
    cal: 'Les reserves passen per Cal.com, que apunta l’hora en el meu calendari i t’envia la confirmació.',
    pay: 'Si pagues amb targeta o PayPal, el pagament passa per Stripe o PayPal. Jo no veig les dades de la targeta.',
    firebase: 'La web és als servidors de Google (Firebase Hosting). Per detectar abusos, Google guarda durant uns mesos l’adreça IP de qui entra. Google pot tractar dades també als Estats Units.',
    items: [['Qui n’és responsable', 'Mariko Furuya, professora de japonès, Espanya.'],
      ['Quines dades', 'Només les que escrius al formulari. Serveixen per a respondre’t i organitzar les classes. Si tries WhatsApp o Gmail, el missatge passa per aquest servei. Per a llegir-lo en japonès puc fer servir Google Translate. No es donen a ningú més.'],
      ['Base legal', 'La teua petició i, si comencem, el contracte de les classes (article 6.1.b del RGPD).'],
      ['Quant de temps es guarden', 'Mentre dure la conversa o el curs. Després s’esborren, llevat del que la llei obligue a guardar.'],
      ['Galetes', 'Aquesta web no fa servir galetes ni mesura les visites. Si canvies l’idioma, la mida de la lletra o el mode fosc, el teu navegador ho recorda. Si canvies d’idioma mentre escrius, el teu navegador guarda el teu text i les hores triades en aquesta pestanya i omple el formulari una vegada. Després de deu minuts, ja no els fa servir. Les lletres i les imatges venen de la mateixa web.'],
      ['Allotjament', 'La web és a GitHub Pages. GitHub pot registrar l’adreça IP de qui entra, per seguretat. GitHub i Google poden tractar dades també als Estats Units.'],
      ['Els teus drets', 'Em pots demanar veure, corregir o esborrar les teues dades, rebre’n una còpia o limitar-ne l’ús. També pots oposar-te a este ús o reclamar davant de l’Agència Espanyola de Protecció de Dades.']]
  },
  poster: { h: ['Classes de japonès', 'amb Mariko Furuya'], p: ['Professora nativa des de fa més de 15 anys', 'Classes en línia, també des de zero', 'Per a viatjar, conversar o aprovar el Noken'], c: 'Primera classe gratuïta', d: '30 minuts en línia', size: 28 },
  local: {
    title: 'Classes de japonès a València, amb professora nativa | Mariko Furuya',
    desc: 'Classes i tallers de japonès a València per a empreses, escoles i grups. Classes en línia amb la mateixa professora nativa. Primera classe gratuïta.',
    h1: 'Classes de japonès a València',
    lead: 'Faig tallers i cursos a València per a empreses, centres i grups. Les classes particulars són en línia.',
    h2: 'Què pots triar',
    p: ['Un taller de mitja jornada a València sobre llengua, escriptura o cortesia a la faena.',
      'Un curs en línia cada setmana, per a tu o per a dos. T’estalvies el desplaçament i tries l’hora entre més dies.',
      'T’has quedat sense plaça a l’Escola Oficial d’Idiomes? Pots començar en línia qualsevol setmana.',
      'L’examen Noken també es fa a València. <a href="../examen-noken-jlpt/">Així es prepara.</a>',
      'Una classe en persona, si m’ho demanes. Escriu-me i ho veiem.'],
    price: 'Taller a València, des de {workshopFrom}. Classes en línia, {oneMonth} al mes.'
  },
  kana: {
    title: 'Taula de hiragana i katakana per a imprimir | Mariko Furuya',
    desc: 'Taula de hiragana i katakana amb pronunciació, per a imprimir gratis. Tapa les lectures amb la làmina roja, escolta cada signe i repassa.',
    h1: 'Taula de hiragana i katakana',
    lead: 'Són els 46 signes bàsics de cada sil·labari, amb la lectura en roig. Pots imprimir la taula gratis.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Tapa el roig amb la làmina i digues cada lectura. Si el teu dispositiu té veu japonesa, toca un signe per a escoltar-lo.',
    print: 'Imprimeix la taula', link: 'Llegeix la primera paraula',
    h2: 'Com aprendre’ls',
    p: ['Comença per una fila al dia: a, i, u, e, o. Escriu cada signe cinc vegades i digues el so en veu alta.',
      'El hiragana serveix per a les paraules japoneses i la gramàtica. El katakana serveix per a paraules d’altres llengües, com <span lang="ja">ラーメン</span>.',
      'Dues ratlletes canvien el so: <span lang="ja">か</span> (ka) passa a <span lang="ja">が</span> (ga). Un cercle converteix <span lang="ja">は</span> (ha) en <span lang="ja">ぱ</span> (pa).']
  },
  notFound: { title: 'Pàgina no trobada', h1: 'Aquesta pàgina no existeix', kana: 'ありません', romaji: 'arimasen', meaning: 'no n’hi ha', link: 'Ves a l’inici' },
  gift: {
    title: 'Regalar classes de japonès: targeta regal des de {one} | Mariko Furuya',
    desc: 'Regala classes de japonès en línia: una classe, un mes sencer o sis classes abans d’un viatge al Japó. La targeta arriba en PDF amb el nom en japonès.',
    h1: 'Regala classes de japonès',
    lead: 'Per a algú que viatja al Japó, llegeix manga o sempre ha volgut aprendre’n. La targeta arriba en PDF, amb el seu nom en japonès.',
    cta: 'Demana una targeta',
    card: {
      top: 'Targeta regal',
      to: 'Per a {x}',
      by: 'De part de {x}',
      until: 'Vàlida fins al {x}',
      whats: ['Una classe de japonès', 'Un mes de classes de japonès', 'Japonès per a viatjar, sis classes', 'Japonès per a viatjar, sis classes per a dos'],
      sample: ['Laia', 'ライア', 'Marta'], example: 'Exemple'
    },
    rowsH2: 'Què pots regalar',
    rows: [
      ['Una classe', '60 minuts en línia', '{one}'],
      ['Un mes', '4 classes de 60 minuts', '{oneMonth}'],
      ['El Japó en sis classes', '6 classes abans d’un viatge, per a una persona', '{oneTrip}'],
      ['El Japó en sis classes, per a dos', '6 classes per a una parella o dos amics', '{twoTrip}']
    ],
    stepsH2: 'Com funciona',
    steps: [
      ['M’escrius', 'Digues-me per a qui és i què vols regalar.'],
      ['Reps la targeta', 'Després del pagament t’arriba per WhatsApp o per correu. La pots imprimir o reenviar.'],
      ['Tria quan començar', 'Qui la rep m’escriu i tria l’hora. La targeta val tres anys.']
    ],
    items: [
      ['I si no sap gens de japonès?', 'Comencem de zero. No cal preparar res.'],
      ['Arribarà a temps?', 'La targeta és un PDF, així que no depèn del correu postal. Escriu-me encara que falte poc.'],
      ['I si viu en un altre país?', 'Les classes són en línia. Les pot fer des de qualsevol país.']
    ],
    end: 'Per a qui és el regal?',
    endP: 'Digues-me el seu nom i per a quin dia el necessites. Et respondré jo mateixa.'
  },
  kids: {
    title: 'Classes de japonès per a infants i adolescents, en línia | Mariko Furuya',
    desc: 'Classes de japonès en línia per a infants i adolescents amb professora nativa: 45 minuts a la setmana, {kidsMonth} al mes. També per a famílies amb arrels japoneses.',
    h1: 'Japonès per a infants i adolescents',
    lead: 'Una classe de 45 minuts cada setmana, des de casa i sempre amb la mateixa professora. També he ensenyat en escoles internacionals.',
    price: 'Quatre classes al mes: {kidsMonth}. Dos germans junts: {kidsTwo}.',
    alt: 'La primera classe dura {firstLessonMinutes} minuts i és gratuïta.',
    who: {
      h2: 'Per a qui és',
      items: [
        ['Famílies amb arrels japoneses', 'Per a parlar amb els iaios, llegir contes i escriure els primers kanji.'],
        ['Fans de l’anime i del manga', 'Comencem per una vinyeta o una frase que ja coneixen. D’ací ix la gramàtica.'],
        ['Famílies que es muden al Japó', 'Assagem el primer dia d’escola: presentar-se, demanar ajuda i fer amics.']
      ]
    },
    how: {
      h2: 'Com és una classe',
      p: [
        'Parlem, juguem i escrivim. Els primers signes arriben amb paraules que ja coneixen, com <span lang="ja">すし</span> (sushi).',
        'Els materials són meus. Un adult pot quedar-se a prop, sobretot al principi.'
      ]
    },
    faqH2: 'Preguntes dels pares',
    items: [
      ['Des de quina edat?', 'A partir dels 7 anys, quan ja llegeixen en la seua llengua. Si és més menut, ho provem en la primera classe.'],
      ['En quin idioma són les explicacions?', 'En castellà, anglès, francès, alemany, neerlandès o japonès.'],
      ['I si no li agrada?', 'La primera classe és gratuïta. Després ho podeu deixar al final de cada mes.']
    ],
    study: {
      q: 'Ja coneixeu esta paraula. Es menja.',
      cells: [['す', 'su'], ['し', 'shi']],
      pic: 'sushi',
      word: 'sushi',
      note: 'Mireu els dos signes i moveu la làmina roja.',
      done: 'Sushi. Acabeu de llegir junts la primera paraula.'
    }
  },
  live: {
    title: 'Japonès per a viure i treballar al Japó: 12 classes | Mariko Furuya',
    desc: 'Curs de japonès en línia abans de mudar-te al Japó: 12 classes sobre pis, ajuntament, banc, metge i treball. Amb professora nativa, {oneLive}.',
    h1: 'Japonès per a viure al Japó',
    lead: 'Dotze classes abans de mudar-te per a estudiar, treballar o acompanyar la parella. Assagem les converses de les primeres setmanes.',
    price: 'Dotze classes de 60 minuts: {oneLive} per a una persona, {twoLive} per a dues.',
    alt: 'Amb una classe per setmana, comença tres mesos abans d’anar-te’n.',
    phrases: {
      h2: 'Quatre frases per a la primera setmana',
      p: 'Tapa el roig amb la làmina i intenta dir-les.',
      rows: [
        ['お世話になります', 'osewa ni narimasu', 'Gràcies per endavant. Es diu en conèixer un veí o el propietari del pis.'],
        ['引っ越してきました', 'hikkoshite kimashita', 'Fa poc que visc ací.'],
        ['転入届を出したいです', 'tennyū todoke o dashitai desu', 'Vull registrar la meua adreça. Es diu a l’ajuntament.'],
        ['ゆっくり話してください', 'yukkuri hanashite kudasai', 'Parle a poc a poc, per favor.']
      ]
    },
    plan: {
      h2: 'Les dotze classes',
      items: [
        'Presentar-te als veïns i als companys',
        'Buscar pis i parlar amb la immobiliària',
        'Llum, aigua, internet i telèfon',
        'L’ajuntament i la teua adreça',
        'El compte al banc',
        'Compres, residus i reciclatge',
        'Metge, símptomes i farmàcia',
        'Trens, abonaments i objectes perduts',
        'El primer dia de treball o de classe',
        'Correus i telefonades',
        'Invitacions, regals i plans',
        'Terratrèmols, emergències i ajuda'
      ]
    },
    after: 'També per a qui se’n va amb un visat Working Holiday, una beca o un contracte. Si paga la teua empresa, et faig un pressupost.',
    link: 'Japonès per a empreses'
  },
  names: {
    title: 'El teu nom en japonès, en katakana | Mariko Furuya',
    desc: 'Escriu el teu nom i mira’l en katakana, amb la lectura de cada signe. Amb una llista de noms freqüents i una imatge per a guardar. Gratis i sense registre.',
    h1: 'El teu nom en japonès',
    lead: 'Escriu-lo i el veuràs en katakana, els signes que s’usen al Japó per als noms d’altres llengües.',
    label: 'El teu nom',
    go: 'Mira’l en japonès',
    me: 'Soc {x}.',
    sample: 'Laia',
    save: 'Guarda-ho com a imatge',
    rule: 'Esta forma ix del so del nom. Escriu-me i te la confirmaré.',
    none: 'Este nom no és a la llista. Escriu-me i et diré com s’escriu.',
    ask: 'Pregunta per WhatsApp', askMail: 'Pregunta per correu',
    hello: 'Hola, Mariko. Com s’escriu el meu nom en japonès? Em dic {x}.',
    next: 'En la primera classe et presentes amb el teu nom. Dura {firstLessonMinutes} minuts i és gratuïta.',
    how: 'Com funciona',
    p: [
      'El katakana escriu sons. Laia en té tres: ra, i, a.',
      'En japonès, quasi sempre hi ha una vocal després de la consonant. Marta passa a ser ma, ru, ta.',
      'Una ratlla allarga la vocal, com en <span lang="ja">ラーメン</span> (ramen).',
      'La ela i la erra compartixen signes. Lola (<span lang="ja">ロラ</span>) i Rosa (<span lang="ja">ロサ</span>) comencen igual.'
    ],
    list: 'Noms freqüents en katakana',
    note: 'És la forma més habitual. Alguns noms en tenen més d’una.'
  },
  book: {
    h1: 'Reserva la teua classe gratuïta', pick: 'Tria una hora', hint: 'Marca fins a tres hores. Te’n confirme una per missatge.',
    zone: 'Hores a {x}', change: 'Canvia la zona horària', none: 'Cap et va bé? Escriu en el missatge quan pots.', remove: 'Lleva',
    live: 'L’hora queda reservada a l’instant.', loading: 'Buscant hores lliures…', go: 'Reserva la classe', done: 'Classe reservada',
    doneP: 'T’arriba un correu amb l’enllaç de la videotrucada. Des d’allí pots canviar o cancel·lar l’hora.', taken: 'Aquesta hora s’acaba d’ocupar. Tria’n una altra.'
  },
  pay: {
    title: 'Pagar les classes | Mariko Furuya',
    desc: 'Pàgina per a pagar les classes de japonès amb Mariko Furuya.',
    h1: 'Pagar', lead: 'Tria el que hem acordat.', first: ['Encara no hem parlat?', 'Reserva la classe gratuïta'],
    what: 'Què pagues', other: 'Un altre import', amount: 'Import en euros', badAmount: 'Escriu l’import així: 85 o 85,50.', badLink: 'No he pogut reconéixer aquest enllaç de pagament. Tria la teua classe i comprova el total.', month: '{x} al mes', total: 'Total',
    card: 'Paga amb targeta', cardP: 'S’obri la pàgina segura de Stripe. Segons el país, també pots pagar amb Bizum, Apple Pay o Google Pay. Jo no veig les dades de la targeta.',
    renew: 'El pla es cobra cada mes fins que el deixes.', once: 'L’import ja hi és i no hi ha renovació automàtica.', paypal: 'Paga amb PayPal', bizum: 'Bizum (Espanya): {x}',
    plan: 'Pla setmanal', by: { card: 'targeta', bizum: 'Bizum', transfer: 'transferència', paypal: 'PayPal' },
    askP: 'Pots pagar per {byMessage}. Demana’m les dades i te les envie per missatge.', askWa: 'Demana les dades per WhatsApp', askMail: 'Demana les dades per correu',
    hello: 'Hola, Mariko. Vull pagar: {x}. M’envies les dades?',
    stopH2: 'Deixar el pla o desistir', stopP: 'Pots deixar el pla al final de cada mes. En els primers 14 dies pots desistir del contracte. Aleshores pagues una quarta part del preu mensual per cada classe que hem fet.', stopEx: 'Després d’una classe del teu pla de {oneMonth}, pagues {perLesson}. Et torne els altres {refund}.',
    withdrawH2: 'Desistir del contracte', withdrawP: 'En els primers 14 dies pots desistir del contracte. Aleshores pagues només les classes que hem fet.',
    stopWhat: 'Vull', stops: ['deixar el pla al final del mes', 'desistir del contracte'], stopHello: 'Hola, Mariko. Soc {n}. Vull {x}.',
    stopWa: 'Confirma per WhatsApp', stopMail: 'Confirma per correu', portal: 'Mira o cancel·la el cobrament mensual'
  }
};
