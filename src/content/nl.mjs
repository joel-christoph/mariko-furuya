export default {
  code: 'nl', name: 'Nederlands', og: 'nl_NL',
  slugs: { home: '', lessons: 'lessen', trip: 'japans-voor-op-reis', exam: 'jlpt', companies: 'bedrijven', mini: 'minilesje', test: 'niveautest', about: 'over-mariko', contact: 'contact', privacy: 'privacy', languages: 'spaans-frans-duits-leren', kana: 'hiragana-katakana-tabel', gift: 'japanse-les-cadeau', kids: 'japans-voor-kinderen', live: 'japans-voor-wonen-in-japan', names: 'jouw-naam-in-het-japans', pay: 'betalen' },
  ui: {
    skip: 'Naar de inhoud', menu: 'Menu', language: 'Taal', newTab: 'opent in een nieuw tabblad', together: 'Samen een proefles', more: 'Meer pagina’s', source: 'Bron',
    place: 'Online wereldwijd, op locatie in overleg', here: 'Deze site in het Nederlands',
    size: 'Lettergrootte', smaller: 'Kleinere letters', larger: 'Grotere letters', dark: 'Donkere modus', light: 'Lichte modus',
    nav: { lessons: 'Lessen en prijzen', mini: 'Minilesje', about: 'Over mij', companies: 'Bedrijven' },
    cta: 'Gratis proefles', ctaLong: 'Boek {firstLessonMinutes} minuten gratis les', tryMini: 'Probeer 5 minuten les', speaks: 'Ik geef les in het Nederlands, Engels, Duits, Frans, Spaans en Japans.', prices: 'Kinderen, groepen en bedrijven',
    sheetGrip: 'Schuif het rode vel', sheetName: 'Rood vel', sheetOn: 'De oplossingen zijn bedekt', sheetOff: 'De oplossingen zijn zichtbaar', sheetCover: 'Bedek het rood', sheetUncover: 'Haal het vel weg',
    listen: 'Luister', voice: 'De stem is de automatische stem van je apparaat.', noVoice: 'Je apparaat heeft geen Japanse stem. In de proefles hoor je het van mij.'
  },
  foot: { lessons: 'Lessen en prijzen', trip: 'Japans voor op reis', exam: 'JLPT-examen', companies: 'Bedrijven en scholen', kana: 'Hiragana- en katakanatabel', mini: 'Minilesje', test: 'Niveautest', about: 'Over mij', contact: 'Contact', privacy: 'Privacy', languages: 'Spaans, Frans en Duits', gift: 'Les cadeau geven', kids: 'Kinderen en tieners', live: 'Wonen in Japan', names: 'Jouw naam in het Japans', pay: 'Betalen' },
  home: {
    title: 'Japanse les online van een Japanse docent | Mariko Furuya',
    desc: 'Japanse les online van een Japanse docent met meer dan 15 jaar ervaring, medeauteur van een grammatica van de Japan Foundation. Gratis proefles.',
    h1: 'Spreek Japans vanaf de eerste les',
    lead: 'Ik ben Mariko, een Japanse docent met meer dan 15 jaar ervaring. Vertel me wat je in het Japans zou willen zeggen, dan oefenen we het samen.',
    after: 'Een losse les kost {one}. Vier lessen per maand kosten {oneMonth}.', afterLink: 'Prijzen voor twee en voor groepen',
    proof: ['{rating} van 5 bij {count} beoordelingen', 'Medeauteur van <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid'],
    study: {
      q: 'Dit woord ken je al. Wat staat er?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'kaki',
      note: 'In veel Japanse studieboeken staan de oplossingen in het rood. Onder een rood vel verdwijnt het rood. Zo overhoor je jezelf.',
      done: 'Kaki. Je hebt net je eerste woord in het Japans gelezen.', doneCta: 'Verder met het minilesje'
    },
    goals: {
      h2: 'Waarom wil je Japans leren?',
      items: [
        ['tea', 590, 435, 'Om te praten en te lezen', 'Je begint bij nul of haalt op wat je ooit kon. Je vertelt me in het Japans over je week en daar komt de grammatica uit. Later lezen we korte verhalen.', 'Zo gaat een les', 'lessons'],
        ['torii', 610, 450, 'Om naar Japan te reizen', 'Neem je reisroute mee. We oefenen hoe je een kaartje koopt, een tafel reserveert en het antwoord begrijpt.', 'Japan in zes lessen', 'trip'],
        ['brush', 570, 452, 'Om te slagen voor de JLPT', 'We werken met vragen zoals in het examen. Je leert zien welke aanwijzing een antwoord uitsluit.', 'Voorbereiden op het examen', 'exam']
      ],
      also: 'Ik geef ook les aan [stellen en vrienden](lessons), [kleine groepen](lessons#group), [kinderen en tieners](kids), mensen die [naar Japan verhuizen](live) en [bedrijven](companies). Je kunt bij mij ook [Spaans, Frans en Duits](languages) leren. Is het voor iemand anders? [Geef les cadeau](gift).'
    },
    me: {
      h2: 'Hallo, ik ben Mariko',
      p: ['Ik studeerde Japanse literatuur aan de Meiji-universiteit in Tokio. Nu woon ik in Spanje.',
        'Aan de universiteit in München schreven mijn studenten in het Japans over restaurants die ze kenden. Hoe je ‘het was heerlijk’ zegt, onthoud je beter als je het gerecht nog voor je ziet.',
        'In de les spreken we vanaf de eerste dag Japans. Is iets niet duidelijk, dan leg ik het uit in het Nederlands.'],
      list: [['Ik schreef mee aan <cite>Marugoto Gramática B1-2</cite>, de grammatica in het Spaans van de Japan Foundation', 'marugoto'],
        ['Ik gaf les aan de LMU en de Technische Universiteit van München', null],
        ['Ik volgde een opleiding van 420 uur in het lesgeven van Japans aan buitenlanders', null]],
      link: 'Meer over mij'
    },
    reviews: {
      h2: 'Wat leerlingen zeggen',
      quote: '‘Met haar lessen laat de vooruitgang niet op zich wachten.’', by: 'Beoordeling op Tusclasesparticulares. Vertaald uit het Frans.',
      p: 'Ook het geduld, de praktische lessen en het spreken vanaf het begin worden geprezen.',
      line: '{rating} van 5 bij {count} beoordelingen'
    }
  },
  prices: {
    h2: 'Prijzen',
    head: ['Les', '1 persoon', '2 personen'], each: '{x} per les', pp: '{x} per persoon', both: '{x} per persoon en per les',
    rows: [['Elke week, op een vast tijdstip', '4 lessen van 60 minuten per maand', '{oneMonth}', '{twoMonth}'],
      ['Eén losse les', '60 minuten', '{one}', '{two}'],
      ['Japan in zes lessen', '6 lessen van 60 minuten voor je reis', '{oneTrip}', '{twoTrip}'],
      ['Wonen in Japan, twaalf lessen', '12 lessen van 60 minuten voor je verhuist', '{oneLive}', '{twoLive}']],
    more: [['group', 'Groep van 3 tot 6.', '4 lessen van 60 minuten per maand. Prijs per persoon.', '{groupMonth}', 'Op de wachtlijst', 'contact?wait=group'],
      ['club', 'Leesclub in het Japans, vanaf N2.', 'Eén keer per maand, 90 minuten, 4 tot 8 personen. Prijs per persoon.', '{readingClub}', 'Op de wachtlijst', 'contact?wait=club'],
      ['kids', 'Kinderen en jongeren.', '4 lessen van 45 minuten per maand.', '{kidsMonth}', 'Les voor kinderen', 'kids'],
      ['languages', 'Spaans, Frans en Duits.', '4 lessen van 60 minuten per maand, uitgelegd in het Nederlands.', '{oneMonth}', 'Les in deze talen', 'languages'],
      ['company', 'Bedrijven en scholen.', '60 minuten online, tot 6 personen.', 'vanaf {companyFrom}', 'Vraag een offerte aan', 'companies'],
      ['workshop', 'Workshop in Valencia.', 'Een halve dag voor bedrijven, scholen en verenigingen.', 'vanaf {workshopFrom}', 'Vraag een offerte aan', 'contact?goal=6'],
      ['gift', 'Cadeaubon.', 'Eén les, een maand of een cursus. Drie jaar geldig.', 'vanaf {one}', 'Les cadeau geven', 'gift']],
    next: 'Volgende groep: {level}, {date}, {time} (tijd in Spanje). Plaatsen: {places}.', zero: 'vanaf nul',
    note: 'Prijzen in {year} voor nieuwe leerlingen. Een les afzeggen is gratis tot 24 uur ervoor. Het maandplan kun je aan het eind van elke maand stoppen.',
    fx: 'Je betaalt in euro’s. Het bedrag in jouw valuta is een benadering.'
  },
  terms: { fifthTwo: 'Met z’n tweeën kost die {x}.', makeUp: 'Zeg je op tijd af, dan halen we de les binnen {x} dagen in.' },
  faqs: {
    h2: 'Veelgestelde vragen',
    items: [
      ['Kan ik beginnen als ik geen Japans kan lezen?', 'Ja. We beginnen met jezelf voorstellen. De eerste tekens komen met de woorden die je al gebruikt.'],
      ['In welke taal leg je uit?', 'We oefenen in het Japans. Uitleg geef ik in het Nederlands, Engels, Duits, Frans of Spaans.'],
      ['Kan ik vanuit een ander land les volgen?', 'Ja, vanuit elk land. Het formulier toont mij jouw uren in Spaanse tijd. De prijs is overal gelijk.'],
      ['Hoe betaal ik?', 'Met {by}. Het maandplan betaal je aan het begin van de maand. De proefles is gratis.'],
      ['En als de maand vijf weken heeft?', 'Het plan bevat vier lessen. In de vijfde week neem je pauze of een extra les voor {perLesson}.{fifthTwo}'],
      ['Wat heb ik nodig voor een online les?', 'Een computer of tablet met camera, een internetverbinding en een schrift.'],
      ['Is er een leeftijdsgrens?', 'Nee. Mijn leerlingen waren tussen de 12 en 93 jaar oud.'],
      ['En als ik een les moet afzeggen?', 'Dat is gratis tot 24 uur voor de les. Daarna betaal je de helft.{makeUp}'],
      ['Met welk boek werken we?', 'Dat hangt af van je niveau en je doel. Ik ken de methode <cite>Marugoto</cite> van binnenuit, want ik schreef mee aan de grammatica in het Spaans voor niveau B1-2.'],
      ['We zijn met z’n tweeën en niet even ver. Kan dat samen?', 'Ja, als het verschil klein is. Dat zien we in de proefles.']
    ]
  },
  steps: [['一', 'ichi', 'Je schrijft me', 'Vertel me wat je wilt bereiken en welke tijden je goed uitkomen.'],
    ['二', 'ni', 'We doen de proefles', 'Die is online, duurt {firstLessonMinutes} minuten en is gratis.'],
    ['三', 'san', 'Je krijgt een plan', 'Ik stel voor waaraan we werken en wanneer. Jij beslist.']],
  talk: { h2: 'Wat zou je in het Japans willen zeggen?', p: 'Vertel me je doel. Ik antwoord zelf, in het Nederlands.' },
  lessons: {
    title: 'Japanse les online: prijzen en lesvormen | Mariko Furuya',
    desc: 'Prijzen van mijn Japanse lessen, vanaf {perLesson} per les. Voor één of twee personen, op reis, JLPT, kinderen en bedrijven. Gratis proefles.',
    h1: 'Lessen en prijzen',
    lead: 'De lessen zijn online, waar je ook woont. Op verzoek geef ik ook ter plaatse les in Spanje.',
    paths: {
      h2: 'Wat je kunt bereiken',
      items: [
        ['Een gesprek voeren', 'Vertellen wat je in het weekend deed, hetzelfde terugvragen en het antwoord begrijpen.', '', ''],
        ['Lezen', 'Van een korte dialoog naar een Japans verhaal. Ik studeerde literatuur en gaf klassiek Japans aan de universiteit.', '', ''],
        ['Reizen', 'Bestellen, naar je trein vragen en de meest voorkomende borden lezen.', 'Japans voor je reis', 'trip'],
        ['In Japan wonen', 'Woning, gemeente, dokter en werk.', 'Twaalf lessen voor je verhuizing', 'live'],
        ['Slagen voor de JLPT', 'De drie onderdelen oefenen met vragen zoals in het examen.', 'Voorbereiden op het examen', 'exam'],
        ['Japans in het gezin houden', 'Je kinderen spreken, lezen en schrijven de taal van thuis.', 'Les voor kinderen', 'kids']
      ]
    },
    method: {
      h2: 'Zo gaat een les',
      p: ['We spreken vanaf de eerste dag Japans. Is iets niet duidelijk, dan leg ik het uit in het Nederlands.',
        'Ik verbeter je oefeningen en teksten. We oefenen de uitspraak. Voor de dagen tussen de lessen raad ik boeken en apps aan.',
        'Ik maak mijn eigen lesmateriaal. We leren ook met spelletjes.']
    },
    rules: { h2: 'Wijzigen en afzeggen', p: ['Afzeggen is gratis tot 24 uur voor de les. Daarna betaal je de helft van de les.{makeUp}', 'Het maandplan betaal je aan het begin van de maand. Er zitten vier lessen in. Is er een vijfde week, dan neem je pauze of een extra les voor {perLesson}.{fifthTwo} Je kunt stoppen als de maand voorbij is.', 'In de eerste 14 dagen kun je met het plan stoppen. Elke les die we hebben gehad, telt dan als een kwart van de maandprijs. Na één les van het plan van {oneMonth} betaal je {perLesson} en krijg je {refund} terug.'] }
  },
  trip: {
    title: 'Japans voor op reis: online cursus in 6 lessen | Mariko Furuya',
    desc: 'Online cursus Japans voor je reis naar Japan: 6 lessen voor één of twee personen met een Japanse docent. Bestellen, vragen en borden lezen.',
    h1: 'Japans voor je reis',
    lead: 'Zes lessen voor je vertrekt. We oefenen wat mensen nu in Japan zeggen. Daarna kun je bestellen in een restaurant, naar je trein vragen en de meest voorkomende borden lezen.',
    price: 'Zes lessen van 60 minuten: {oneTrip} voor één persoon, {twoTrip} voor twee.', alt: 'Je begint wanneer je wilt. Reis je met iemand, dan oefenen jullie samen.', print: 'Print de zinnen',
    phrases: {
      h2: 'Twaalf zinnen die je gaat gebruiken', p: 'Lees ze één keer. Bedek daarna het rood met het vel en probeer ze uit te spreken.',
      rows: [['すみません', 'sumimasen', 'Pardon. Om iemand te roepen of erlangs te gaan.'],
        ['ふたりです', 'futari desu', 'Met z’n tweeën. Dat zeg je als je een restaurant binnenkomt.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'Wat raadt u aan?'],
        ['これをください', 'kore o kudasai', 'Deze, alstublieft.'],
        ['だいじょうぶです', 'daijōbu desu', 'Het is goed zo, dank u. Niet nodig.'],
        ['おかいけいおねがいします', 'okaikei onegai shimasu', 'De rekening, alstublieft.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Bedankt voor het eten. Dat zeg je als je weggaat.'],
        ['いくらですか', 'ikura desu ka', 'Hoeveel kost het?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Kan ik met een kaart betalen?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'Waar is het toilet?'],
        ['きょうとにいきますか', 'Kyōto ni ikimasu ka', 'Gaat hij naar Kyoto? Vraag het op het perron.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Nog een keer, alstublieft.']]
    },
    plan: {
      h2: 'De zes lessen',
      items: ['Groeten, jezelf voorstellen, bedanken', 'Een menukaart lezen en bestellen', 'Treinen, perrons en de weg vragen', 'Winkels, maten en prijzen', 'Hotel, ryokan en warme bronnen', 'Apotheek, gevonden voorwerpen en hulp']
    }
  },
  exam: {
    title: 'Voorbereiding op de JLPT online, N5 tot N1 | Mariko Furuya',
    desc: 'Online voorbereiding op de JLPT met een Japanse docent: grammatica, kanji, lezen en luisteren. Wekelijkse les voor één of twee personen.',
    h1: 'Voorbereiden op de JLPT',
    lead: 'De Japanese-Language Proficiency Test is het bekendste officiële examen Japans. Afhankelijk van de stad is het in juli, in december of in beide maanden.',
    price: '{oneMonth} per maand voor vier lessen van 60 minuten. Met z’n tweeën {twoMonth}.', alt: 'Vertel me je niveau en de datum van het examen. Ik stel een planning voor tot die dag.',
    levels: {
      h2: 'Wat elk niveau vraagt', head: ['Niveau', 'Wat je begrijpt'],
      rows: [['N5', 'Eenvoudige zinnen en heel korte teksten.'], ['N4', 'Langzame gesprekken en eenvoudige teksten over het dagelijks leven.'], ['N3', 'Alledaagse situaties in bijna normaal tempo en krantenkoppen.'], ['N2', 'Begrijpelijk geschreven artikelen, gesprekken en nieuws.'], ['N1', 'Complexe teksten, lezingen en nieuws in normaal tempo.']],
      after: 'Weet je jouw niveau niet?', link: 'Doe de niveautest'
    },
    work: {
      h2: 'Zo bereid je je voor',
      p: ['Het examen heeft drie delen: woorden en grammatica, lezen, luisteren. Elke les oefent alle drie met hetzelfde soort opgaven.',
        'Het examen toetst geen spreken of schrijven. In de les spreken we wel, want daarna heb je het nodig.'],
      link: 'Officiële site van de JLPT', jpf: 'Japanse examens van de Japan Foundation'
    }
  },
  mini: {
    title: 'Gratis minilesje Japans in 5 minuten | Mariko Furuya',
    desc: 'Japans in vijf minuten: lees een woord, zeg hoe de ramen was en neem de goede trein. Gratis en zonder registratie.',
    h1: 'Een minilesje Japans',
    lead: 'Lees een woord, zeg hoe de ramen was en neem de goede trein. Het duurt vijf minuten, zonder registratie.',
    read: { h2: 'Lezen', p: 'Het is een gerecht dat je kent. Kijk naar de tekens, denk na en schuif het vel weg.', long: 'lang', note: 'Deze tekens heten katakana. Je schrijft er woorden mee die uit andere talen komen.', done: 'Rāmen. Het streepje maakt de klinker ervoor langer.' },
    taste: { h2: 'Zeggen hoe het was', p: 'Gisteren at je ramen in Tokio. Vandaag vraagt iemand hoe het was. Kies een zin en kijk hoe het einde verandert.' },
    say: [['Het was heerlijk', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> betekent ‘heerlijk’. Gaat het over gisteren, dan wordt de laatste <b lang="ja">い</b> een <b lang="ja">かった</b>.'],
      ['Het was pittig', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> betekent ‘pittig’. Het einde verandert op dezelfde manier.'],
      ['Het was niet pittig', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Voor ‘niet’ wordt de laatste <b lang="ja">い</b> een <b lang="ja">くなかった</b>.'],
      ['Het was niet lekker', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Het einde is hetzelfde als bij ‘het was niet pittig’. Nu kun je zeggen wat je van een gerecht vond.']],
    train: { h2: 'De trein nemen', p: 'Je staat op het perron. Je vraagt of deze trein naar Kyoto gaat.', you: 'Jij', staff: 'Stationsmedewerker', q: 'Wat doe je?', opts: ['Ik stap in deze trein', 'Ik wacht op de volgende'], right: 'Goed zo. <b lang="ja">いいえ</b> betekent ‘nee’. <b lang="ja">次の電車</b> betekent ‘de volgende trein’.', wrong: 'Deze trein gaat niet naar Kyoto. Het antwoord begint met <b lang="ja">いいえ</b>, dat betekent ‘nee’. Probeer het nog eens.' },
    test: { h2: 'Controleren', p: 'Er zijn vier vragen. Gaat er een mis, dan breng ik je naar de stap die het uitlegt.' },
    start: 'Begin',
    check: [['Hoe lees je dit?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['‘Het was heerlijk’', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['‘Het was niet pittig’', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Wat betekent dit?', '次の電車', ['de volgende trein', 'deze trein', 'de laatste trein', 'de trein naar Kyoto'], 3]],
    ok: 'Goed zo!', no: 'Bijna. Het antwoord is:', back: 'Terug naar stap {n}', done: 'Je hebt een woord gelezen, je mening gegeven en de trein genomen in het Japans.', doneP: 'In de proefles zeggen we het hardop. Die is gratis en duurt {firstLessonMinutes} minuten.', again: 'Herhaal de vragen', next: 'Volgende'
  },
  words: {
    h2: 'Woorden die de reis al hebben gemaakt', p: 'Nederland en Japan ruilen al sinds de tijd van Deshima woorden. Bedek het rood en kijk hoeveel je er herkent.',
    a: 'Van het Japans naar het Nederlands', b: 'Van het Nederlands naar het Japans',
    rowsA: [['醤油', 'shōyu', 'soja'], ['人力車', 'jinrikisha', 'riksja'], ['津波', 'tsunami', '‘havengolf’']],
    rowsB: [['ビール', 'bīru', 'bier'], ['ランドセル', 'randoseru', 'ransel, de schooltas van Japanse kinderen'], ['ガラス', 'garasu', 'glas']]
  },
  companies: {
    title: 'Zakelijk Japans voor bedrijven, online | Mariko Furuya',
    desc: 'Japanse les voor bedrijven, universiteiten en scholen. Groepen tot 6 personen, online. Meer dan 15 jaar ervaring.',
    h1: 'Japans voor bedrijven',
    lead: 'Ik geef les aan teams die met Japan werken. De lessen zijn online, voor maximaal zes personen. In Valencia geef ik ook workshops van een halve dag.',
    price: 'Vanaf {companyFrom} per online les van 60 minuten, tot 6 personen', alt: 'Workshop van een halve dag in Valencia, vanaf {workshopFrom}.', cta: 'Vraag een offerte aan', sheet: 'Eén pagina om door te sturen (PDF)',
    phrases: {
      h2: 'Vier zinnen die een vergadering veranderen', p: 'Bedek het rood. Weet jullie team wat ze betekenen?',
      rows: [['はじめまして', 'hajimemashite', 'Aangenaam. Je zegt het terwijl je met twee handen je kaartje geeft.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Dank voor de samenwerking. Zo begint bijna elke zakelijke e-mail.'],
        ['検討いたします', 'kentō itashimasu', 'We zullen het bekijken. Vaak is het een beleefd nee.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'Een ogenblik, alstublieft.']]
    },
    use: {
      h2: 'Waar teams het voor gebruiken',
      items: [['Bezoek ontvangen', 'Begroeten, voorstellen en kaartjes uitwisselen.'], ['Schrijven en bellen', 'Vaste zinnen voor e-mail en telefoon.'], ['Naar Japan gaan', 'Voorbereiding voor wie vertrekt en voor het gezin.'], ['Teksten nakijken', 'E-mails, presentaties en websites in het Japans. Vanaf {textHour} per uur. Je weet de totaalprijs voordat ik begin.']]
    },
    proof: { h2: 'Ervaring', p: ['Ik gaf les aan de LMU en de Technische Universiteit van München. Ik leg uit in het Nederlands, Engels, Duits of Frans, zoals het team het liefst heeft.'] },
    schools: { h2: 'Scholen, bibliotheken en verenigingen', p: ['Ik maak ook losse workshops over de Japanse taal en het Japanse schrift, online of in Valencia. Vertel me de leeftijd van de groep en de datum.'] },
    end: 'Met hoeveel zijn jullie, en wat moeten jullie in het Japans doen?', endP: 'Met die twee gegevens en een datum maak ik een offerte.'
  },
  languages: {
    title: 'Spaans, Frans en Duits online leren | Mariko Furuya',
    desc: 'Privéles Spaans, Frans en Duits via video, uitgelegd in het Nederlands. Van je eerste woorden tot een gewoon gesprek. Gratis proefles.',
    h1: 'Spaans, Frans en Duits leren',
    lead: 'Ik leg Spaans, Frans of Duits uit in het Nederlands, van je eerste woorden tot een gewoon gesprek. De lessen zijn online.',
    price: '{oneMonth} per maand voor vier lessen van 60 minuten. Met z’n tweeën {twoMonth}.', alt: 'De proefles duurt {firstLessonMinutes} minuten en is gratis.',
    who: { h2: 'Voor wie', items: [['Je woont in Spanje of gaat er wonen', 'We beginnen met wat je deze week nodig hebt: de dokter, het gemeentehuis, een praatje met de buren.'], ['Je gaat in het buitenland werken of studeren', 'We bereiden het sollicitatiegesprek, de woning en de eerste dag voor met je eigen voorbeelden.'], ['Je leerde het jaren geleden', 'We kijken wat je nog weet en praten vanaf daar verder.']] },
    how: { h2: 'Je docent', p: ['Ik ben Japanse. Spaans, Frans en Duits leerde ik zelf vanaf nul, net als jij. Ik weet waar beginners vastlopen.', 'Ik woon in Spanje en geef hier ook Franse les. In München gaf ik Japans aan de LMU en de Technische Universiteit.', 'Voor een examen op gevorderd niveau of een speciale uitspraaktraining kan ik je een docent aanraden die daarin gespecialiseerd is.'] },
    end: 'Welke taal wil je spreken?', endP: 'Vertel me welke en waarvoor. Ik antwoord zelf, in het Nederlands.',
    hello: 'Hallo Mariko, ik heb interesse in les Spaans, Frans of Duits.',
    faqH2: 'Veelgestelde vragen',
    items: [['Kan ik het combineren met Japans?', 'Ja. Binnen hetzelfde plan kun je per les van taal wisselen.'], ['Zijn er lessen voor kinderen?', 'Ja. Die duren 45 minuten. Vier lessen per maand kosten {kidsMonth}.'], ['Heb ik een boek nodig?', 'In het begin niet. Als je doorgaat, raad ik er een aan voor jouw niveau.']]
  },
  about: {
    title: 'Mariko Furuya, docent Japans uit Japan: over mij',
    desc: 'Mariko Furuya (古屋まり子): afgestudeerd aan de Meiji-universiteit, meer dan 15 jaar ervaring, medeauteur van Marugoto Gramática B1-2 van de Japan Foundation, Madrid.',
    h1: 'Hallo, ik ben Mariko Furuya',
    p: ['Ik ben Japanse en geef les in mijn moedertaal. Ik studeerde Japanse literatuur aan de Meiji-universiteit in Tokio. Daarna volgde ik een opleiding van 420 uur in het lesgeven van Japans aan buitenlanders.',
      'Ik heb meer dan 15 jaar ervaring. In München gaf ik klassiek Japans aan de LMU en modern Japans aan de Technische Universiteit.',
      'Ik spreek Japans, Spaans, Engels, Frans, Duits en Nederlands, en een beetje Mandarijn. Ik ken de weg van mijn leerlingen, want ook ik leerde talen die ver van mijn eigen taal staan.',
      'Ik maak mijn eigen lesmateriaal en verdiep me in leren door te spelen.'],
    works: { h2: 'Publicatie', p: ['Medeauteur van <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid. In het Spaans, gratis te downloaden.'], link: 'Grammatica openen (PDF)' }
  },
  test: {
    title: 'Gratis niveautest Japans in 3 minuten | Mariko Furuya',
    desc: 'Gratis online niveautest Japans: tot 12 vragen, van kana tot N2. Zonder registratie.',
    h1: 'Wat is jouw niveau Japans?',
    lead: 'Hoogstens twaalf vragen, drie minuten. Zonder registratie. De test stopt zodra je niveau gevonden is.',
    start: 'Begin', q: 'Vraag {n}', read: 'Hoe lees je dit?', gap: 'Wat ontbreekt?', dunno: 'Ik weet het niet', again: 'Doe de test opnieuw', send: 'Gebruik mijn resultaat om een les aan te vragen', nojs: 'Dit deel heeft JavaScript nodig. Je kunt het ook met mij doen in de proefles.',
    results: [['Je begint bij nul', 'Een goed moment voor de klanken en de twee lettergreepschriften.', 'lessons'], ['Je kunt kana lezen', 'Nu komen de zinnen. Niveau N5 is dichtbij.', 'lessons'], ['Je zit rond N5', 'Met één les per week kun je je voorbereiden op N5 of N4.', 'exam'], ['Je zit rond N4', 'Je kunt je voorbereiden op N4 of beginnen met N3.', 'exam'], ['Je zit rond N3', 'In het dagelijks leven red je je. De volgende stap is N2.', 'exam'], ['Je zit misschien op N2 of hoger', 'Verder meet de test niet. Spreken, lezen en verbeterde teksten helpen je het meest.', 'lessons']],
    see: 'Bekijk de lessen', note: 'Dit is een eerste schatting. De test meet niet hoe je spreekt. Dat bekijken we in de proefles.'
  },
  contact: {
    heads: { gift: 'Geef Japanse les cadeau', wait: 'Meld je aan voor de wachtlijst' },
    title: 'Boek je gratis proefles Japans | Mariko Furuya',
    desc: 'Boek je proefles Japans met Mariko Furuya: {firstLessonMinutes} minuten online, gratis. Vertel me je doel, je niveau en je vrije tijden.',
    goal: 'Waar heb je interesse in?', goals: ['Japans vanaf nul', 'Japans voor een reis', 'Japans voor de JLPT', 'Japans spreken of weer ophalen', 'Japanse literatuur lezen', 'Japans voor mijn kinderen', 'Japans voor mijn bedrijf of school', 'Iets anders', 'Japans voor wonen in Japan', 'Een cadeau voor iemand', 'Een andere taal: Spaans, Frans of Duits'],
    level: 'Niveau', levels: ['geen', 'ik lees kana', 'N5', 'N4', 'N3', 'N2 of hoger', 'ik weet het niet'],
    people: 'Wie leert', peoples: ['één persoon', 'twee personen', 'een groep'], choose: 'Kies',
    tz: 'Tijdzone', explain: 'Taal van de uitleg',
    when: 'Ik kan',
    name: 'Naam', parent: 'Je naam (ouder of voogd)', email: 'E-mail', message: 'Bericht', optional: 'niet verplicht', hint: 'Bijvoorbeeld: ik ga in april met mijn zus.',
    any: 'Schrijf in elke taal die je wilt. Het bericht bevat ook een samenvatting in het Japans voor mij.',
    consent: 'Ik gebruik deze gegevens alleen om je te antwoorden.', privacy: 'Privacy',
    submit: 'Versturen', byWa: 'Verstuur via WhatsApp', byMail: 'Open de concept-e-mail', mailNote: ['Druk in je e-mailprogramma op ‘Verzenden’.', 'De tijd bevestig ik zelf.'], required: 'Vul dit veld in.', badEmail: 'Schrijf een volledig adres, bijvoorbeeld ana@mail.nl.',
    ready: 'Je bericht is klaar', readyP: 'Is er niets geopend, kies dan hier hoe je het verstuurt.', mail: 'E-mail', copy: 'Kopieer het bericht', copied: 'Gekopieerd', edit: 'Iets wijzigen',
    sent: 'Bericht verzonden', sentP: 'Ik antwoord je per e-mail.', failed: 'Het bericht is niet verzonden. Kies hier een andere manier.',
    direct: 'Schrijf je liever zonder formulier?', nojs: 'Het formulier werkt niet in deze browser. Schrijf me hier:',
    giftFields: ['Wat je cadeau wilt geven', 'Voor (voornaam op de bon)', 'Moet er uiterlijk zijn op', 'Van (je voornaam)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Aantal personen', 'Waarvoor jullie Japans nodig hebben', 'Bijvoorbeeld: we krijgen bezoek uit Osaka en schrijven e-mails naar collega’s daar.', 'Voor wanneer', 'Naam en bedrijf of school'],
    badDate: 'Kies vandaag of een latere dag.',
    /* What happens after the message, when it is for a company or for a waiting list */
    next: {
      company: [['Je schrijft me', 'Is er nog geen datum, laat dat veld dan leeg.'], ['Je krijgt een offerte', 'Ik stel een cursus of een workshop voor en zeg je de totaalprijs.'], ['We kiezen de data', 'De lessen zijn online. In Valencia geef ik ook workshops ter plaatse.']],
      wait: [['Je schrijft me', 'Vertel me welk niveau je hebt en welke tijden je goed uitkomen.'], ['De groep komt bij elkaar', 'Zodra er genoeg mensen van jouw niveau zijn, schrijf ik je de dag en de tijd.'], ['Jij beslist', 'Dan zeg je ja of nee. De wachtlijst kost niets.']]
    },
    hello: 'Hallo Mariko, ik wil graag Japans leren.',
    wait: 'Wachtlijst', waitHint: 'Bijvoorbeeld: ik kan op dinsdag- en donderdagavond, vanaf maart.',
    companyLead: 'Vertel me om hoeveel mensen het gaat, wat ze in het Japans moeten kunnen en wanneer. Ik antwoord met een voorstel en een totaalprijs.',
    hellos: { gift: 'Hallo Mariko, ik wil graag lessen Japans cadeau geven.', companies: 'Hallo Mariko, ik heb interesse in lessen Japans voor een bedrijf.', kids: 'Hallo Mariko, ik heb interesse in lessen Japans voor kinderen.' },
    waits: { group: 'Ik wil graag op de wachtlijst voor een groep.', club: 'Ik wil graag op de wachtlijst voor de leesclub.' },
    subject: 'Proefles Japans', subjectCompany: 'Japans voor een bedrijf', subjectCourse: 'Online cursus voor een bedrijf of school',
    ask: ['Vraag een online cursus aan', 'Vraag een workshop in Valencia aan'], alone: 'Liever een privéles boeken',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'De leesclub is voor mensen vanaf N2. Wil je in plaats daarvan een gratis proefles?', group: 'Kinderen en jongeren geef ik apart les, buiten de groep. Wil je in plaats daarvan een gratis proefles?' }
  },
  privacy: {
    title: 'Privacy | Mariko Furuya', desc: 'Welke gegevens deze site gebruikt en waarvoor.',
    h1: 'Privacy', service: 'Het formulier loopt via een dienst van Google die het voor mij in het Japans vertaalt.',
    cal: 'Boekingen lopen via Cal.com. Die dienst zet de tijd in mijn agenda en stuurt je de bevestiging.',
    pay: 'Betaal je met kaart of PayPal, dan loopt de betaling via Stripe of PayPal. Ik zie je kaartgegevens niet.',
    firebase: 'De site staat op de servers van Google (Firebase Hosting). Om misbruik te herkennen, bewaart Google het IP-adres van bezoekers enkele maanden. Google kan gegevens ook in de Verenigde Staten verwerken.',
    items: [['Verantwoordelijk', 'Mariko Furuya, docent Japans, Spanje.'],
      ['Welke gegevens', 'Alleen wat je in het formulier schrijft. Ik gebruik het om je te antwoorden en de lessen te plannen. Kies je WhatsApp of Gmail, dan loopt het bericht via die dienst. Om het in het Japans te lezen gebruik ik soms Google Translate. Verder geef ik je gegevens aan niemand door.'],
      ['Grondslag', 'Je vraag en, als we beginnen, de overeenkomst voor de lessen (artikel 6, lid 1, onder b, van de AVG).'],
      ['Hoe lang', 'Zolang het gesprek of de cursus duurt. Daarna wis ik ze, behalve wat ik van de wet moet bewaren.'],
      ['Cookies', 'Deze site gebruikt geen cookies en meet je bezoek niet. Verander je de taal, de lettergrootte of de donkere modus, dan onthoudt je browser dat. Wissel je van taal terwijl je schrijft, dan bewaart je browser je tekst en de gekozen tijden in dit tabblad en vult hij het formulier één keer in. Na tien minuten gebruikt hij ze niet meer. Letters en beelden komen van de site zelf.'],
      ['Hosting', 'De site staat op GitHub Pages. GitHub kan het IP-adres van bezoekers bewaren voor de veiligheid. GitHub en Google kunnen gegevens ook in de Verenigde Staten verwerken.'],
      ['Je rechten', 'Je kunt me vragen je gegevens te laten zien, te verbeteren of te wissen, je een kopie te sturen of het gebruik te beperken. Je kunt ook bezwaar maken tegen het gebruik of een klacht indienen bij de Spaanse toezichthouder (AEPD).']]
  },
  kana: {
    title: 'Hiragana- en katakanatabel om te printen | Mariko Furuya',
    desc: 'Tabel met hiragana, katakana en de uitspraak, gratis te printen. Bedek de uitspraak met het rode vel, luister naar elk teken en overhoor jezelf.',
    h1: 'Hiragana- en katakanatabel',
    lead: 'Dit zijn de 46 basistekens van elk lettergreepschrift, met de uitspraak in het rood. Je kunt de tabel gratis printen.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Bedek het rood met het vel en zeg elke klank. Heeft je apparaat een Japanse stem, tik dan op een teken om het te horen.',
    print: 'Print de tabel', link: 'Lees je eerste woord',
    h2: 'Zo leer je ze',
    p: ['Begin met één rij per dag: a, i, u, e, o. Schrijf elk teken vijf keer en zeg de klank hardop.',
      'Hiragana gebruik je voor Japanse woorden en grammatica, katakana voor woorden uit andere talen, zoals <span lang="ja">ラーメン</span>.',
      'Twee streepjes veranderen de klank: <span lang="ja">か</span> (ka) wordt <span lang="ja">が</span> (ga). Een rondje maakt van <span lang="ja">は</span> (ha) een <span lang="ja">ぱ</span> (pa).']
  },
  notFound: { title: 'Pagina niet gevonden', h1: 'Deze pagina bestaat niet', kana: 'ありません', romaji: 'arimasen', meaning: 'is er niet', link: 'Naar de startpagina' },
  gift: {
    title: 'Japanse les cadeau geven: cadeaubon vanaf {one} | Mariko Furuya',
    desc: 'Geef online Japanse les cadeau: één les, een hele maand of zes lessen voor een reis naar Japan. De bon komt als pdf met de naam in het Japans.',
    h1: 'Geef Japanse les cadeau',
    lead: 'Voor iemand die naar Japan gaat, manga leest of altijd al Japans wilde leren. Je krijgt een bon als pdf, met de naam in het Japans.',
    cta: 'Cadeaubon aanvragen',
    card: {
      top: 'Cadeaubon',
      to: 'Voor {x}',
      by: 'Van {x}',
      until: 'Geldig tot en met {x}',
      whats: ['Eén Japanse les', 'Een maand Japanse les', 'Japans voor op reis, zes lessen', 'Japans voor op reis, zes lessen voor twee'],
      sample: ['Sanne', 'サンネ', 'Daan'], example: 'Voorbeeld'
    },
    rowsH2: 'Wat je kunt geven',
    rows: [
      ['Eén les', '60 minuten online', '{one}'],
      ['Eén maand', '4 lessen van 60 minuten', '{oneMonth}'],
      ['Japan in zes lessen', '6 lessen voor een reis, voor één persoon', '{oneTrip}'],
      ['Japan in zes lessen, voor twee', '6 lessen voor een stel of twee vrienden', '{twoTrip}']
    ],
    stepsH2: 'Zo werkt het',
    steps: [
      ['Je schrijft mij', 'Vertel me voor wie de bon is en wat je wilt geven.'],
      ['Je krijgt de bon', 'Na de betaling stuur ik hem via WhatsApp of e-mail. Je kunt hem printen of doorsturen.'],
      ['De start is vrij te kiezen', 'De ontvanger schrijft mij en kiest een tijd. De bon is drie jaar geldig.']
    ],
    items: [
      ['En zonder enige kennis van het Japans?', 'We beginnen bij nul. Voorbereiden is niet nodig.'],
      ['Komt de bon op tijd?', 'Het is een pdf, dus zonder post. Schrijf me gerust op het laatste moment.'],
      ['En als iemand in een ander land woont?', 'De lessen zijn online en kunnen vanuit elk land.']
    ],
    end: 'Voor wie is het cadeau?',
    endP: 'Vertel me de naam en voor welke dag je de bon nodig hebt. Ik antwoord je zelf.'
  },
  kids: {
    title: 'Japanse les voor kinderen en tieners, online | Mariko Furuya',
    desc: 'Online Japanse les voor kinderen en tieners van een Japanse docente: 45 minuten per week, {kidsMonth} per maand. Ook voor gezinnen met Japanse wortels.',
    h1: 'Japans voor kinderen en tieners',
    lead: 'Elke week 45 minuten les, thuis en altijd van dezelfde docente. Ik gaf ook les op internationale scholen.',
    price: 'Vier lessen per maand: {kidsMonth}. Twee kinderen uit één gezin samen: {kidsTwo}.',
    alt: 'De eerste les duurt {firstLessonMinutes} minuten en is gratis.',
    who: {
      h2: 'Voor wie',
      items: [
        [
          'Gezinnen met Japanse wortels',
          'Om met opa en oma te praten, verhalen te lezen en de eerste kanji te schrijven.'
        ],
        ['Fans van anime en manga', 'We beginnen met een plaatje of een zin die ze al kennen. Daar komt de grammatica uit.'],
        ['Gezinnen die naar Japan verhuizen', 'We oefenen de eerste schooldag: jezelf voorstellen, hulp vragen en vrienden maken.']
      ]
    },
    how: {
      h2: 'Zo gaat een les',
      p: [
        'We praten, spelen en schrijven. De eerste tekens komen met woorden die ze al kennen, zoals <span lang="ja">すし</span> (sushi).',
        'Ik maak mijn eigen materiaal. Een volwassene kan in de buurt blijven, vooral in het begin.'
      ]
    },
    faqH2: 'Vragen van ouders',
    items: [
      [
        'Vanaf welke leeftijd?',
        'Vanaf ongeveer 7 jaar, als kinderen in hun eigen taal kunnen lezen. Is je kind jonger, dan proberen we het in de eerste les.'
      ],
      ['In welke taal leg je uit?', 'In het Nederlands, Engels, Duits, Frans, Spaans of Japans.'],
      ['En als mijn kind het niet leuk vindt?', 'De eerste les is gratis. Daarna kun je aan het eind van elke maand stoppen.']
    ],
    study: {
      q: 'Jullie kennen dit woord allebei. Je kunt het eten.',
      cells: [['す', 'su'], ['し', 'shi']],
      pic: 'sushi',
      word: 'sushi',
      note: 'Kijk naar de twee tekens en verschuif het rode vel.',
      done: 'Sushi. Jullie hebben samen het eerste woord gelezen.'
    }
  },
  live: {
    title: 'Japans om in Japan te wonen en te werken: 12 lessen | Mariko Furuya',
    desc: 'Online cursus Japans voordat je naar Japan verhuist: 12 lessen over wonen, gemeente, bank, dokter en werk. Van een Japanse docente, {oneLive}.',
    h1: 'Japans voor wonen in Japan',
    lead: 'Twaalf lessen voordat je verhuist om te studeren, te werken of bij je partner te zijn. We oefenen de gesprekken van de eerste weken.',
    price: 'Twaalf lessen van 60 minuten: {oneLive} voor één persoon, {twoLive} voor twee.',
    alt: 'Met één les per week begin je drie maanden voor je vertrek.',
    phrases: {
      h2: 'Vier zinnen voor de eerste week',
      p: 'Dek het rood af met het vel en probeer ze te zeggen.',
      rows: [
        ['お世話になります', 'osewa ni narimasu', 'Alvast bedankt. Je zegt het als je een buur of je verhuurder ontmoet.'],
        ['引っ越してきました', 'hikkoshite kimashita', 'Ik ben hier net komen wonen.'],
        ['転入届を出したいです', 'tennyū todoke o dashitai desu', 'Ik wil mijn adres inschrijven. Je zegt het bij de gemeente.'],
        ['ゆっくり話してください', 'yukkuri hanashite kudasai', 'Spreek alstublieft langzaam.']
      ]
    },
    plan: {
      h2: 'De twaalf lessen',
      items: [
        'Jezelf voorstellen aan buren en collega’s',
        'Een woning zoeken en praten met de makelaar',
        'Stroom, water, internet en telefoon',
        'De gemeente en je adres',
        'De bankrekening',
        'Boodschappen, afval en recycling',
        'Dokter, klachten en apotheek',
        'Treinen, abonnementen en gevonden voorwerpen',
        'De eerste dag op het werk of in de klas',
        'E-mails en telefoontjes',
        'Uitnodigingen, cadeaus en afspraken',
        'Aardbevingen, noodgevallen en hulp'
      ]
    },
    after: 'Ook voor wie gaat met een Working Holiday-visum, een beurs of een contract. Betaalt je bedrijf, dan maak ik een offerte.',
    link: 'Japans voor bedrijven'
  },
  names: {
    title: 'Jouw naam in het Japans, in katakana | Mariko Furuya',
    desc: 'Typ je naam en zie hem in katakana, met de lezing van elk teken. Met een lijst van veelvoorkomende namen en een afbeelding om te bewaren. Gratis.',
    h1: 'Jouw naam in het Japans',
    lead: 'Typ je voornaam en je ziet hem in katakana, het schrift voor namen uit andere talen.',
    label: 'Je voornaam',
    go: 'Toon in het Japans',
    me: 'Ik ben {x}.',
    sample: 'Sanne',
    save: 'Bewaar als afbeelding',
    rule: '',
    none: 'Deze naam staat nog niet op de lijst. Schrijf me en ik vertel je hoe je hem schrijft.',
    ask: 'Vraag het via WhatsApp', askMail: 'Vraag het per e-mail',
    hello: 'Hallo Mariko, hoe schrijf je mijn naam in het Japans? Ik heet {x}.',
    next: 'In de eerste les stel je je voor met je naam. De les duurt {firstLessonMinutes} minuten en is gratis.',
    how: 'Zo werkt het',
    p: [
      'Katakana geeft klanken weer. Sanne wordt sa, n, ne.',
      'In het Japans volgt op een medeklinker bijna altijd een klinker. Bram wordt bu, ra, mu.',
      'Een streep maakt de klinker langer, zoals in <span lang="ja">ダーン</span> (Daan).',
      'L en R gebruiken dezelfde tekens. Lotte (<span lang="ja">ロッテ</span>) en Rob (<span lang="ja">ロブ</span>) beginnen gelijk.'
    ],
    list: 'Veelvoorkomende namen in katakana',
    note: 'Dit is de gebruikelijkste vorm. Sommige namen hebben er meer dan één.'
  },
  book: {
    h1: 'Boek je gratis proefles', pick: 'Kies een tijd', hint: 'Kruis er maximaal drie aan. Ik bevestig er één in een bericht.',
    zone: 'Tijden in {x}', change: 'Tijdzone wijzigen', none: 'Past er geen? Schrijf in het bericht wanneer je kunt.', remove: 'Verwijderen',
    live: 'Je tijd is meteen geboekt.', loading: 'Vrije tijden zoeken…', go: 'Les boeken', done: 'Je les is geboekt',
    doneP: 'Je krijgt een e-mail met de link voor het videogesprek. Daarin kun je de tijd ook wijzigen of afzeggen.', taken: 'Die tijd is net bezet. Kies een andere.'
  },
  pay: {
    title: 'Lessen betalen | Mariko Furuya',
    desc: 'Pagina om de Japanse lessen bij Mariko Furuya te betalen.',
    h1: 'Betalen', lead: 'Kies wat we hebben afgesproken.', first: ['Hebben we elkaar nog niet gesproken?', 'Boek de gratis proefles'],
    what: 'Wat je betaalt', other: 'Ander bedrag', amount: 'Bedrag in euro', badAmount: 'Schrijf het bedrag zo: 85 of 85,50.', badLink: 'Ik herken deze betaallink niet. Kies je les en controleer het totaal.', month: '{x} per maand', total: 'Totaal',
    card: 'Betalen met kaart', cardP: 'De beveiligde pagina van Stripe gaat open. Afhankelijk van je land kun je ook betalen met iDEAL, Apple Pay, Google Pay of Bizum. Ik zie je kaartgegevens niet.',
    renew: 'Het maandplan wordt elke maand afgeschreven tot je het stopt.', once: 'Het bedrag is al ingevuld. Niets wordt vanzelf verlengd.', paypal: 'Betalen met PayPal', bizum: 'Bizum (Spanje): {x}',
    plan: 'Maandplan', by: { card: 'een betaalkaart', transfer: 'een overschrijving', paypal: 'PayPal', bizum: 'Bizum (Spanje)' },
    askP: 'Je kunt betalen met {byMessage}. Vraag me om de betaalgegevens. Ik stuur ze in een bericht.', askWa: 'Betaalgegevens vragen via WhatsApp', askMail: 'Betaalgegevens vragen per e-mail',
    hello: 'Hallo Mariko, ik wil betalen: {x}. Kun je me de betaalgegevens sturen?',
    stopH2: 'Het maandplan stoppen of herroepen', stopP: 'Je kunt het maandplan aan het eind van elke maand stoppen. In de eerste 14 dagen kun je de overeenkomst herroepen. Je betaalt dan voor elke les die we hebben gehad een kwart van de maandprijs.', stopEx: 'Na één les van je plan van {oneMonth} betaal je {perLesson}. De andere {refund} betaal ik terug.',
    withdrawH2: 'De overeenkomst herroepen', withdrawP: 'In de eerste 14 dagen kun je de overeenkomst herroepen. Je betaalt dan alleen voor de lessen die we hebben gehad.',
    stopWhat: 'Ik wil', stops: ['het maandplan aan het eind van de maand stoppen', 'de overeenkomst herroepen'], stopHello: 'Hallo Mariko, met {n}. Ik wil {x}.',
    stopWa: 'Bevestigen via WhatsApp', stopMail: 'Bevestigen per e-mail', portal: 'De maandelijkse betaling bekijken of stoppen'
  }
};
