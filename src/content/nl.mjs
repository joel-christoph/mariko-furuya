export default {
  code: 'nl', name: 'Nederlands', og: 'nl_NL',
  slugs: { home: '', lessons: 'lessen', trip: 'japans-voor-op-reis', exam: 'jlpt', companies: 'bedrijven', about: 'over-mariko', test: 'niveautest', contact: 'contact', privacy: 'privacy' },
  ui: {
    skip: 'Naar de inhoud', menu: 'Menu', language: 'Taal', perPerson: 'per persoon', newTab: 'opent in een nieuw tabblad',
    nav: { lessons: 'Lessen en prijzen', companies: 'Bedrijven', about: 'Over Mariko', test: 'Niveautest' },
    cta: 'Gratis proefles', prices: 'Bekijk de prijzen',
    sheetGrip: 'Verschuif het rode vel', sheetName: 'Rood vel', sheetOn: 'De oplossingen zijn bedekt', sheetOff: 'De oplossingen zijn zichtbaar', sheetCover: 'Bedek het rood', sheetUncover: 'Haal het vel weg',
    source: 'Bron', footerPlace: 'Les online en in Alcossebre, Spanje', footerMore: 'Meer pagina’s'
  },
  home: {
    title: 'Japanse les online van een Japanse docent | Mariko Furuya',
    desc: 'Japanse les online van een Japanse docent. Ze gaf les aan de International School of Amsterdam en de British School in Den Haag. Gratis proefles.',
    h1: 'Japanse les van Mariko Furuya',
    lead: 'Ze is Japanse en gaf in Nederland les aan de International School of Amsterdam en de British School in Den Haag. Voor de Japan Foundation in Madrid schreef ze mee aan de grammatica <cite>Marugoto</cite> B1-2. De lessen zijn online.',
    study: {
      q: 'Dit woord ken je al. Wat staat er?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'kaki',
      note: 'In veel Japanse studieboeken staan de oplossingen in het rood. Onder een rood vel verdwijnt het rood. Zo overhoor je jezelf.',
      done: 'Kaki. Je hebt net je eerste woord in het Japans gelezen.', doneCta: 'Het volgende lees je in de proefles'
    },
    goals: {
      h2: 'Waarom wil je Japans leren?',
      items: [
        ['Voor een reis naar Japan', '6 groepslessen', '{trip6}', 'trip'],
        ['Om bij nul te beginnen', 'privéles van 60 minuten', '{private}', 'lessons'],
        ['Voor het JLPT-examen', '12 groepslessen', '{exam12}', 'exam'],
        ['Om met anderen te oefenen', 'groep van 3 tot 6, prijs per les', '{groupPerClass}', 'lessons#group'],
        ['Voor mijn kinderen met Japanse wortels', 'wekelijkse groep, prijs per maand', '{kidsMonth}', 'lessons#kids'],
        ['Voor mijn werk of mijn bedrijf', 'tot 6 personen, prijs per uur', 'vanaf {companyFrom}', 'companies']
      ]
    },
    who: {
      h2: 'Je docent',
      p: ['Mariko studeerde Japanse literatuur aan de Meiji-universiteit in Tokio. Ze gaf negen jaar les aan drie universiteiten in München. Ook gaf ze les bij het Europees Octrooibureau.',
        'In de les spreekt ze vanaf de eerste dag Japans. Is iets niet duidelijk, dan legt ze het uit in jouw taal.'],
      link: 'Loopbaan en publicaties'
    },
    words: {
      h2: 'Woorden die de reis al hebben gemaakt',
      p: 'Nederland en Japan ruilen al sinds de tijd van Deshima woorden. Bedek het rood met het vel en kijk hoeveel je er herkent.',
      a: 'Van het Japans naar het Nederlands', b: 'Van het Nederlands naar het Japans',
      rowsA: [['醤油', 'shōyu', 'soja'], ['人力車', 'jinrikisha', 'riksja'], ['津波', 'tsunami', '‘havengolf’']],
      rowsB: [['ビール', 'bīru', 'bier'], ['ランドセル', 'randoseru', 'ransel, de schooltas van Japanse kinderen'], ['ガラス', 'garasu', 'glas']]
    },
    start: {
      h2: 'Zo begin je',
      steps: [['一', 'ichi', 'Je schrijft Mariko', 'Vertel haar je doel, je niveau en je vrije tijden.'],
        ['二', 'ni', 'Je volgt de proefles', 'Die is online, duurt {firstLessonMinutes} minuten en is gratis.'],
        ['三', 'san', 'Je kiest hoe je verdergaat', 'Mariko stelt een plan voor. Jij kiest de vorm.']]
    },
    reviews: { h2: 'Beoordelingen van leerlingen', p: 'Ze staan op twee sites voor privéles.', line: '{rating} van 5, uit {count} beoordelingen', link: 'Lees ze op {site}' },
    end: { h2: 'Schrijf Mariko in het Nederlands', p: 'Ze spreekt zes talen. Kies de taal die je het liefst gebruikt.' }
  },
  lessons: {
    title: 'Japanse les online: prijzen en lesvormen | Mariko Furuya',
    desc: 'Prijzen van Japanse les bij Mariko Furuya: privé, met z’n tweeën, kleine groep, reis, JLPT en kinderen. Gratis proefles online.',
    h1: 'Lessen en prijzen',
    lead: 'Alle lessen kunnen online. De prijs is in heel Europa gelijk.',
    head: ['Lesvorm', 'Wat je krijgt', 'Prijs'],
    rows: [
      ['first', 'Proefles', '{firstLessonMinutes} minuten online om kennis te maken en je niveau te bekijken.', 'gratis', '', 'contact'],
      ['private', 'Privéles', '60 minuten alleen voor jou, online of in Alcossebre.', '{private}', '10 lessen, {pack10}', ''],
      ['pair', 'Les voor twee', '60 minuten met je partner of een vriend.', '{pair}', 'per persoon', ''],
      ['group', 'Kleine groep', '10 lessen van 60 minuten. 3 tot 6 mensen met hetzelfde niveau.', '{group10}', 'per persoon', ''],
      ['trip', 'Japans voor op reis', '6 lessen van 60 minuten in een kleine groep.', '{trip6}', 'per persoon', 'trip'],
      ['exam', 'JLPT', '12 lessen van 60 minuten met mensen van jouw niveau.', '{exam12}', 'per persoon', 'exam'],
      ['kids', 'Kinderen met Japanse wortels', 'Eén les van 45 minuten per week in een kleine groep. Voor gezinnen die het Japans thuis willen behouden.', '{kidsMonth}', 'per maand', ''],
      ['companies', 'Bedrijven en scholen', '60 minuten, tot 6 personen.', 'vanaf {companyFrom}', 'per les', 'companies']
    ],
    method: {
      h2: 'Zo gaat een les',
      p: ['Je spreekt vanaf de eerste dag Japans. Als het nodig is, legt Mariko iets uit in jouw taal.',
        'Ze verbetert je oefeningen en teksten. Ze werkt met je aan je uitspraak. Voor de dagen tussen de lessen raadt ze boeken en apps aan.',
        'Ze maakt haar eigen lesmateriaal en gebruikt ook spelletjes.']
    },
    rules: { h2: 'Wijzigen en afzeggen', p: ['Afzeggen is gratis tot 24 uur voor de les. Daarna betaal je de helft.'] },
    faq: {
      h2: 'Veelgestelde vragen',
      items: [
        ['Moet ik al Japans kunnen lezen?', 'Nee. Je begint bij nul, ook met het schrift.'],
        ['Wat heb ik nodig voor een online les?', 'Een computer of tablet met camera, een internetverbinding en een schrift.'],
        ['Met welk boek werken we?', 'Dat hangt af van je niveau en je doel. Mariko kent de methode <cite>Marugoto</cite> van binnenuit. Ze schreef mee aan de Japanse grammatica in het Spaans die bij niveau B1-2 hoort.'],
        ['Ben ik te oud om te beginnen?', 'Nee. Haar leerlingen waren tussen de 12 en 93 jaar oud.']
      ]
    }
  },
  trip: {
    title: 'Japans voor op reis: online cursus in 6 lessen | Mariko Furuya',
    desc: 'Online cursus Japans voor je reis naar Japan: 6 lessen in een kleine groep met een Japanse docent. Bestellen, vragen en borden lezen.',
    h1: 'Japans voor je reis',
    lead: 'Zes online lessen in een kleine groep. Daarna kun je bestellen in een restaurant, naar een perron vragen en de meest voorkomende borden lezen.',
    price: '{trip6} per persoon, 6 lessen van 60 minuten', alt: 'Het kan ook in privélessen, op jouw data.',
    phrases: {
      h2: 'Acht zinnen die je gaat gebruiken', p: 'Lees ze één keer. Bedek daarna het rood met het vel en probeer ze uit te spreken.',
      rows: [['すみません', 'sumimasen', 'Pardon. Om iemand te roepen of erlangs te gaan.'],
        ['これをください', 'kore o kudasai', 'Deze, alstublieft.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'Wat raadt u aan?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'Waar is het toilet?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Kan ik met een kaart betalen?'],
        ['だいじょうぶです', 'daijōbu desu', 'Het is goed zo, dank u. Niet nodig.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Nog een keer, alstublieft.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Bedankt voor het eten. Dat zeg je als je weggaat.']]
    },
    plan: {
      h2: 'De zes lessen',
      items: ['Groeten, jezelf voorstellen, bedanken', 'Een menukaart lezen en bestellen', 'Treinen, perrons en de weg vragen', 'Winkels, maten en prijzen', 'Hotel, ryokan en warme bronnen', 'Apotheek, gevonden voorwerpen en hulp']
    }
  },
  exam: {
    title: 'Voorbereiding op de JLPT online, N5 tot N1 | Mariko Furuya',
    desc: 'Online voorbereiding op de JLPT met een Japanse docent: grammatica, kanji, lezen en luisteren. 12 lessen in een groep op jouw niveau of privéles.',
    h1: 'Voorbereiden op de JLPT',
    lead: 'De Japanese-Language Proficiency Test is het bekendste officiële examen Japans. Het heeft vijf niveaus. Afhankelijk van de stad is het in juli, in december of in beide maanden.',
    price: '{exam12} per persoon, 12 lessen van 60 minuten', alt: 'Voorbereiden kan ook in privélessen.',
    levels: {
      h2: 'Wat elk niveau vraagt', head: ['Niveau', 'Wat je begrijpt'],
      rows: [['N5', 'Eenvoudige zinnen en heel korte teksten.'], ['N4', 'Langzame gesprekken en eenvoudige teksten over het dagelijks leven.'], ['N3', 'Alledaagse situaties in bijna normaal tempo en krantenkoppen.'], ['N2', 'Helder geschreven artikelen, gesprekken en nieuws.'], ['N1', 'Complexe teksten, lezingen en nieuws in normaal tempo.']],
      after: 'Weet je jouw niveau niet?', link: 'Doe de niveautest'
    },
    work: {
      h2: 'Zo bereid je je voor',
      p: ['Het examen heeft drie delen: woorden en grammatica, lezen, luisteren. Elke les oefent alle drie met hetzelfde soort opgaven.',
        'Het examen toetst geen spreken of schrijven. In de les spreek je wel, want daarna heb je het nodig.'],
      link: 'Officiële site van de JLPT'
    }
  },
  companies: {
    title: 'Zakelijk Japans voor bedrijven, online | Mariko Furuya',
    desc: 'Japanse les voor bedrijven, universiteiten en scholen. Groepen tot 6 personen, online. Ervaring bij het Europees Octrooibureau.',
    h1: 'Japans voor bedrijven',
    lead: 'Les voor teams die met Japan werken. Groepen tot zes personen, online. Uitleg krijg je in een taal die het team kent.',
    price: 'Vanaf {companyFrom} per les van 60 minuten, tot 6 personen', cta: 'Vraag een offerte aan',
    phrases: {
      h2: 'Vier zinnen die een vergadering veranderen', p: 'Bedek het rood. Weet jullie team wat ze betekenen?',
      rows: [['はじめまして', 'hajimemashite', 'Aangenaam. Je zegt het terwijl je met twee handen je kaartje geeft.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Dank voor de samenwerking. Zo begint bijna elke zakelijke e-mail.'],
        ['検討いたします', 'kentō itashimasu', 'We zullen het bekijken. Vaak is het een beleefd nee.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'Een ogenblik, alstublieft.']]
    },
    use: {
      h2: 'Waar teams het voor gebruiken',
      items: [['Bezoek ontvangen', 'Begroeten, voorstellen en kaartjes uitwisselen.'], ['Schrijven en bellen', 'Vaste zinnen voor e-mail en telefoon.'], ['Naar Japan gaan', 'Voorbereiding voor wie vertrekt en voor het gezin.']]
    },
    proof: { h2: 'Ervaring', p: ['Mariko gaf les bij het Europees Octrooibureau en aan de Technische Universiteit van München. Ze legt uit in het Engels, Duits, Frans of Spaans.'] },
    schools: { h2: 'Scholen, bibliotheken en verenigingen', p: ['Ze maakt ook losse workshops over de Japanse taal en het Japanse schrift. Vertel haar de leeftijd van de groep en de datum.'] }
  },
  about: {
    title: 'Mariko Furuya, docent Japans: loopbaan en publicaties',
    desc: 'Mariko Furuya (古屋まり子): afgestudeerd aan de Meiji-universiteit, 15 jaar ervaring, medeauteur van Marugoto Gramática B1-2 van de Japan Foundation, Madrid.',
    h1: 'Mariko Furuya',
    p: ['Mariko Furuya is Japanse en geeft les in haar moedertaal. Ze studeerde Japanse literatuur aan de Meiji-universiteit in Tokio. Daarna volgde ze een opleiding van 420 uur in het lesgeven van Japans aan buitenlanders.',
      'Ze heeft 15 jaar ervaring in Nederland, Duitsland en Spanje. In München gaf ze negen jaar les aan drie universiteiten. Aan de LMU was dat klassiek Japans, aan de Technische Universiteit modern Japans.',
      'Ze spreekt Japans, Spaans, Engels, Frans, Duits en Nederlands. Ze kent de weg van haar leerlingen, want ook zij leerde talen die ver van haar eigen taal staan.',
      'Ze maakt haar eigen lesmateriaal en gebruikt ook spelletjes.'],
    works: {
      h2: 'Publicaties en scholing van docenten',
      rows: [['2020', 'Mederedacteur van de bundel van het 5e symposium van de Vereniging van docenten Japans in Spanje (APJE).', 'uab'],
        ['2018', 'Medeauteur van <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid. In het Spaans, gratis te downloaden.', 'marugoto'],
        ['2017', 'Auteur van vier verslagen van bijeenkomsten van de APJE, in het Japans.', 'apje'],
        ['2014', 'Spreker op het docentenseminar van de Japan Foundation in Keulen, over restaurantrecensies met het leerplatform Moodle.', 'koeln']]
    },
    taught: { h2: 'Waar ze lesgaf', items: ['LMU München', 'Technische Universiteit van München', 'Münchner Volkshochschule', 'Europees Octrooibureau', 'International School of Amsterdam', 'British School in Den Haag'] }
  },
  test: {
    title: 'Gratis niveautest Japans in 3 minuten | Mariko Furuya',
    desc: 'Gratis online niveautest Japans: tot 12 vragen, van kana tot N2. Zonder registratie.',
    h1: 'Wat is jouw niveau Japans?',
    lead: 'Hoogstens twaalf vragen, drie minuten. Zonder registratie. De test stopt zodra je niveau gevonden is.',
    start: 'Begin', q: 'Vraag {n}', read: 'Hoe lees je dit?', gap: 'Wat ontbreekt?', dunno: 'Ik weet het niet', again: 'Doe de test opnieuw', send: 'Stuur het resultaat naar Mariko', nojs: 'Deze test heeft JavaScript nodig. Je kunt hem ook met Mariko doen in de proefles.',
    results: [['Je begint bij nul', 'Begin met de klanken en de twee lettergreepschriften.', 'lessons'], ['Je kunt kana lezen', 'Nu komen de zinnen. Niveau N5 is dichtbij.', 'lessons'], ['Je zit rond N5', 'Een beginnersgroep past bij je.', 'lessons#group'], ['Je zit rond N4', 'Je kunt je voorbereiden op N4 of beginnen met N3.', 'exam'], ['Je zit rond N3', 'In het dagelijks leven red je je. De volgende stap is N2.', 'exam'], ['Je zit op N2 of hoger', 'Spreken, lezen en verbeterde teksten helpen je het meest.', 'lessons#private']],
    see: 'Bekijk de cursus', note: 'Dit is een eerste schatting. De test meet niet hoe je spreekt. Dat bekijkt Mariko in de proefles.'
  },
  contact: {
    title: 'Boek je gratis proefles Japans | Mariko Furuya',
    desc: 'Boek je proefles Japans met Mariko Furuya: {firstLessonMinutes} minuten online, gratis. Vertel je doel, je niveau en je vrije tijden.',
    h1: 'Gratis proefles',
    lead: 'De proefles duurt {firstLessonMinutes} minuten en is online. Vertel Mariko wat je zoekt. Schrijf in de taal die je het liefst gebruikt.',
    goal: 'Ik wil Japans leren', goals: ['voor een reis', 'vanaf nul', 'voor de JLPT', 'om te praten', 'voor mijn kinderen', 'voor mijn werk of bedrijf', 'om een andere reden'],
    level: 'Mijn niveau', levels: ['geen', 'ik lees kana', 'N5', 'N4', 'N3', 'N2 of hoger', 'ik weet het niet'],
    when: 'Ik kan', whens: ['’s ochtends', '’s middags', '’s avonds', 'in het weekend'],
    name: 'Naam', email: 'E-mail', message: 'Bericht', optional: 'niet verplicht',
    consent: 'Mariko gebruikt deze gegevens alleen om je te antwoorden.', privacy: 'Privacy',
    submit: 'Stuur naar Mariko', prepare: 'Maak het bericht klaar', required: 'Vul dit veld in.', badEmail: 'Schrijf een volledig adres, bijvoorbeeld ana@mail.nl.',
    ready: 'Je bericht is klaar', readyP: 'Kopieer het en stuur het naar Mariko via haar profiel op Superprof. Daar antwoordt ze gemiddeld binnen een uur.', copy: 'Kopieer het bericht', copied: 'Gekopieerd', open: 'Open Superprof',
    sent: 'Bericht verzonden', sentP: 'Mariko antwoordt je per e-mail.', failed: 'Het bericht is niet verzonden. Kopieer het en stuur het per e-mail.',
    whatsapp: 'Schrijf via WhatsApp', mail: 'Schrijf een e-mail', subject: 'Proefles Japans', subjectCompany: 'Japans voor een bedrijf'
  },
  privacy: {
    title: 'Privacy | Mariko Furuya', desc: 'De gegevens die deze site gebruikt.',
    h1: 'Privacy',
    items: [['Verantwoordelijk', 'Mariko Furuya, docent Japans, Alcossebre (Castellón, Spanje).'],
      ['Welke gegevens', 'Alleen wat je in het formulier schrijft: naam, e-mail, doel, niveau, tijden en bericht. Mariko gebruikt ze om je te antwoorden en de lessen te plannen. Ze geeft ze aan niemand door.'],
      ['Hoe lang', 'Zolang het gesprek of de cursus duurt. Daarna worden ze gewist, behalve als de wet bewaren verplicht.'],
      ['Cookies', 'Deze site gebruikt geen cookies en meet je bezoek niet. Letters en beelden komen van de site zelf.'],
      ['Hosting', 'De site staat op GitHub Pages. GitHub kan het IP-adres van bezoekers bewaren voor de veiligheid.'],
      ['Je rechten', 'Je kunt Mariko vragen je gegevens te laten zien, te verbeteren of te wissen. Je kunt ook een klacht indienen bij de Spaanse toezichthouder (AEPD).']]
  },
  notFound: { title: 'Pagina niet gevonden', h1: 'Deze pagina bestaat niet', kana: 'ありません', romaji: 'arimasen', meaning: 'is er niet', link: 'Naar de startpagina' }
};
