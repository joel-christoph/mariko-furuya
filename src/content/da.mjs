export default {
  code: 'da', name: 'Dansk', og: 'da_DK', compact: true,
  slugs: { home: '', mini: 'minilektion', kana: 'hiragana-katakana-tabel', contact: 'kontakt', privacy: 'privatliv', pay: 'betal' },
  ui: {
    skip: 'Gå til indholdet', menu: 'Menu', language: 'Sprog', newTab: 'åbner i en ny fane', more: 'Flere sider', source: 'Kilde',
    place: 'Online i hele verden, ved fremmøde efter aftale', here: 'Hjemmesiden på dansk', size: 'Tekststørrelse', smaller: 'Mindre tekst', larger: 'Større tekst', dark: 'Mørk tilstand', light: 'Lys tilstand',
    nav: { 'home#prices': 'Priser', mini: 'Minilektion', 'home#me': 'Om mig', kana: 'Hiragana' },
    cta: 'Gratis første lektion', ctaLong: 'Book {firstLessonMinutes} minutter gratis', tryMini: 'Prøv en 5-minutters lektion', speaks: 'Jeg underviser på engelsk, spansk, fransk, tysk, nederlandsk og japansk.',
    sheetGrip: 'Træk i den røde folie', sheetName: 'Rød folie', sheetOn: 'Løsningerne er dækket', sheetOff: 'Løsningerne kan ses', sheetCover: 'Dæk det røde', sheetUncover: 'Fjern folien',
    listen: 'Lyt', voice: 'Stemmen er den automatiske stemme på din enhed.', noVoice: 'Din enhed har ingen japansk stemme. I den første lektion hører du mig.'
  },
  foot: { kana: 'Tabel med hiragana og katakana', mini: 'Minilektion', contact: 'Kontakt', privacy: 'Privatliv', pay: 'Betal for lektioner' },
  home: {
    title: 'Japanskundervisning online med japansk lærer | Mariko Furuya',
    desc: 'Japanskundervisning online med en japansk lærer, medforfatter til en grammatik fra Japan Foundation i Madrid. For en eller to. Første lektion er gratis.',
    h1: 'Tal japansk fra første lektion',
    lead: 'Jeg hedder Mariko og er lærer fra Japan med mere end 15 års erfaring. Fortæl mig, hvad du gerne vil sige på japansk, så øver vi det sammen. Jeg forklarer på engelsk, spansk, fransk, tysk eller nederlandsk.',
    after: 'En enkelt lektion koster {one}. Fire lektioner om måneden koster {oneMonth}.', afterLink: 'Priser for to og for grupper',
    proof: ['{rating} ud af 5 i {count} anmeldelser fra elever', 'Medforfatter til <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid'],
    study: {
      q: 'Dette ord kender du allerede. Hvad står der?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'I Japan har mange lærebøger løsningerne trykt med rødt. Under en rød folie forsvinder det røde. Sådan tester man sig selv.',
      done: 'Emoji. Du har lige læst dit første ord på japansk.', doneCta: 'Fortsæt med minilektionen'
    },
    goals: {
      h2: 'Hvorfor vil du lære japansk?',
      items: [
        ['tea', 590, 435, 'For at tale og læse', 'Du begynder fra nul eller genopfrisker det, du engang kunne. Du fortæller mig om din uge på japansk, og derfra kommer grammatikken. Senere læser vi noveller.', 'Se priserne', 'home#prices'],
        ['torii', 610, 450, 'For at rejse til Japan', 'Tag din rejseplan med, så øver vi, hvordan du køber en billet, bestiller et bord og forstår svaret.', 'Japan på seks lektioner', 'contact?goal=1'],
        ['brush', 570, 452, 'For at bestå JLPT', 'Vi arbejder med spørgsmål som dem til prøven. Du lærer at se, hvilket spor der udelukker et svar.', 'Forbered dig til prøven', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Hej, jeg hedder Mariko',
      p: ['Jeg har studeret japansk litteratur på Meiji-universitetet i Tokyo. I dag bor jeg i Spanien.',
        'På universitetet i München skrev mine studerende på japansk om restauranter, de kendte. Man husker bedre, hvordan man siger „det var lækkert“, når man stadig kan se retten for sig.',
        'I timerne taler vi japansk fra første dag. Hvis noget er uklart, forklarer jeg det på engelsk eller spansk.'],
      list: [['Jeg er medforfatter til <cite>Marugoto Gramática B1-2</cite>, Japan Foundations grammatik på spansk', 'marugoto'],
        ['Jeg har undervist på LMU og Münchens Tekniske Universitet', null],
        ['Jeg har gennemført en uddannelse på 420 timer i at undervise i japansk som fremmedsprog', null]]
    },
    reviews: {
      h2: 'Hvad eleverne siger',
      quote: '„Med hendes undervisning lader fremskridtene ikke vente på sig.“', by: 'En elev på Tusclasesparticulares. Oversat fra fransk.',
      p: 'De roser også tålmodigheden, de praktiske timer og at vi taler japansk fra begyndelsen.',
      line: '{rating} ud af 5 i {count} anmeldelser'
    }
  },
  prices: {
    h2: 'Priser',
    head: ['Lektion', '1 person', '2 personer'], each: '{x} pr. lektion', pp: '{x} pr. person', both: '{x} pr. person pr. lektion',
    rows: [['Hver uge, på det tidspunkt du vælger', '4 lektioner på 60 minutter om måneden', '{oneMonth}', '{twoMonth}'],
      ['En enkelt lektion', '60 minutter', '{one}', '{two}'],
      ['Japan på seks lektioner', '6 lektioner på 60 minutter før rejsen', '{oneTrip}', '{twoTrip}'],
      ['At bo i Japan, tolv lektioner', '12 lektioner på 60 minutter før flytningen', '{oneLive}', '{twoLive}']],
    more: [['group', 'Gruppe på 3 til 6.', '4 lektioner på 60 minutter om måneden. Pris pr. person.', '{groupMonth}', 'Til ventelisten', 'contact?wait=group'],
      ['club', 'Læseklub på japansk, fra N2.', 'En gang om måneden, 90 minutter, 4 til 8 personer. Pris pr. person.', '{readingClub}', 'Til ventelisten', 'contact?wait=club'],
      ['kids', 'Børn og unge.', '4 lektioner på 45 minutter om måneden.', '{kidsMonth}', '', ''],
      ['languages', 'Spansk, fransk og tysk.', '4 lektioner på 60 minutter om måneden.', '{oneMonth}', 'Gratis første lektion', 'contact?goal=10'],
      ['company', 'Virksomheder og skoler.', '60 minutter online, op til 6 personer.', 'fra {companyFrom}', 'Bed om et onlinekursus', 'contact?goal=6'],
      ['workshop', 'Workshop i Valencia.', 'En halv dag for virksomheder, skoler og foreninger.', 'fra {workshopFrom}', 'Bed om en workshop i Valencia', 'contact?goal=6'],
      ['gift', 'Gavekort.', 'En lektion, en måned eller et kursus. Gælder i tre år.', 'fra {one}', 'Bestil et gavekort', 'contact?goal=9']],
    next: 'Næste gruppe: {level}, {date}, {time} (spansk tid). Pladser: {places}.', zero: 'fra nul',
    note: 'Priser i {year} for nye elever. Du kan aflyse en lektion gratis indtil 24 timer før og stoppe planen ved udgangen af hver måned.',
    fx: 'Du betaler i euro. Beløbet i din valuta er omtrentligt.'
  },
  terms: { fifthTwo: 'For to personer koster den {x}.', makeUp: 'Aflyser du i tide, flytter vi lektionen til en anden dag inden for {x} dage.' },
  faqs: {
    h2: 'Ofte stillede spørgsmål',
    items: [
      ['Kan jeg begynde, hvis jeg ikke kan læse japansk?', 'Ja. Vi begynder med en enkel præsentation. De første tegn kommer med de ord, du allerede bruger.'],
      ['Hvilket sprog er timerne på?', 'Vi øver på japansk. Jeg forklarer på engelsk, spansk, fransk, tysk eller nederlandsk. Jeg taler ikke dansk, men du kan skrive til mig på dansk.'],
      ['Kan jeg tage lektioner fra et andet land?', 'Ja, fra et hvilket som helst land. Formularen viser mig dine tider i spansk tid. Prisen er den samme overalt.'],
      ['Hvordan betaler jeg?', 'Med {by}. Planen betaler du i begyndelsen af måneden. Den første lektion er gratis.'],
      ['Hvad hvis måneden har fem uger?', 'Planen indeholder fire lektioner. I den femte uge holder du pause eller tilføjer en lektion for {perLesson}.{fifthTwo}'],
      ['Hvad skal jeg bruge til en lektion online?', 'En computer eller tablet med kamera, internet og et hæfte.'],
      ['Er der en aldersgrænse?', 'Nej. Mine elever har været mellem 12 og 93 år.'],
      ['Hvad hvis jeg må aflyse en lektion?', 'Det er gratis indtil 24 timer før. Siger du til senere, betaler du halvdelen.{makeUp}'],
      ['Hvilken bog bruger vi?', 'Det afhænger af dit niveau og dit mål. Jeg kender lærebogen <cite>Marugoto</cite> godt, fordi jeg er medforfatter til dens grammatik på spansk til niveau B1-2.'],
      ['Vi er to på forskelligt niveau. Kan vi lære sammen?', 'Ja, hvis forskellen er lille. Det finder vi ud af i den første lektion.']
    ]
  },
  steps: [['一', 'ichi', 'Du skriver til mig', 'Fortæl mig, hvad du vil opnå, og hvilke tider der passer dig.'],
    ['二', 'ni', 'Vi har den første lektion', 'Den er online, varer {firstLessonMinutes} minutter og er gratis.'],
    ['三', 'san', 'Du får en plan', 'Jeg foreslår, hvad vi skal arbejde med og hvornår. Du bestemmer.']],
  talk: { h2: 'Hvad vil du gerne sige på japansk?', p: 'Fortæl mig om dit mål, gerne på dansk. Jeg svarer selv.' },
  mini: {
    title: 'Gratis minilektion i japansk på 5 minutter | Mariko Furuya',
    desc: 'Lidt japansk på fem minutter: læs et ord, sig, hvordan din ramen var, og tag det rigtige tog. Gratis og uden tilmelding.',
    h1: 'En minilektion i japansk',
    lead: 'Læs et ord, sig, hvordan din ramen var, og tag det rigtige tog. Det tager fem minutter, uden tilmelding.',
    read: { h2: 'Læs', p: 'Det er en ret, du kender. Se på tegnene, tænk dig om, og træk folien væk.', long: 'langt', note: 'Disse tegn hedder katakana. Med dem skriver man ord fra andre sprog.', done: 'Rāmen. Stregen gør vokalen foran længere.' },
    taste: { h2: 'Sig, hvordan det var', p: 'I går spiste du ramen i Tokyo. I dag spørger nogen, hvordan det var. Vælg en sætning, og se, hvordan slutningen ændrer sig.' },
    say: [['Det var lækkert', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> betyder „lækker“. Når det handler om i går, bliver det sidste <b lang="ja">い</b> til <b lang="ja">かった</b>.'],
      ['Det var stærkt', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> betyder „stærk“. Slutningen ændrer sig på samme måde.'],
      ['Det var ikke stærkt', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'For at sige „ikke“ bliver det sidste <b lang="ja">い</b> til <b lang="ja">くなかった</b>.'],
      ['Det var ikke godt', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Slutningen er den samme som i „det var ikke stærkt“. Nu kan du sige, hvad du syntes om en ret.']],
    train: { h2: 'Tag toget', p: 'Du står på perronen. Du spørger, om dette tog kører til Kyoto.', you: 'Du', staff: 'Stationspersonale', q: 'Hvad gør du?', opts: ['Jeg stiger på dette tog', 'Jeg venter på det næste'], right: 'Rigtigt. <b lang="ja">いいえ</b> betyder „nej“. <b lang="ja">次の電車</b> betyder „det næste tog“.', wrong: 'Det tog kører ikke til Kyoto. Svaret begynder med <b lang="ja">いいえ</b>, som betyder „nej“. Prøv igen.' },
    test: { h2: 'Tjek', p: 'Der er fire spørgsmål. Hvis du misser et, fører jeg dig til det trin, der forklarer det.' },
    start: 'Begynd',
    check: [['Hvordan læser man dette?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['„Det var lækkert“', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['„Det var ikke stærkt“', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Hvad betyder dette?', '次の電車', ['det næste tog', 'dette tog', 'det sidste tog', 'toget til Kyoto'], 3]],
    ok: 'Rigtigt!', no: 'Næsten. Svaret er:', back: 'Tilbage til trin {n}', done: 'Du har læst et ord, sagt din mening og taget toget på japansk.', doneP: 'I den første lektion siger vi det højt. Den er gratis og varer {firstLessonMinutes} minutter.', again: 'Gentag spørgsmålene', next: 'Næste'
  },
  test: { nojs: 'Denne del kræver JavaScript. Du kan også lave den med mig i den første lektion.' },
  contact: {
    heads: { company: 'Bed om et tilbud', gift: 'Giv lektioner i japansk i gave', wait: 'Skriv dig på ventelisten' },
    title: 'Book din gratis første lektion i japansk | Mariko Furuya',
    desc: 'Book din første lektion i japansk med Mariko Furuya: {firstLessonMinutes} minutter online, gratis. Fortæl mig om dit mål, dit niveau og dine tider.',
    goal: 'Hvad er du interesseret i?', goals: ['Japansk fra nul', 'Japansk til en rejse', 'Japansk til JLPT', 'Samtale eller genopfriskning', 'Japansk litteratur', 'Japansk til mine børn', 'Japansk til min virksomhed eller skole', 'Noget andet', 'Japansk til livet i Japan', 'En gave til en anden', 'Et andet sprog: spansk, fransk eller tysk'],
    level: 'Niveau', levels: ['intet', 'jeg læser kana', 'N5', 'N4', 'N3', 'N2 eller højere', 'det ved jeg ikke'],
    people: 'Hvem lærer', peoples: ['en person', 'to personer', 'en gruppe'], choose: 'Vælg',
    tz: 'Tidszone', explain: 'Sprog til forklaringer',
    when: 'Jeg kan',
    name: 'Navn', parent: 'Dit navn (forælder eller værge)', email: 'E-mail', message: 'Besked', optional: 'valgfrit', hint: 'For eksempel: jeg rejser i april med min søster.',
    any: 'Skriv på det sprog, du vil. Beskeden indeholder også et resumé på japansk til mig.',
    consent: 'Jeg bruger kun oplysningerne til at svare dig.', privacy: 'Privatliv',
    submit: 'Send', byWa: 'Send med WhatsApp', byMail: 'Åbn e-mailkladden', mailNote: ['Tryk på »Send« i dit mailprogram.', 'Jeg bekræfter selv tidspunktet.'], required: 'Udfyld dette felt.', badEmail: 'Skriv en fuld adresse, for eksempel anna@mail.dk.',
    ready: 'Din besked er klar', readyP: 'Hvis intet er åbnet, kan du her vælge, hvordan du sender den.', mail: 'E-mail', copy: 'Kopiér beskeden', copied: 'Kopieret', edit: 'Ret noget',
    sent: 'Beskeden er sendt', sentP: 'Jeg svarer med e-mail.', failed: 'Beskeden blev ikke sendt. Vælg en anden måde her.',
    direct: 'Vil du hellere skrive uden formular?', nojs: 'Formularen virker ikke i denne browser. Skriv til mig her:',
    giftFields: ['Hvad du vil give', 'Til (fornavn på gavekortet)', 'Skal være fremme senest', 'Fra (dit fornavn)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Antal personer', 'Hvad I skal bruge japansk til', 'For eksempel: vi får besøg fra Osaka og skriver e-mails til dem.', 'Skal bruges senest', 'Navn og virksomhed eller skole'],
    badDate: 'Vælg i dag eller en senere dag.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Du skriver til mig', 'Fortæl mig, hvem gaven er til, og hvad du vil give.'], ['Du får gavekortet', 'Efter betalingen sender jeg det via WhatsApp eller e-mail. Du kan printe det eller sende det videre.'], ['Startdatoen er fri', 'Modtageren skriver til mig og vælger et tidspunkt. Gavekortet gælder i tre år.']],
      company: [['Du skriver til mig', 'Hvis der ikke er en dato endnu, så lad feltet stå tomt.'], ['Du får et tilbud', 'Jeg foreslår et kursus eller en workshop og oplyser den samlede pris.'], ['Vi vælger datoerne', 'Lektionerne er online. I Valencia holder jeg også workshops på stedet.']],
      wait: [['Du skriver til mig', 'Fortæl mig, hvilket niveau du har, og hvilke tider der passer dig.'], ['Holdet samles', 'Når der er nok på dit niveau, skriver jeg til dig med dag og tid.'], ['Du bestemmer', 'Så siger du ja eller nej. Ventelisten er gratis.']]
    },
    gifts: ['En lektion', 'En måned, 4 lektioner', 'Japan på seks lektioner', 'Japan på seks lektioner, for to'],
    hello: 'Hej Mariko. Jeg vil gerne lære japansk.',
    wait: 'Venteliste', waitHint: 'For eksempel: jeg kan tirsdag og torsdag aften, fra marts.',
    companyLead: 'Fortæl mig, hvor mange det gælder, hvad de skal kunne på japansk, og hvornår. Jeg svarer med et forslag og en samlet pris.',
    giftLead: 'Skriv navnet, og hvilken dag du skal bruge gavekortet. Jeg svarer selv.',
    hellos: { gift: 'Hej Mariko. Jeg vil gerne give japanskundervisning i gave.', companies: 'Hej Mariko. Jeg er interesseret i japansk til en virksomhed.', kids: 'Hej Mariko. Jeg er interesseret i japansk for børn.' },
    waits: { group: 'Jeg vil gerne på ventelisten til en gruppe.', club: 'Jeg vil gerne på ventelisten til læseklubben.' },
    subject: 'Første lektion i japansk', subjectCompany: 'Japansk til en virksomhed', subjectCourse: 'Onlinekursus til en virksomhed eller skole',
    ask: ['Bed om et onlinekursus', 'Bed om en workshop i Valencia'], alone: 'Book en privatlektion i stedet',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Læseklubben er for personer fra N2. Vil du have en gratis første lektion i stedet?', group: 'Børn og unge underviser jeg for sig, uden for gruppen. Vil du have en gratis første lektion i stedet?' }
  },
  privacy: {
    title: 'Privatliv | Mariko Furuya', desc: 'Hvilke oplysninger siden bruger, og hvorfor.',
    h1: 'Privatliv', service: 'Formularen går gennem en tjeneste fra Google, som oversætter den til japansk for mig.',
    cal: 'Bookinger går gennem Cal.com, som skriver tiden i min kalender og sender dig bekræftelsen.',
    pay: 'Hvis du betaler med kort eller PayPal, går betalingen gennem Stripe eller PayPal. Jeg ser ikke dine kortoplysninger.',
    firebase: 'Siden ligger på Googles servere (Firebase Hosting). For at opdage misbrug gemmer Google besøgendes IP-adresse i nogle måneder. Google kan også behandle oplysninger i USA.',
    items: [['Ansvarlig', 'Mariko Furuya, japansklærer, Spanien.'],
      ['Hvilke oplysninger', 'Kun det, du skriver i formularen. Jeg bruger det til at svare dig og planlægge timerne. Vælger du WhatsApp eller Gmail, går beskeden gennem den tjeneste. For at læse den på japansk bruger jeg Google Oversæt. Jeg giver ikke dine oplysninger til andre.'],
      ['Retsgrundlag', 'Din henvendelse og, hvis vi går i gang, aftalen om timerne (artikel 6, stk. 1, litra b, i GDPR).'],
      ['Hvor længe', 'Så længe samtalen eller forløbet varer. Derefter sletter jeg dem, undtagen det, jeg efter loven skal gemme.'],
      ['Cookies', 'Siden bruger ingen cookies og måler ikke dine besøg. Ændrer du sproget, tekststørrelsen eller den mørke tilstand, husker din browser det. Skifter du sprog, mens du skriver, gemmer din browser teksten og de valgte tidspunkter i denne fane og udfylder formularen én gang. Efter ti minutter bruger den dem ikke længere. Skrifttyper og billeder kommer fra selve siden.'],
      ['Hosting', 'Siden ligger på GitHub Pages. GitHub kan af sikkerhedsgrunde gemme besøgendes IP-adresse. GitHub og Google kan også behandle oplysninger i USA.'],
      ['Dine rettigheder', 'Du kan bede mig om at vise, rette eller slette dine oplysninger, sende dig en kopi eller begrænse brugen af dem. Du kan også gøre indsigelse mod brugen eller klage til den spanske databeskyttelsesmyndighed (AEPD).']]
  },
  kana: {
    title: 'Tabel med hiragana og katakana til print | Mariko Furuya',
    desc: 'Tabel med hiragana og katakana med udtale, gratis til print. Dæk udtalen med den røde folie, lyt til hvert tegn, og test dig selv.',
    h1: 'Tabel med hiragana og katakana',
    lead: 'Her er de 46 grundtegn i hver stavelsesskrift med udtalen i rødt. Du kan printe tabellen gratis.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Dæk det røde med folien, og sig hver udtale. Hvis din enhed har en japansk stemme, kan du trykke på et tegn for at høre det.',
    print: 'Print tabellen', link: 'Læs dit første ord',
    h2: 'Sådan lærer du dem',
    p: ['Begynd med en række om dagen: a, i, u, e, o. Skriv hvert tegn fem gange, og sig lyden højt.',
      'Hiragana bruges til japanske ord og grammatik. Katakana bruges til ord fra andre sprog, som <span lang="ja">ラーメン</span>.',
      'To små streger ændrer lyden: <span lang="ja">か</span> (ka) bliver til <span lang="ja">が</span> (ga). En lille cirkel gør <span lang="ja">は</span> (ha) til <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Book din gratis lektion', pick: 'Vælg et tidspunkt', hint: 'Du kan markere op til tre. Jeg bekræfter et af dem i en besked.',
    zone: 'Tider i {x}', change: 'Skift tidszone', none: 'Passer ingen af dem? Skriv i beskeden, hvornår du kan.', remove: 'Fjern',
    live: 'Tiden bliver booket med det samme.', loading: 'Leder efter ledige tider…', go: 'Book lektionen', done: 'Lektionen er booket',
    doneP: 'Du får en e-mail med linket til videoopkaldet. Der kan du også ændre eller aflyse tiden.', taken: 'Den tid er lige blevet taget. Vælg en anden.'
  },
  pay: {
    title: 'Betal for lektioner | Mariko Furuya',
    desc: 'Side til betaling af lektioner i japansk hos Mariko Furuya.',
    h1: 'Betal for lektioner', lead: 'Vælg det, vi har aftalt.', first: ['Har vi ikke talt sammen endnu?', 'Book den gratis lektion'],
    what: 'Hvad du betaler for', other: 'Andet beløb', amount: 'Beløb i euro', badAmount: 'Skriv beløbet sådan: 85 eller 85,50.', badLink: 'Jeg kunne ikke genkende dette betalingslink. Vælg din lektion, og tjek det samlede beløb.', month: '{x} om måneden', total: 'I alt',
    card: 'Betal med kort', cardP: 'Stripes sikre side åbner. Afhængigt af landet kan du også betale med Apple Pay eller Google Pay. Jeg ser ikke dine kortoplysninger.',
    renew: 'Planen trækkes hver måned, indtil du stopper den.', once: 'Beløbet er allerede udfyldt. Intet fornyes automatisk.', paypal: 'Betal med PayPal', bizum: 'Bizum (Spanien): {x}',
    plan: 'Ugeplan', by: { card: 'kort', transfer: 'bankoverførsel', paypal: 'PayPal', bizum: 'Bizum (Spanien)' },
    askP: 'Du kan betale med {byMessage}. Bed mig om oplysningerne, så sender jeg dem i en besked.', askWa: 'Bed om oplysningerne på WhatsApp', askMail: 'Bed om oplysningerne pr. e-mail',
    hello: 'Hej Mariko. Jeg vil gerne betale: {x}. Kan du sende mig oplysningerne?',
    stopH2: 'Stop planen eller fortryd aftalen', stopP: 'Du kan stoppe planen ved udgangen af hver måned. I de første 14 dage kan du fortryde aftalen. Så betaler du en fjerdedel af månedsprisen for hver lektion, vi har haft.', stopEx: 'Efter én lektion i din plan til {oneMonth} betaler du {perLesson}. De andre {refund} betaler jeg tilbage.',
    withdrawH2: 'Fortryd aftalen', withdrawP: 'I de første 14 dage kan du fortryde aftalen. Så betaler du kun for de lektioner, vi har haft.',
    stopWhat: 'Jeg vil gerne', stops: ['stoppe planen ved månedens udgang', 'fortryde aftalen'], stopHello: 'Hej Mariko. Det er {n}. Jeg vil gerne {x}.',
    stopWa: 'Bekræft på WhatsApp', stopMail: 'Bekræft pr. e-mail', portal: 'Se eller stop den månedlige betaling'
  }
};
