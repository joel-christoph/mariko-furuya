export default {
  code: 'sv', name: 'Svenska', og: 'sv_SE', compact: true,
  slugs: { home: '', mini: 'minilektion', kana: 'hiragana-katakana-tabell', contact: 'kontakt', privacy: 'integritet', pay: 'betala' },
  ui: {
    skip: 'Hoppa till innehållet', menu: 'Meny', language: 'Språk', newTab: 'öppnas i en ny flik', more: 'Fler sidor', source: 'Källa',
    place: 'Online i hela världen, på plats enligt överenskommelse', here: 'Webbplatsen på svenska', size: 'Textstorlek', smaller: 'Mindre text', larger: 'Större text', dark: 'Mörkt läge', light: 'Ljust läge',
    nav: { 'home#prices': 'Priser', mini: 'Minilektion', 'home#me': 'Om mig', kana: 'Hiragana' },
    cta: 'Gratis första lektion', ctaLong: 'Boka {firstLessonMinutes} minuter gratis', tryMini: 'Prova en 5-minuterslektion', speaks: 'Jag undervisar på engelska, spanska, franska, tyska, nederländska och japanska.',
    sheetGrip: 'Dra i den röda plasten', sheetName: 'Röd plast', sheetOn: 'Lösningarna är täckta', sheetOff: 'Lösningarna syns', sheetCover: 'Täck det röda', sheetUncover: 'Ta bort plasten',
    listen: 'Lyssna', voice: 'Rösten är den automatiska rösten i din enhet.', noVoice: 'Din enhet har ingen japansk röst. På första lektionen hör du mig.'
  },
  foot: { kana: 'Tabell med hiragana och katakana', mini: 'Minilektion', contact: 'Kontakt', privacy: 'Integritet', pay: 'Betala lektioner' },
  home: {
    title: 'Lektioner i japanska online med infödd lärare | Mariko Furuya',
    desc: 'Lektioner i japanska online med en infödd lärare, medförfattare till en grammatik från Japan Foundation. För en eller två. Första lektionen är gratis.',
    h1: 'Tala japanska från första lektionen',
    lead: 'Jag heter Mariko och är lärare från Japan med mer än 15 års erfarenhet. Berätta vad du skulle vilja säga på japanska, så övar vi på det tillsammans. Jag förklarar på engelska, spanska, franska, tyska eller nederländska.',
    after: 'En enstaka lektion kostar {one}. Fyra lektioner i månaden kostar {oneMonth}.', afterLink: 'Priser för två och för grupper',
    proof: ['{rating} av 5 i {count} omdömen från elever', 'Medförfattare till <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid'],
    study: {
      q: 'Det här ordet kan du redan. Vad står det?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'I Japan har många läroböcker lösningarna tryckta i rött. Under en röd plast försvinner det röda. Så förhör man sig själv.',
      done: 'Emoji. Du har precis läst ditt första ord på japanska.', doneCta: 'Fortsätt med minilektionen'
    },
    goals: {
      h2: 'Varför vill du lära dig japanska?',
      items: [
        ['tea', 590, 435, 'För att tala och läsa', 'Du börjar från noll eller tar upp det du en gång kunde. Du berättar om din vecka på japanska, och därifrån kommer grammatiken. Senare läser vi noveller.', 'Se priserna', 'home#prices'],
        ['torii', 610, 450, 'För att resa till Japan', 'Ta med din resplan så övar vi på att köpa en biljett, boka ett bord och förstå svaret.', 'Japan på sex lektioner', 'contact?goal=1'],
        ['brush', 570, 452, 'För att klara JLPT', 'Vi arbetar med frågor som på provet. Du lär dig se vilken ledtråd som utesluter ett svar.', 'Förbered dig för provet', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Hej, jag heter Mariko',
      p: ['Jag har studerat japansk litteratur vid Meiji-universitetet i Tokyo. I dag bor jag i Spanien.',
        'På universitetet i München skrev mina studenter på japanska om restauranger som de kände till. Det är lättare att minnas hur man säger ”det var gott” när man ser maträtten framför sig.',
        'På lektionerna talar vi japanska från första dagen. Om något är oklart förklarar jag det på engelska eller spanska.'],
      list: [['Jag är medförfattare till <cite>Marugoto Gramática B1-2</cite>, Japan Foundations grammatik på spanska', 'marugoto'],
        ['Jag har undervisat vid LMU och Münchens tekniska universitet', null],
        ['Jag har gått en utbildning på 420 timmar i att undervisa i japanska som främmande språk', null]]
    },
    reviews: {
      h2: 'Vad eleverna säger',
      quote: '”Med hennes undervisning låter framstegen inte vänta på sig.”', by: 'En elev på Tusclasesparticulares. Översatt från franska.',
      p: 'De uppskattar också tålamodet, de praktiska lektionerna och att vi talar japanska från början.',
      line: '{rating} av 5 i {count} omdömen'
    }
  },
  prices: {
    h2: 'Priser',
    head: ['Lektion', '1 person', '2 personer'], each: '{x} per lektion', pp: '{x} per person', both: '{x} per person och lektion',
    rows: [['Varje vecka, på en tid du väljer', '4 lektioner på 60 minuter i månaden', '{oneMonth}', '{twoMonth}'],
      ['En enstaka lektion', '60 minuter', '{one}', '{two}'],
      ['Japan på sex lektioner', '6 lektioner på 60 minuter före resan', '{oneTrip}', '{twoTrip}'],
      ['Bo i Japan, tolv lektioner', '12 lektioner på 60 minuter före flytten', '{oneLive}', '{twoLive}']],
    more: [['group', 'Grupp med 3 till 6.', '4 lektioner på 60 minuter i månaden. Pris per person.', '{groupMonth}', 'Till väntelistan', 'contact?wait=group'],
      ['club', 'Läsecirkel på japanska, från N2.', 'En gång i månaden, 90 minuter, 4 till 8 personer. Pris per person.', '{readingClub}', 'Till väntelistan', 'contact?wait=club'],
      ['kids', 'Barn och tonåringar.', '4 lektioner på 45 minuter i månaden.', '{kidsMonth}', '', ''],
      ['languages', 'Spanska, franska och tyska.', '4 lektioner på 60 minuter i månaden.', '{oneMonth}', 'Gratis första lektion', 'contact?goal=10'],
      ['company', 'Företag och skolor.', '60 minuter online, upp till 6 personer.', 'från {companyFrom}', 'Be om en onlinekurs', 'contact?goal=6'],
      ['workshop', 'Workshop i Valencia.', 'En halv dag för företag, skolor och föreningar.', 'från {workshopFrom}', 'Be om en workshop i Valencia', 'contact?goal=6'],
      ['gift', 'Presentkort.', 'En lektion, en månad eller en kurs. Gäller i tre år.', 'från {one}', 'Beställ ett presentkort', 'contact?goal=9']],
    next: 'Nästa grupp: {level}, {date}, {time} (spansk tid). Platser: {places}.', zero: 'från noll',
    note: 'Priser {year} för nya elever. Du kan avboka en lektion gratis fram till 24 timmar före och avsluta planen i slutet av varje månad.',
    fx: 'Du betalar i euro. Beloppet i din valuta är ungefärligt.'
  },
  terms: { fifthTwo: 'För två personer kostar den {x}.', makeUp: 'Avbokar du i tid flyttar vi lektionen till en annan dag inom {x} dagar.' },
  faqs: {
    h2: 'Vanliga frågor',
    items: [
      ['Kan jag börja om jag inte kan läsa japanska?', 'Ja. Vi börjar med en enkel presentation. De första tecknen kommer med orden som du redan använder.'],
      ['Vilket språk är lektionerna på?', 'Vi övar på japanska. Jag förklarar på engelska, spanska, franska, tyska eller nederländska. Jag talar inte svenska, men du kan skriva till mig på svenska.'],
      ['Kan jag ta lektioner från ett annat land?', 'Ja, från vilket land som helst. Formuläret visar mig dina tider i spansk tid. Priset är detsamma överallt.'],
      ['Hur betalar jag?', 'Med {by}. Planen betalar du i början av månaden. Den första lektionen är gratis.'],
      ['Och om månaden har fem veckor?', 'Planen innehåller fyra lektioner. Den femte veckan tar du paus eller lägger till en lektion för {perLesson}.{fifthTwo}'],
      ['Vad behöver jag för en lektion online?', 'En dator eller surfplatta med kamera, internet och ett skrivhäfte.'],
      ['Finns det en åldersgräns?', 'Nej. Mina elever har varit mellan 12 och 93 år.'],
      ['Och om jag måste avboka en lektion?', 'Det är gratis fram till 24 timmar före. Säger du till senare betalar du hälften.{makeUp}'],
      ['Vilken bok använder vi?', 'Det beror på din nivå och ditt mål. Läroboken <cite>Marugoto</cite> känner jag väl till, eftersom jag är medförfattare till dess grammatik på spanska för nivå B1-2.'],
      ['Vi är två på olika nivå. Kan vi lära oss tillsammans?', 'Ja, om skillnaden är liten. Det ser vi på första lektionen.']
    ]
  },
  steps: [['一', 'ichi', 'Du skriver till mig', 'Berätta vad du vill uppnå och vilka tider som passar.'],
    ['二', 'ni', 'Vi har första lektionen', 'Den är online, tar {firstLessonMinutes} minuter och är gratis.'],
    ['三', 'san', 'Du får en plan', 'Jag föreslår vad vi ska arbeta med och när. Du bestämmer.']],
  talk: { h2: 'Vad skulle du vilja säga på japanska?', p: 'Berätta om ditt mål, gärna på svenska. Jag svarar själv.' },
  mini: {
    title: 'Gratis minilektion i japanska på 5 minuter | Mariko Furuya',
    desc: 'Lite japanska på fem minuter: läs ett ord, säg hur din ramen var och ta rätt tåg. Gratis och utan registrering.',
    h1: 'En minilektion i japanska',
    lead: 'Läs ett ord, säg hur din ramen var och ta rätt tåg. Det tar fem minuter, utan registrering.',
    read: { h2: 'Läs', p: 'Det är en maträtt som du känner till. Titta på tecknen, fundera och dra undan plasten.', long: 'långt', note: 'De här tecknen heter katakana. Med dem skriver man ord från andra språk.', done: 'Rāmen. Strecket gör vokalen före längre.' },
    taste: { h2: 'Säg hur det var', p: 'I går åt du ramen i Tokyo. I dag frågar någon hur det var. Välj en mening och se hur slutet ändras.' },
    say: [['Det var gott', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> betyder ”god”. När det gäller i går blir sista <b lang="ja">い</b> till <b lang="ja">かった</b>.'],
      ['Det var starkt', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> betyder ”stark”. Slutet ändras på samma sätt.'],
      ['Det var inte starkt', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'För ”inte” blir sista <b lang="ja">い</b> till <b lang="ja">くなかった</b>.'],
      ['Det var inte gott', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Slutet är detsamma som i ”det var inte starkt”. Nu kan du säga vad du tyckte om en rätt.']],
    train: { h2: 'Ta tåget', p: 'Du står på perrongen. Du frågar om det här tåget går till Kyoto.', you: 'Du', staff: 'Stationspersonal', q: 'Vad gör du?', opts: ['Jag går på det här tåget', 'Jag väntar på nästa'], right: 'Rätt. <b lang="ja">いいえ</b> betyder ”nej”. <b lang="ja">次の電車</b> betyder ”nästa tåg”.', wrong: 'Det tåget går inte till Kyoto. Svaret börjar med <b lang="ja">いいえ</b>, som betyder ”nej”. Försök igen.' },
    test: { h2: 'Kontrollera', p: 'Det är fyra frågor. Missar du en tar jag dig till steget som förklarar den.' },
    start: 'Börja',
    check: [['Hur läser man det här?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['”Det var gott”', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['”Det var inte starkt”', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Vad betyder det här?', '次の電車', ['nästa tåg', 'det här tåget', 'det sista tåget', 'tåget till Kyoto'], 3]],
    ok: 'Rätt!', no: 'Nästan. Svaret är:', back: 'Tillbaka till steg {n}', done: 'Du har läst ett ord, sagt vad du tyckte och tagit tåget på japanska.', doneP: 'På första lektionen säger vi det högt. Den är gratis och tar {firstLessonMinutes} minuter.', again: 'Gör om frågorna', next: 'Nästa'
  },
  test: { nojs: 'Den här delen kräver JavaScript. Du kan också göra den med mig på första lektionen.' },
  contact: {
    heads: { company: 'Be om en offert', gift: 'Ge bort lektioner i japanska', wait: 'Ställ dig på väntelistan' },
    title: 'Boka en gratis första lektion i japanska | Mariko Furuya',
    desc: 'Boka din första lektion i japanska med Mariko Furuya: {firstLessonMinutes} minuter online, gratis. Berätta om ditt mål, din nivå och dina tider.',
    goal: 'Vad är du intresserad av?', goals: ['Japanska från noll', 'Japanska inför en resa', 'Japanska inför JLPT', 'Samtala eller ta upp japanskan igen', 'Läsa japansk litteratur', 'Japanska för mina barn', 'Japanska för mitt företag eller min skola', 'Något annat', 'Japanska för att bo i Japan', 'En present till någon', 'Ett annat språk: spanska, franska eller tyska'],
    level: 'Nivå', levels: ['ingen', 'jag läser kana', 'N5', 'N4', 'N3', 'N2 eller högre', 'jag vet inte'],
    people: 'Vem lär sig', peoples: ['en person', 'två personer', 'en grupp'], choose: 'Välj',
    tz: 'Tidszon', explain: 'Språk för förklaringar',
    when: 'Jag kan',
    name: 'Namn', parent: 'Ditt namn (förälder eller vårdnadshavare)', email: 'E-post', message: 'Meddelande', optional: 'valfritt', hint: 'Till exempel: jag reser i april med min syster.',
    any: 'Skriv på vilket språk du vill. Meddelandet innehåller också en sammanfattning på japanska till mig.',
    consent: 'Jag använder uppgifterna bara för att svara dig.', privacy: 'Integritet',
    submit: 'Skicka', byWa: 'Skicka med WhatsApp', byMail: 'Öppna mejlutkastet', mailNote: ['Tryck på ”Skicka” i ditt e-postprogram.', 'Jag bekräftar tiden själv.'], required: 'Fyll i det här fältet.', badEmail: 'Skriv en fullständig adress, till exempel anna@mail.se.',
    ready: 'Ditt meddelande är klart', readyP: 'Om inget har öppnats väljer du här hur du skickar det.', mail: 'E-post', copy: 'Kopiera meddelandet', copied: 'Kopierat', edit: 'Ändra något',
    sent: 'Meddelandet är skickat', sentP: 'Jag svarar med e-post.', failed: 'Meddelandet gick inte iväg. Välj ett annat sätt här.',
    direct: 'Vill du hellre skriva utan formulär?', nojs: 'Formuläret fungerar inte i den här webbläsaren. Skriv till mig här:',
    giftFields: ['Vad du vill ge bort', 'Till (förnamn på presentkortet)', 'Ska vara framme senast', 'Från (ditt förnamn)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Antal personer', 'Vad ni behöver japanska till', 'Till exempel: vi får besök från Osaka och skriver mejl till dem.', 'Behövs senast', 'Namn och företag eller skola'],
    badDate: 'Välj i dag eller en senare dag.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Du skriver till mig', 'Berätta vem presenten är till och vad du vill ge.'], ['Du får presentkortet', 'Efter betalningen skickar jag det via WhatsApp eller e-post. Du kan skriva ut det eller skicka det vidare.'], ['Startdatumet är fritt', 'Den som får kortet skriver till mig och väljer en tid. Kortet gäller i tre år.']],
      company: [['Du skriver till mig', 'Om det inte finns något datum än, lämna fältet tomt.'], ['Du får en offert', 'Jag föreslår en kurs eller en workshop och anger totalpriset.'], ['Vi väljer datum', 'Lektionerna är online. I Valencia håller jag också workshoppar på plats.']],
      wait: [['Du skriver till mig', 'Berätta vilken nivå du har och vilka tider som passar.'], ['Gruppen samlas', 'När det finns tillräckligt många på din nivå skriver jag till dig med dag och tid.'], ['Du bestämmer', 'Då säger du ja eller nej. Väntelistan är gratis.']]
    },
    gifts: ['En lektion', 'En månad, 4 lektioner', 'Japan på sex lektioner', 'Japan på sex lektioner, för två'],
    hello: 'Hej Mariko! Jag vill lära mig japanska.',
    wait: 'Väntelista', waitHint: 'Till exempel: jag kan på tisdags- och torsdagskvällar, från mars.',
    companyLead: 'Berätta hur många det gäller, vad de behöver kunna göra på japanska och till när. Jag svarar med ett förslag och ett totalpris.',
    giftLead: 'Skriv namnet och vilken dag du behöver kortet. Jag svarar själv.',
    hellos: { gift: 'Hej Mariko! Jag vill ge bort lektioner i japanska.', companies: 'Hej Mariko! Jag är intresserad av japanska för ett företag.', kids: 'Hej Mariko! Jag är intresserad av japanska för barn.' },
    waits: { group: 'Jag vill stå på väntelistan till en grupp.', club: 'Jag vill stå på väntelistan till läsecirkeln.' },
    subject: 'Första lektionen i japanska', subjectCompany: 'Japanska för ett företag', subjectCourse: 'Onlinekurs för ett företag eller en skola',
    ask: ['Be om en onlinekurs', 'Be om en workshop i Valencia'], alone: 'Boka en privatlektion i stället',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Läsecirkeln är för personer från N2. Vill du ha en gratis första lektion i stället?', group: 'Barn och tonåringar undervisar jag separat, utanför gruppen. Vill du ha en gratis första lektion i stället?' }
  },
  privacy: {
    title: 'Integritet | Mariko Furuya', desc: 'Vilka uppgifter webbplatsen använder och varför.',
    h1: 'Integritet', service: 'Formuläret går via en tjänst från Google som översätter det till japanska åt mig.',
    cal: 'Bokningar går via Cal.com, som skriver in tiden i min kalender och skickar bekräftelsen till dig.',
    pay: 'Om du betalar med kort eller PayPal går betalningen via Stripe eller PayPal. Jag ser inte dina kortuppgifter.',
    firebase: 'Webbplatsen ligger på Googles servrar (Firebase Hosting). För att upptäcka missbruk sparar Google besökarnas IP-adress i några månader. Google kan också behandla uppgifter i USA.',
    items: [['Ansvarig', 'Mariko Furuya, lärare i japanska, Spanien.'],
      ['Vilka uppgifter', 'Bara det du skriver i formuläret. Jag använder det för att svara dig och planera lektionerna. Väljer du WhatsApp eller Gmail går meddelandet via den tjänsten. För att läsa det på japanska använder jag Google Översätt. Jag ger inte dina uppgifter till någon annan.'],
      ['Rättslig grund', 'Din förfrågan och, om vi börjar, avtalet om lektionerna (artikel 6.1 b i GDPR).'],
      ['Hur länge', 'Så länge samtalet eller kursen pågår. Sedan raderar jag dem, utom det som jag enligt lag måste spara.'],
      ['Kakor', 'Webbplatsen använder inga kakor och mäter inte dina besök. Ändrar du språket, textstorleken eller det mörka läget minns din webbläsare det. Byter du språk medan du skriver sparar din webbläsare texten och de valda tiderna i den här fliken och fyller i formuläret en gång. Efter tio minuter använder den dem inte längre. Typsnitt och bilder kommer från webbplatsen själv.'],
      ['Webbhotell', 'Webbplatsen ligger på GitHub Pages. GitHub kan av säkerhetsskäl spara besökarnas IP-adress. GitHub och Google kan också behandla uppgifter i USA.'],
      ['Dina rättigheter', 'Du kan be mig visa, rätta eller radera dina uppgifter, skicka en kopia eller begränsa hur de används. Du kan också invända mot användningen eller klaga hos den spanska dataskyddsmyndigheten (AEPD).']]
  },
  kana: {
    title: 'Tabell med hiragana och katakana att skriva ut | Mariko Furuya',
    desc: 'Tabell med hiragana och katakana med uttal, gratis att skriva ut. Täck uttalet med den röda plasten, lyssna på varje tecken och repetera.',
    h1: 'Tabell med hiragana och katakana',
    lead: 'Det här är de 46 grundtecknen i varje stavelseskrift, med uttalet i rött. Du kan skriva ut tabellen gratis.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Täck det röda med plasten och säg varje uttal. Har din enhet en japansk röst kan du trycka på ett tecken för att höra det.',
    print: 'Skriv ut tabellen', link: 'Läs ditt första ord',
    h2: 'Så lär du dig dem',
    p: ['Börja med en rad om dagen: a, i, u, e, o. Skriv varje tecken fem gånger och säg ljudet högt.',
      'Hiragana används för japanska ord och grammatik. Katakana används för ord från andra språk, som <span lang="ja">ラーメン</span>.',
      'Två små streck ändrar ljudet: <span lang="ja">か</span> (ka) blir <span lang="ja">が</span> (ga). En liten ring gör <span lang="ja">は</span> (ha) till <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Boka din gratis lektion', pick: 'Välj en tid', hint: 'Du kan markera upp till tre. Jag bekräftar en i ett meddelande.',
    zone: 'Tider i {x}', change: 'Ändra tidszon', none: 'Passar ingen? Skriv i meddelandet när du kan.', remove: 'Ta bort',
    live: 'Tiden bokas direkt.', loading: 'Letar efter lediga tider…', go: 'Boka lektionen', done: 'Lektionen är bokad',
    doneP: 'Du får ett mejl med länken till videosamtalet. Där kan du också ändra eller avboka tiden.', taken: 'Den tiden blev just upptagen. Välj en annan.'
  },
  pay: {
    title: 'Betala lektioner | Mariko Furuya',
    desc: 'Sida för att betala lektioner i japanska hos Mariko Furuya.',
    h1: 'Betala lektioner', lead: 'Välj det vi har kommit överens om.', first: ['Har vi inte pratats vid än?', 'Boka den gratis lektionen'],
    what: 'Vad du betalar för', other: 'Annat belopp', amount: 'Belopp i euro', badAmount: 'Skriv beloppet så här: 85 eller 85,50.', badLink: 'Jag kände inte igen den här betalningslänken. Välj din lektion och kontrollera summan.', month: '{x} i månaden', total: 'Summa',
    card: 'Betala med kort', cardP: 'Stripes säkra sida öppnas. Beroende på land kan du också betala med Apple Pay eller Google Pay. Jag ser inte dina kortuppgifter.',
    renew: 'Planen dras varje månad tills du avslutar den.', once: 'Beloppet är redan ifyllt. Inget förnyas automatiskt.', paypal: 'Betala med PayPal', bizum: 'Bizum (Spanien): {x}',
    plan: 'Veckoplan', by: { card: 'kort', transfer: 'banköverföring', paypal: 'PayPal', bizum: 'Bizum (Spanien)' },
    askP: 'Du kan betala med {byMessage}. Be mig om uppgifterna, så skickar jag dem i ett meddelande.', askWa: 'Be om uppgifterna på WhatsApp', askMail: 'Be om uppgifterna via mejl',
    hello: 'Hej Mariko! Jag vill betala: {x}. Kan du skicka uppgifterna?',
    stopH2: 'Avsluta planen eller ångra avtalet', stopP: 'Du kan avsluta planen i slutet av varje månad. Under de första 14 dagarna kan du ångra avtalet. Då betalar du en fjärdedel av månadspriset för varje lektion vi har haft.', stopEx: 'Efter en lektion i din plan för {oneMonth} betalar du {perLesson}. De andra {refund} betalar jag tillbaka.',
    withdrawH2: 'Ångra avtalet', withdrawP: 'Under de första 14 dagarna kan du ångra avtalet. Då betalar du bara för de lektioner vi har haft.',
    stopWhat: 'Jag vill', stops: ['avsluta planen i slutet av månaden', 'ångra avtalet'], stopHello: 'Hej Mariko! Det här är {n}. Jag vill {x}.',
    stopWa: 'Bekräfta på WhatsApp', stopMail: 'Bekräfta via mejl', portal: 'Se eller avsluta månadsbetalningen'
  }
};
