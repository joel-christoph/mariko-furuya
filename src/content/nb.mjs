export default {
  code: 'nb', name: 'Norsk', og: 'nb_NO', compact: true,
  slugs: { home: '', mini: 'minitime', kana: 'hiragana-katakana-tabell', contact: 'kontakt', privacy: 'personvern', pay: 'betal' },
  ui: {
    skip: 'Gå til innholdet', menu: 'Meny', language: 'Språk', newTab: 'åpnes i en ny fane', more: 'Flere sider', source: 'Kilde',
    place: 'På nett i hele verden, ved oppmøte etter avtale', here: 'Nettstedet på norsk', size: 'Tekststørrelse', smaller: 'Mindre tekst', larger: 'Større tekst', dark: 'Mørk modus', light: 'Lys modus',
    nav: { 'home#prices': 'Priser', mini: 'Minitime', 'home#me': 'Om meg', kana: 'Hiragana' },
    cta: 'Gratis første time', ctaLong: 'Bestill {firstLessonMinutes} minutter gratis', tryMini: 'Prøv en 5-minutters leksjon', speaks: 'Jeg underviser på engelsk, spansk, fransk, tysk, nederlandsk og japansk.',
    sheetGrip: 'Dra i den røde folien', sheetName: 'Rød folie', sheetOn: 'Løsningene er dekket', sheetOff: 'Løsningene vises', sheetCover: 'Dekk det røde', sheetUncover: 'Ta bort folien',
    listen: 'Lytt', voice: 'Stemmen er den automatiske stemmen på enheten din.', noVoice: 'Enheten din har ingen japansk stemme. I den første timen hører du meg.'
  },
  foot: { kana: 'Tabell med hiragana og katakana', mini: 'Minitime', contact: 'Kontakt', privacy: 'Personvern', pay: 'Betal for timer' },
  home: {
    title: 'Japanskundervisning på nett med japansk lærer | Mariko Furuya',
    desc: 'Japanskundervisning på nett med en japansk lærer, medforfatter av en grammatikk fra Japan Foundation i Madrid. For én eller to. Første time er gratis.',
    h1: 'Snakk japansk fra første time',
    lead: 'Jeg heter Mariko og er lærer fra Japan med mer enn 15 års erfaring. Fortell meg hva du gjerne vil si på japansk, så øver vi på det sammen. Jeg forklarer på engelsk, spansk, fransk, tysk eller nederlandsk.',
    after: 'Én enkelt time koster {one}. Fire timer i måneden koster {oneMonth}.', afterLink: 'Priser for to og for grupper',
    proof: ['{rating} av 5 i {count} anmeldelser fra elever', 'Medforfatter av <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid'],
    study: {
      q: 'Dette ordet kan du allerede. Hva står det?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'I Japan har mange lærebøker løsningene trykt i rødt. Under en rød folie forsvinner det røde. Slik tester man seg selv.',
      done: 'Emoji. Du har nettopp lest ditt første ord på japansk.', doneCta: 'Fortsett med minitimen'
    },
    goals: {
      h2: 'Hvorfor vil du lære japansk?',
      items: [
        ['tea', 590, 435, 'For å snakke og lese', 'Du begynner fra null eller tar opp igjen det du en gang kunne. Du forteller meg om uken din på japansk, og derfra kommer grammatikken. Senere leser vi noveller.', 'Se prisene', 'home#prices'],
        ['torii', 610, 450, 'For å reise til Japan', 'Ta med reiseplanen, så øver vi på å kjøpe billett, bestille bord og forstå svaret.', 'Japan på seks undervisningstimer', 'contact?goal=1'],
        ['brush', 570, 452, 'For å bestå JLPT', 'Vi jobber med spørsmål som dem på prøven. Du lærer å se hvilket hint som utelukker et svar.', 'Forbered deg til prøven', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Hei, jeg heter Mariko',
      p: ['Jeg har studert japansk litteratur ved Meiji-universitetet i Tokyo. I dag bor jeg i Spania.',
        'På universitetet i München skrev studentene mine på japansk om restauranter de kjente. Det er lettere å huske hvordan man sier «det var kjempegodt» når man ser retten for seg.',
        'I timene snakker vi japansk fra første dag. Hvis noe er uklart, forklarer jeg det på engelsk eller spansk.'],
      list: [['Jeg er medforfatter av <cite>Marugoto Gramática B1-2</cite>, Japan Foundations grammatikk på spansk', 'marugoto'],
        ['Jeg har undervist ved LMU og Det tekniske universitetet i München', null],
        ['Jeg har fullført en utdanning på 420 timer i å undervise i japansk som fremmedspråk', null]]
    },
    reviews: {
      h2: 'Hva elevene sier',
      quote: '«Med hennes undervisning lar ikke fremgangen vente på seg.»', by: 'En elev på Tusclasesparticulares. Oversatt fra fransk.',
      p: 'De roser også tålmodigheten, de praktiske timene og at vi snakker japansk fra starten.',
      line: '{rating} av 5 i {count} anmeldelser'
    }
  },
  prices: {
    h2: 'Priser',
    head: ['Time', '1 person', '2 personer'], each: '{x} per time', pp: '{x} per person', both: '{x} per person per time',
    rows: [['Hver uke, på tidspunktet du velger', '4 timer på 60 minutter i måneden', '{oneMonth}', '{twoMonth}'],
      ['Én enkelt time', '60 minutter', '{one}', '{two}'],
      ['Japan på seks undervisningstimer', '6 timer på 60 minutter før reisen', '{oneTrip}', '{twoTrip}'],
      ['Bo i Japan, tolv undervisningstimer', '12 timer på 60 minutter før flyttingen', '{oneLive}', '{twoLive}']],
    more: [['group', 'Gruppe på 3 til 6.', '4 timer på 60 minutter i måneden. Pris per person.', '{groupMonth}', 'Til ventelisten', 'contact?wait=group'],
      ['club', 'Leseklubb på japansk, fra N2.', 'Én gang i måneden, 90 minutter, 4 til 8 personer. Pris per person.', '{readingClub}', 'Til ventelisten', 'contact?wait=club'],
      ['kids', 'Barn og ungdom.', '4 timer på 45 minutter i måneden.', '{kidsMonth}', '', ''],
      ['languages', 'Spansk, fransk og tysk.', '4 timer på 60 minutter i måneden.', '{oneMonth}', 'Gratis første time', 'contact?goal=10'],
      ['company', 'Bedrifter og skoler.', '60 minutter på nett, opptil 6 personer.', 'fra {companyFrom}', 'Be om et nettkurs', 'contact?goal=6'],
      ['workshop', 'Workshop i Valencia.', 'En halv dag for bedrifter, skoler og foreninger.', 'fra {workshopFrom}', 'Be om en workshop i Valencia', 'contact?goal=6'],
      ['gift', 'Gavekort.', 'Én time, én måned eller et kurs. Gjelder i tre år.', 'fra {one}', 'Bestill et gavekort', 'contact?goal=9']],
    next: 'Neste gruppe: {level}, {date}, {time} (spansk tid). Plasser: {places}.', zero: 'fra null',
    note: 'Priser i {year} for nye elever. Du kan avlyse en time gratis inntil 24 timer før og avslutte planen ved slutten av hver måned.',
    fx: 'Du betaler i euro. Beløpet i din valuta er omtrentlig.'
  },
  terms: { fifthTwo: 'For to personer koster den {x}.', makeUp: 'Avlyser du i tide, flytter vi timen til en annen dag innen {x} dager.' },
  faqs: {
    h2: 'Vanlige spørsmål',
    items: [
      ['Kan jeg begynne hvis jeg ikke kan lese japansk?', 'Ja. Vi begynner med en enkel presentasjon. De første tegnene kommer med ordene du allerede bruker.'],
      ['Hvilket språk er timene på?', 'Vi øver på japansk. Jeg forklarer på engelsk, spansk, fransk, tysk eller nederlandsk. Jeg snakker ikke norsk, men du kan skrive til meg på norsk.'],
      ['Kan jeg ta timer fra et annet land?', 'Ja, fra hvilket som helst land. Skjemaet viser meg tidene dine i spansk tid. Prisen er den samme overalt.'],
      ['Hvordan betaler jeg?', 'Med {by}. Planen betaler du i begynnelsen av måneden. Den første timen er gratis.'],
      ['Hva om måneden har fem uker?', 'Planen inneholder fire timer. I den femte uken tar du pause eller legger til en time for {perLesson}.{fifthTwo}'],
      ['Hva trenger jeg til en time på nett?', 'En datamaskin eller et nettbrett med kamera, internett og en skrivebok.'],
      ['Er det en aldersgrense?', 'Nei. Elevene mine har vært mellom 12 og 93 år.'],
      ['Hva om jeg må avlyse en time?', 'Det er gratis inntil 24 timer før. Sier du fra senere, betaler du halvparten.{makeUp}'],
      ['Hvilken bok bruker vi?', 'Det kommer an på nivået og målet ditt. Læreboken <cite>Marugoto</cite> kjenner jeg godt, fordi jeg er medforfatter av grammatikken på spansk for nivå B1-2.'],
      ['Vi er to på ulikt nivå. Kan vi lære sammen?', 'Ja, hvis forskjellen er liten. Det ser vi i den første timen.']
    ]
  },
  steps: [['一', 'ichi', 'Du skriver til meg', 'Fortell meg hva du vil oppnå, og hvilke tider som passer.'],
    ['二', 'ni', 'Vi har den første timen', 'Den er på nett, varer i {firstLessonMinutes} minutter og er gratis.'],
    ['三', 'san', 'Du får en plan', 'Jeg foreslår hva vi skal jobbe med og når. Du bestemmer.']],
  talk: { h2: 'Hva vil du gjerne si på japansk?', p: 'Fortell meg om målet ditt, gjerne på norsk. Jeg svarer selv.' },
  mini: {
    title: 'Gratis minitime i japansk på 5 minutter | Mariko Furuya',
    desc: 'Litt japansk på fem minutter: les et ord, si hvordan ramenen var, og ta riktig tog. Gratis og uten registrering.',
    h1: 'En minitime i japansk',
    lead: 'Les et ord, si hvordan ramenen var, og ta riktig tog. Det tar fem minutter, uten registrering.',
    read: { h2: 'Les', p: 'Det er en rett du kjenner. Se på tegnene, tenk deg om, og dra bort folien.', long: 'langt', note: 'Disse tegnene heter katakana. Med dem skriver man ord fra andre språk.', done: 'Rāmen. Streken gjør vokalen foran lengre.' },
    taste: { h2: 'Si hvordan det var', p: 'I går spiste du ramen i Tokyo. I dag spør noen hvordan det var. Velg en setning, og se hvordan slutten endrer seg.' },
    say: [['Det var kjempegodt', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> betyr «kjempegod». Når det gjelder i går, blir den siste <b lang="ja">い</b> til <b lang="ja">かった</b>.'],
      ['Det var sterkt', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> betyr «sterk». Slutten endrer seg på samme måte.'],
      ['Det var ikke sterkt', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'For å si «ikke» blir den siste <b lang="ja">い</b> til <b lang="ja">くなかった</b>.'],
      ['Det var ikke godt', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Slutten er den samme som i «det var ikke sterkt». Nå kan du si hva du syntes om en rett.']],
    train: { h2: 'Ta toget', p: 'Du står på perrongen. Du spør om dette toget går til Kyoto.', you: 'Du', staff: 'Stasjonsansatt', q: 'Hva gjør du?', opts: ['Jeg går på dette toget', 'Jeg venter på det neste'], right: 'Riktig. <b lang="ja">いいえ</b> betyr «nei». <b lang="ja">次の電車</b> betyr «det neste toget».', wrong: 'Det toget går ikke til Kyoto. Svaret begynner med <b lang="ja">いいえ</b>, som betyr «nei». Prøv igjen.' },
    test: { h2: 'Sjekk', p: 'Det er fire spørsmål. Bommer du på ett, tar jeg deg til steget som forklarer det.' },
    start: 'Start',
    check: [['Hvordan leser man dette?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['«Det var kjempegodt»', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['«Det var ikke sterkt»', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Hva betyr dette?', '次の電車', ['det neste toget', 'dette toget', 'det siste toget', 'toget til Kyoto'], 3]],
    ok: 'Riktig!', no: 'Nesten. Svaret er:', back: 'Tilbake til steg {n}', done: 'Du har lest et ord, sagt hva du mente, og tatt toget på japansk.', doneP: 'I den første timen sier vi det høyt. Den er gratis og varer i {firstLessonMinutes} minutter.', again: 'Gjenta spørsmålene', next: 'Neste'
  },
  test: { nojs: 'Denne delen trenger JavaScript. Du kan også gjøre den med meg i den første timen.' },
  contact: {
    heads: { company: 'Be om et tilbud', gift: 'Gi japansktimer i gave', wait: 'Sett deg på ventelisten' },
    title: 'Bestill gratis første time i japansk | Mariko Furuya',
    desc: 'Bestill den første japansktimen med Mariko Furuya: {firstLessonMinutes} minutter på nett, gratis. Fortell meg om målet, nivået og tidene dine.',
    goal: 'Hva er du interessert i?', goals: ['Japansk fra null', 'Japansk til en reise', 'Japansk til JLPT', 'Samtale eller oppfriskning', 'Japansk litteratur', 'Japansk for barna mine', 'Japansk for bedriften eller skolen min', 'Noe annet', 'Japansk for å bo i Japan', 'En gave til noen', 'Et annet språk: spansk, fransk eller tysk'],
    level: 'Nivå', levels: ['ingen', 'jeg leser kana', 'N5', 'N4', 'N3', 'N2 eller høyere', 'vet ikke'],
    people: 'Hvem lærer', peoples: ['én person', 'to personer', 'en gruppe'], choose: 'Velg',
    tz: 'Tidssone', explain: 'Språk for forklaringer',
    when: 'Jeg kan',
    name: 'Navn', parent: 'Navnet ditt (forelder eller foresatt)', email: 'E-post', message: 'Melding', optional: 'valgfritt', hint: 'For eksempel: jeg reiser i april med søsteren min.',
    any: 'Skriv på det språket du vil. Meldingen inneholder også et sammendrag på japansk til meg.',
    consent: 'Jeg bruker opplysningene bare til å svare deg.', privacy: 'Personvern',
    submit: 'Send', byWa: 'Send med WhatsApp', byMail: 'Åpne e-postutkastet', mailNote: ['Trykk på «Send» i e-postprogrammet ditt.', 'Jeg bekrefter tidspunktet selv.'], required: 'Fyll ut dette feltet.', badEmail: 'Skriv en fullstendig adresse, for eksempel anna@mail.no.',
    ready: 'Meldingen din er klar', readyP: 'Hvis ingenting har åpnet seg, velger du her hvordan du sender den.', mail: 'E-post', copy: 'Kopier meldingen', copied: 'Kopiert', edit: 'Endre noe',
    sent: 'Meldingen er sendt', sentP: 'Jeg svarer på e-post.', failed: 'Meldingen ble ikke sendt. Velg en annen måte her.',
    direct: 'Vil du heller skrive uten skjema?', nojs: 'Skjemaet virker ikke i denne nettleseren. Skriv til meg her:',
    giftFields: ['Hva du vil gi', 'Til (fornavn på gavekortet)', 'Må være fremme senest', 'Fra (fornavnet ditt)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Antall personer', 'Hva dere trenger japansk til', 'For eksempel: vi får besøk fra Osaka og skriver e-post til dem.', 'Trengs senest', 'Navn og bedrift eller skole'],
    badDate: 'Velg i dag eller en senere dag.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Du skriver til meg', 'Fortell meg hvem gaven er til, og hva du vil gi.'], ['Du får gavekortet', 'Etter betalingen sender jeg det på WhatsApp eller e-post. Du kan skrive det ut eller sende det videre.'], ['Startdatoen er fri', 'Den som får kortet, skriver til meg og velger et tidspunkt. Gavekortet gjelder i tre år.']],
      company: [['Du skriver til meg', 'Hvis det ikke finnes noen dato ennå, lar du feltet stå tomt.'], ['Du får et tilbud', 'Jeg foreslår et kurs eller en workshop og oppgir totalprisen.'], ['Vi velger datoene', 'Timene er på nett. I Valencia holder jeg også workshoper på stedet.']],
      wait: [['Du skriver til meg', 'Fortell meg hvilket nivå du har, og hvilke tider som passer.'], ['Gruppen samles', 'Når det er nok personer på ditt nivå, skriver jeg til deg med dag og tid.'], ['Du bestemmer', 'Da sier du ja eller nei. Ventelisten er gratis.']]
    },
    gifts: ['Én time', 'Én måned, 4 timer', 'Japan på seks undervisningstimer', 'Japan på seks undervisningstimer, for to'],
    hello: 'Hei, Mariko. Jeg vil gjerne lære japansk.',
    wait: 'Venteliste', waitHint: 'For eksempel: jeg kan tirsdag og torsdag kveld, fra mars.',
    companyLead: 'Fortell meg hvor mange det gjelder, hva de må kunne gjøre på japansk og til når. Jeg svarer med et forslag og en totalpris.',
    giftLead: 'Skriv navnet og hvilken dag du trenger gavekortet. Jeg svarer selv.',
    hellos: { gift: 'Hei, Mariko. Jeg vil gjerne gi japansktimer i gave.', companies: 'Hei, Mariko. Jeg er interessert i japansk for en bedrift.', kids: 'Hei, Mariko. Jeg er interessert i japansk for barn.' },
    waits: { group: 'Jeg vil gjerne stå på ventelisten til en gruppe.', club: 'Jeg vil gjerne stå på ventelisten til leseklubben.' },
    subject: 'Første japansktime', subjectCompany: 'Japansk for en bedrift', subjectCourse: 'Nettkurs for en bedrift eller skole',
    ask: ['Be om et nettkurs', 'Be om en workshop i Valencia'], alone: 'Bestill en privattime i stedet',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Leseklubben er for personer fra N2. Vil du ha en gratis første time i stedet?', group: 'Barn og ungdom underviser jeg for seg, utenom gruppen. Vil du ha en gratis første time i stedet?' }
  },
  privacy: {
    title: 'Personvern | Mariko Furuya', desc: 'Hvilke opplysninger nettstedet bruker, og hvorfor.',
    h1: 'Personvern', service: 'Skjemaet går gjennom en tjeneste fra Google som oversetter det til japansk for meg.',
    cal: 'Bestillinger går gjennom Cal.com, som skriver tiden inn i kalenderen min og sender deg bekreftelsen.',
    pay: 'Hvis du betaler med kort eller PayPal, går betalingen gjennom Stripe eller PayPal. Jeg ser ikke kortopplysningene dine.',
    firebase: 'Nettstedet ligger på serverne til Google (Firebase Hosting). For å oppdage misbruk lagrer Google IP-adressen til besøkende i noen måneder. Google kan også behandle opplysninger i USA.',
    items: [['Ansvarlig', 'Mariko Furuya, japansklærer, Spania.'],
      ['Hvilke opplysninger', 'Bare det du skriver i skjemaet. Jeg bruker det til å svare deg og planlegge timene. Velger du WhatsApp eller Gmail, går meldingen gjennom den tjenesten. For å lese den på japansk bruker jeg Google Oversetter. Jeg gir ikke opplysningene dine til andre.'],
      ['Rettslig grunnlag', 'Forespørselen din og, hvis vi begynner, avtalen om timene (artikkel 6 nr. 1 bokstav b i GDPR).'],
      ['Hvor lenge', 'Så lenge samtalen eller kurset varer. Deretter sletter jeg dem, bortsett fra det loven krever at jeg tar vare på.'],
      ['Informasjonskapsler', 'Nettstedet bruker ingen informasjonskapsler og måler ikke besøkene dine. Endrer du språket, tekststørrelsen eller mørk modus, husker nettleseren din det. Bytter du språk mens du skriver, beholder nettleseren din teksten og de valgte tidspunktene i denne fanen og fyller ut skjemaet én gang. Etter ti minutter bruker den dem ikke lenger. Skrifter og bilder kommer fra selve nettstedet.'],
      ['Drift', 'Nettstedet ligger på GitHub Pages. GitHub kan av sikkerhetsgrunner lagre IP-adressen til besøkende. GitHub og Google kan også behandle opplysninger i USA.'],
      ['Rettighetene dine', 'Du kan be meg om å vise, rette eller slette opplysningene dine, sende deg en kopi eller begrense bruken av dem. Du kan også protestere mot bruken eller klage til det spanske datatilsynet (AEPD).']]
  },
  kana: {
    title: 'Tabell med hiragana og katakana til utskrift | Mariko Furuya',
    desc: 'Tabell med hiragana og katakana med uttale, gratis å skrive ut. Dekk uttalen med den røde folien, lytt til hvert tegn og test deg selv.',
    h1: 'Tabell med hiragana og katakana',
    lead: 'Dette er de 46 grunntegnene i hver stavelsesskrift, med uttalen i rødt. Du kan skrive ut tabellen gratis.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Dekk det røde med folien, og si hver uttale. Har enheten din en japansk stemme, kan du trykke på et tegn for å høre det.',
    print: 'Skriv ut tabellen', link: 'Les ditt første ord',
    h2: 'Slik lærer du dem',
    p: ['Begynn med én rad om dagen: a, i, u, e, o. Skriv hvert tegn fem ganger og si lyden høyt.',
      'Hiragana brukes til japanske ord og grammatikk. Katakana brukes til ord fra andre språk, som <span lang="ja">ラーメン</span>.',
      'To små streker endrer lyden: <span lang="ja">か</span> (ka) blir <span lang="ja">が</span> (ga). En liten ring gjør <span lang="ja">は</span> (ha) til <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Bestill en gratis time', pick: 'Velg et tidspunkt', hint: 'Du kan merke av opptil tre. Jeg bekrefter ett av dem i en melding.',
    zone: 'Tider i {x}', change: 'Endre tidssone', none: 'Passer ingen av dem? Skriv i meldingen når du kan.', remove: 'Fjern',
    live: 'Timen blir bestilt med en gang.', loading: 'Ser etter ledige tider…', go: 'Bestill timen', done: 'Timen er bestilt',
    doneP: 'Du får en e-post med lenken til videosamtalen. Der kan du også endre eller avlyse timen.', taken: 'Den tiden ble nettopp tatt. Velg en annen.'
  },
  pay: {
    title: 'Betal for timer | Mariko Furuya',
    desc: 'Side for å betale for japansktimer med Mariko Furuya.',
    h1: 'Betal for timer', lead: 'Velg det vi har avtalt.', first: ['Har vi ikke snakket sammen ennå?', 'Bestill en gratis time'],
    what: 'Hva du betaler for', other: 'Annet beløp', amount: 'Beløp i euro', badAmount: 'Skriv beløpet slik: 85 eller 85,50.', badLink: 'Jeg kjente ikke igjen denne betalingslenken. Velg timen din, og sjekk totalbeløpet.', month: '{x} i måneden', total: 'Totalt',
    card: 'Betal med kort', cardP: 'Den sikre siden til Stripe åpnes. Avhengig av landet kan du også betale med Apple Pay eller Google Pay. Jeg ser ikke kortopplysningene dine.',
    renew: 'Planen trekkes hver måned til du avslutter den.', once: 'Beløpet er allerede fylt ut. Ingenting fornyes automatisk.', paypal: 'Betal med PayPal', bizum: 'Bizum (Spania): {x}',
    plan: 'Ukeplan', by: { card: 'kort', transfer: 'bankoverføring', paypal: 'PayPal', bizum: 'Bizum (Spania)' },
    askP: 'Du kan betale med {byMessage}. Be meg om opplysningene, så sender jeg dem i en melding.', askWa: 'Be om opplysningene på WhatsApp', askMail: 'Be om opplysningene på e-post',
    hello: 'Hei, Mariko. Jeg vil betale: {x}. Kan du sende meg opplysningene?',
    stopH2: 'Avslutt planen eller angre avtalen', stopP: 'Du kan avslutte planen ved slutten av hver måned. De første 14 dagene kan du angre avtalen. Da betaler du en fjerdedel av månedsprisen for hver time vi har hatt.', stopEx: 'Etter én time i planen din til {oneMonth} betaler du {perLesson}. De andre {refund} betaler jeg tilbake.',
    withdrawH2: 'Angre avtalen', withdrawP: 'De første 14 dagene kan du angre avtalen. Da betaler du bare for timene vi har hatt.',
    stopWhat: 'Jeg vil', stops: ['avslutte planen ved slutten av måneden', 'angre avtalen'], stopHello: 'Hei, Mariko. Dette er {n}. Jeg vil {x}.',
    stopWa: 'Bekreft på WhatsApp', stopMail: 'Bekreft på e-post', portal: 'Se eller avslutt den månedlige betalingen'
  }
};
