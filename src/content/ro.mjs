export default {
  code: 'ro', name: 'Română', og: 'ro_RO', compact: true,
  slugs: { home: '', mini: 'mini-lectie', kana: 'tabel-hiragana-katakana', contact: 'contact', privacy: 'confidentialitate', pay: 'plata' },
  ui: {
    skip: 'Salt la conținut', menu: 'Meniu', language: 'Limbă', newTab: 'se deschide într-o filă nouă', more: 'Alte pagini', source: 'Sursă',
    place: 'Online în toată lumea, față în față la cerere', here: 'Acest site în română', size: 'Mărimea textului', smaller: 'Text mai mic', larger: 'Text mai mare', dark: 'Mod întunecat', light: 'Mod luminos',
    nav: { 'home#prices': 'Prețuri', mini: 'Mini-lecție', 'home#me': 'Despre mine', kana: 'Hiragana' },
    cta: 'Prima lecție gratuită', ctaLong: 'Rezervă {firstLessonMinutes} de minute gratuite', tryMini: 'Încearcă o lecție de 5 minute', speaks: 'Predau în engleză, spaniolă, franceză, germană, neerlandeză și japoneză.',
    sheetGrip: 'Glisează folia roșie', sheetName: 'Folie roșie', sheetOn: 'Soluțiile sunt acoperite', sheetOff: 'Soluțiile sunt vizibile', sheetCover: 'Acoperă roșul', sheetUncover: 'Ia folia',
    listen: 'Ascultă', voice: 'Vocea este vocea automată a dispozitivului tău.', noVoice: 'Dispozitivul tău nu are voce japoneză. La prima lecție mă auzi pe mine.'
  },
  foot: { kana: 'Tabel hiragana și katakana', mini: 'Mini-lecție', contact: 'Contact', privacy: 'Confidențialitate', pay: 'Plata lecțiilor' },
  home: {
    title: 'Lecții de japoneză online cu profesoară nativă | Mariko Furuya',
    desc: 'Lecții de japoneză online cu o profesoară nativă, coautoare a unei gramatici a Fundației Japonia. Pentru una sau două persoane. Prima lecție e gratuită.',
    h1: 'Vorbește japoneză de la prima lecție',
    lead: 'Sunt Mariko, profesoară din Japonia cu peste 15 ani de experiență. Spune-mi ce ai vrea să spui în japoneză și exersăm împreună. Explic în engleză, spaniolă, franceză, germană sau neerlandeză.',
    after: 'O singură lecție costă {one}. Patru lecții pe lună costă {oneMonth}.', afterLink: 'Prețuri pentru doi și pentru grupuri',
    proof: ['{rating} din 5 în {count} recenzii ale elevilor', 'Coautoare a <cite>Marugoto Gramática B1-2</cite>, Fundația Japonia, Madrid'],
    study: {
      q: 'Cunoști deja acest cuvânt. Ce scrie?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'În Japonia, multe manuale au soluțiile tipărite cu roșu. Sub o folie roșie, roșul dispare. Așa se recapitulează.',
      done: 'Emoji. Tocmai ai citit primul tău cuvânt în japoneză.', doneCta: 'Continuă cu mini-lecția'
    },
    goals: {
      h2: 'De ce vrei să înveți japoneza?',
      items: [
        ['tea', 590, 435, 'Ca să vorbești și să citești', 'Începi de la zero sau reiei ce știai. Îmi povestești în japoneză cum ți-a fost săptămâna și de acolo vine gramatica. Mai târziu citim povestiri.', 'Vezi prețurile', 'home#prices'],
        ['torii', 610, 450, 'Ca să călătorești în Japonia', 'Adu-ți itinerarul și exersăm cum cumperi un bilet, rezervi o masă și înțelegi răspunsul.', 'Japonia în șase lecții', 'contact?goal=1'],
        ['brush', 570, 452, 'Ca să treci examenul JLPT', 'Lucrăm cu întrebări ca la examen. Înveți să vezi ce indiciu exclude fiecare răspuns.', 'Pregătește examenul', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Bună, sunt Mariko',
      p: ['Am studiat literatura japoneză la Universitatea Meiji din Tokyo. Astăzi locuiesc în Spania.',
        'La universitate, la München, studenții mei scriau în japoneză despre restaurante pe care le cunoșteau. Ții minte mai bine cum se spune „a fost delicios” când îți amintești felul de mâncare.',
        'La lecții vorbim japoneză din prima zi. Dacă ceva nu e clar, explic în engleză sau în spaniolă.'],
      list: [['Sunt coautoare a <cite>Marugoto Gramática B1-2</cite>, gramatica în spaniolă a Fundației Japonia', 'marugoto'],
        ['Am predat la LMU și la Universitatea Tehnică din München', null],
        ['Am absolvit un curs de 420 de ore pentru predarea japonezei ca limbă străină', null]]
    },
    reviews: {
      h2: 'Ce spun elevii mei',
      quote: '„Cu lecțiile ei, progresele nu se lasă așteptate.”', by: 'Un elev pe Tusclasesparticulares. Tradus din franceză.',
      p: 'Elevii apreciază și răbdarea, lecțiile practice și faptul că vorbim japoneză de la început.',
      line: '{rating} din 5 în {count} recenzii'
    }
  },
  prices: {
    h2: 'Prețuri',
    head: ['Lecție', '1 persoană', '2 persoane'], each: '{x} pe lecție', pp: '{x} de persoană', both: '{x} de persoană pe lecție',
    rows: [['În fiecare săptămână, la ora aleasă de tine', '4 lecții de 60 de minute pe lună', '{oneMonth}', '{twoMonth}'],
      ['O singură lecție', '60 de minute', '{one}', '{two}'],
      ['Japonia în șase lecții', '6 lecții de 60 de minute înainte de călătorie', '{oneTrip}', '{twoTrip}'],
      ['Viața în Japonia, douăsprezece lecții', '12 lecții de 60 de minute înainte de mutare', '{oneLive}', '{twoLive}']],
    more: [['group', 'Grup de 3 până la 6.', '4 lecții de 60 de minute pe lună. Preț de persoană.', '{groupMonth}', 'Listă de așteptare', 'contact?wait=group'],
      ['club', 'Club de lectură în japoneză, de la N2.', 'O dată pe lună, 90 de minute, 4 până la 8 persoane. Preț de persoană.', '{readingClub}', 'Listă de așteptare', 'contact?wait=club'],
      ['kids', 'Copii și adolescenți.', '4 lecții de 45 de minute pe lună.', '{kidsMonth}', '', ''],
      ['languages', 'Spaniolă, franceză și germană.', '4 lecții de 60 de minute pe lună.', '{oneMonth}', 'Prima lecție gratuită', 'contact?goal=10'],
      ['company', 'Companii și școli.', '60 de minute online, până la 6 persoane.', 'de la {companyFrom}', 'Cere un curs online', 'contact?goal=6'],
      ['workshop', 'Atelier la Valencia.', 'O jumătate de zi pentru companii, școli și asociații.', 'de la {workshopFrom}', 'Cere un atelier la Valencia', 'contact?goal=6'],
      ['gift', 'Card cadou.', 'O lecție, o lună sau un curs. Valabil trei ani.', 'de la {one}', 'Cere un card', 'contact?goal=9']],
    next: 'Următorul grup: {level}, {date}, {time} (ora Spaniei). Locuri: {places}.', zero: 'de la zero',
    note: 'Prețuri pentru elevii noi în {year}. Poți anula gratuit o lecție cu cel puțin 24 de ore înainte și poți renunța la plan la sfârșitul fiecărei luni.',
    fx: 'Plata se face în euro. Suma în moneda ta este aproximativă.'
  },
  terms: { fifthTwo: 'Pentru două persoane costă {x}.', makeUp: 'Dacă anulezi la timp, mutăm lecția în altă zi, în următoarele {x} de zile.' },
  faqs: {
    h2: 'Întrebări frecvente',
    items: [
      ['Pot începe dacă nu știu să citesc japoneza?', 'Da. Începem cu o prezentare simplă. Primele semne vin odată cu cuvintele pe care deja le folosești.'],
      ['În ce limbă sunt lecțiile?', 'Exersăm în japoneză. Explic în engleză, spaniolă, franceză, germană sau neerlandeză. Nu vorbesc română, dar îmi poți scrie în română.'],
      ['Pot lua lecții din altă țară?', 'Da, din orice țară. Formularul îmi arată orele tale în ora Spaniei. Prețul este același peste tot.'],
      ['Cum plătesc?', 'Prin {by}. Planul se plătește la începutul lunii. Prima lecție este gratuită.'],
      ['Și dacă luna are cinci săptămâni?', 'Planul include patru lecții. În a cincea săptămână faci pauză sau adaugi o lecție cu {perLesson}.{fifthTwo}'],
      ['De ce am nevoie pentru o lecție online?', 'De un computer sau o tabletă cu cameră, de internet și de un caiet.'],
      ['Există o limită de vârstă?', 'Nu. Elevii mei au avut între 12 și 93 de ani.'],
      ['Și dacă trebuie să anulez o lecție?', 'Este gratuit cu cel puțin 24 de ore înainte. Dacă anunți mai târziu, plătești jumătate.{makeUp}'],
      ['Cu ce carte lucrăm?', 'Depinde de nivelul și de scopul tău. Cunosc bine metoda <cite>Marugoto</cite>, pentru că sunt coautoare a gramaticii ei în spaniolă pentru nivelul B1-2.'],
      ['Suntem doi și nu avem același nivel. Putem învăța împreună?', 'Da, dacă diferența e mică. Vedem la prima lecție.']
    ]
  },
  steps: [['一', 'ichi', 'Îmi scrii', 'Spune-mi ce vrei să obții și ce ore ți se potrivesc.'],
    ['二', 'ni', 'Facem prima lecție', 'Este online, durează {firstLessonMinutes} de minute și e gratuită.'],
    ['三', 'san', 'Primești un plan', 'Îți propun la ce să lucrăm și la ce oră. Tu decizi.']],
  talk: { h2: 'Ce ai vrea să spui în japoneză?', p: 'Spune-mi scopul tău, chiar și în română. Îți răspund personal.' },
  mini: {
    title: 'Mini-lecție de japoneză gratuită, în 5 minute | Mariko Furuya',
    desc: 'Puțină japoneză în cinci minute: citește un cuvânt, spune cum a fost ramenul și ia trenul potrivit. Gratuit și fără înregistrare.',
    h1: 'O mini-lecție de japoneză',
    lead: 'Citește un cuvânt, spune cum a fost ramenul și ia trenul potrivit. Durează cinci minute, fără înregistrare.',
    read: { h2: 'Citește', p: 'Este un fel de mâncare pe care îl cunoști. Privește semnele, gândește-te și glisează folia.', long: 'lung', note: 'Aceste semne se numesc katakana. Se folosesc pentru cuvinte din alte limbi.', done: 'Rāmen. Linia lungește vocala dinainte.' },
    taste: { h2: 'Spune cum a fost', p: 'Ieri ai mâncat ramen la Tokyo. Azi te întreabă cineva cum a fost. Alege o propoziție și vezi cum se schimbă finalul.' },
    say: [['A fost delicios', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> înseamnă „delicios”. Ca să vorbești despre ieri, ultimul <b lang="ja">い</b> devine <b lang="ja">かった</b>.'],
      ['A fost picant', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> înseamnă „picant”. Finalul se schimbă la fel.'],
      ['Nu a fost picant', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Ca să spui că nu, ultimul <b lang="ja">い</b> devine <b lang="ja">くなかった</b>.'],
      ['Nu a fost bun', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Finalul e același ca în „nu a fost picant”. Acum poți spune ce părere ai despre un fel de mâncare.']],
    train: { h2: 'Ia trenul', p: 'Ești pe peron. Întrebi dacă trenul acesta merge la Kyoto.', you: 'Tu', staff: 'Angajat al gării', q: 'Ce faci?', opts: ['Urc în acest tren', 'Îl aștept pe următorul'], right: 'Corect. <b lang="ja">いいえ</b> înseamnă „nu”. <b lang="ja">次の電車</b> înseamnă „trenul următor”.', wrong: 'Trenul acela nu merge la Kyoto. Răspunsul începe cu <b lang="ja">いいえ</b>, care înseamnă „nu”. Mai încearcă.' },
    test: { h2: 'Verifică', p: 'Sunt patru întrebări. Dacă greșești una, te duc la pasul care o explică.' },
    start: 'Începe',
    check: [['Cum se citește?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['„A fost delicios”', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['„Nu a fost picant”', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Ce înseamnă?', '次の電車', ['trenul următor', 'trenul acesta', 'ultimul tren', 'trenul spre Kyoto'], 3]],
    ok: 'Corect!', no: 'Aproape. Răspunsul este:', back: 'Înapoi la pasul {n}', done: 'Ai citit un cuvânt, ți-ai spus părerea și ai luat trenul în japoneză.', doneP: 'La prima lecție spunem totul cu voce tare. Este gratuită și durează {firstLessonMinutes} de minute.', again: 'Repetă întrebările', next: 'Mai departe'
  },
  test: { nojs: 'Această parte are nevoie de JavaScript. O poți face și cu mine la prima lecție.' },
  contact: {
    heads: { company: 'Cere o ofertă', gift: 'Dăruiește lecții de japoneză', wait: 'Înscrie-te pe lista de așteptare' },
    title: 'Rezervă prima lecție de japoneză gratuită | Mariko Furuya',
    desc: 'Rezervă prima lecție de japoneză cu Mariko Furuya: {firstLessonMinutes} de minute online, gratuit. Spune-mi scopul, nivelul și orele tale.',
    goal: 'Ce te interesează?', goals: ['Japoneza de la zero', 'Japoneza pentru o călătorie', 'Japoneza pentru JLPT', 'Conversație sau reluarea japonezei', 'Literatura japoneză', 'Japoneza pentru copiii mei', 'Japoneza pentru compania sau școala mea', 'Altceva', 'Japoneza pentru viața în Japonia', 'Un cadou pentru cineva', 'Altă limbă: spaniolă, franceză sau germană'],
    level: 'Nivel', levels: ['niciunul', 'citesc kana', 'N5', 'N4', 'N3', 'N2 sau mai sus', 'nu știu'],
    people: 'Cine învață', peoples: ['o persoană', 'două persoane', 'un grup'], choose: 'Alege',
    tz: 'Fus orar', explain: 'Limba explicațiilor',
    when: 'Am timp',
    name: 'Nume', parent: 'Numele tău (părinte sau tutore)', email: 'E-mail', message: 'Mesaj', optional: 'opțional', hint: 'De exemplu: plec în aprilie cu sora mea.',
    any: 'Scrie în orice limbă. Mesajul conține și un rezumat în japoneză pentru mine.',
    consent: 'Folosesc aceste date doar ca să îți răspund.', privacy: 'Confidențialitate',
    submit: 'Trimite', byWa: 'Trimite prin WhatsApp', byMail: 'Deschide ciorna e-mailului', mailNote: ['Apasă pe „Trimite” în programul tău de e-mail.', 'Ora o confirm chiar eu.'], required: 'Completează acest câmp.', badEmail: 'Scrie o adresă completă, de exemplu ana@mail.ro.',
    ready: 'Mesajul tău este gata', readyP: 'Dacă nu s-a deschis nimic, alege aici cum îl trimiți.', mail: 'E-mail', copy: 'Copiază mesajul', copied: 'Copiat', edit: 'Schimbă ceva',
    sent: 'Mesaj trimis', sentP: 'Îți răspund prin e-mail.', failed: 'Mesajul nu a plecat. Alege aici alt mod de a-l trimite.',
    direct: 'Preferi să scrii fără formular?', nojs: 'Formularul nu funcționează în acest browser. Scrie-mi aici:',
    giftFields: ['Ce vrei să dăruiești', 'Pentru (prenumele de pe card)', 'Trebuie să ajungă până la', 'De la (prenumele tău)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Numărul de persoane', 'Pentru ce aveți nevoie de japoneză', 'De exemplu: primim vizitatori din Osaka și le scriem e-mailuri.', 'Până când', 'Nume și companie sau școală'],
    badDate: 'Alege ziua de azi sau una ulterioară.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Îmi scrii', 'Spune-mi pentru cine este și ce vrei să dăruiești.'], ['Primești cardul', 'După plată, ți-l trimit pe WhatsApp sau prin e-mail. Îl poți tipări sau trimite mai departe.'], ['Data de început este la alegere', 'Persoana care îl primește îmi scrie și alege ora. Cardul este valabil trei ani.']],
      company: [['Îmi scrii', 'Dacă nu există încă o dată, lasă câmpul gol.'], ['Primești o ofertă', 'Îți propun un curs sau un atelier și îți spun prețul total.'], ['Alegem datele', 'Lecțiile sunt online. La Valencia țin și ateliere față în față.']],
      wait: [['Îmi scrii', 'Spune-mi ce nivel ai și ce ore ți se potrivesc.'], ['Se formează grupul', 'Când sunt destule persoane de nivelul tău, îți scriu ziua și ora.'], ['Tu decizi', 'Atunci îmi spui da sau nu. Lista de așteptare este gratuită.']]
    },
    gifts: ['O lecție', 'O lună, 4 lecții', 'Japonia în șase lecții', 'Japonia în șase lecții, pentru doi'],
    hello: 'Bună, Mariko. Aș vrea să învăț japoneza.',
    wait: 'Listă de așteptare', waitHint: 'De exemplu: pot marțea și joia seara, din martie.',
    companyLead: 'Spune-mi câte persoane sunt, ce trebuie să facă în japoneză și până când. Îți răspund cu o propunere și un preț total.',
    giftLead: 'Spune-mi numele și ziua în care ai nevoie de card. Îți răspund personal.',
    hellos: { gift: 'Bună, Mariko. Aș vrea să dăruiesc lecții de japoneză.', companies: 'Bună, Mariko. Mă interesează lecțiile de japoneză pentru o companie.', kids: 'Bună, Mariko. Mă interesează lecțiile de japoneză pentru copii.' },
    waits: { group: 'Aș vrea să intru pe lista de așteptare pentru un grup.', club: 'Aș vrea să intru pe lista de așteptare a clubului de lectură.' },
    subject: 'Prima lecție de japoneză', subjectCompany: 'Japoneză pentru o companie', subjectCourse: 'Curs online pentru o companie sau o școală',
    ask: ['Cere un curs online', 'Cere un atelier la Valencia'], alone: 'Prefer să rezerv o lecție particulară',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Clubul de lectură este pentru persoane de la nivelul N2 în sus. Preferi o primă lecție gratuită?', group: 'Copiilor și adolescenților le predau separat, în afara grupului. Preferi o primă lecție gratuită?' }
  },
  privacy: {
    title: 'Confidențialitate | Mariko Furuya', desc: 'Ce date folosește acest site și de ce.',
    h1: 'Confidențialitate', service: 'Formularul trece printr-un serviciu Google care mi-l traduce în japoneză.',
    cal: 'Rezervările trec prin Cal.com, care notează ora în calendarul meu și îți trimite confirmarea.',
    pay: 'Dacă plătești cu cardul sau cu PayPal, plata trece prin Stripe sau PayPal. Eu nu văd datele cardului tău.',
    firebase: 'Site-ul este pe serverele Google (Firebase Hosting). Pentru a depista abuzurile, Google păstrează câteva luni adresa IP a vizitatorilor. Google poate prelucra date și în Statele Unite.',
    items: [['Responsabil', 'Mariko Furuya, profesoară de japoneză, Spania.'],
      ['Ce date', 'Doar ce scrii în formular. Le folosesc ca să îți răspund și să organizez lecțiile. Dacă alegi WhatsApp sau Gmail, mesajul trece prin acel serviciu. Ca să îl citesc în japoneză, folosesc Google Traducere. Nu dau datele tale nimănui altcuiva.'],
      ['Temei legal', 'Cererea ta și, dacă începem, contractul pentru lecții (articolul 6 alineatul (1) litera (b) din RGPD).'],
      ['Cât timp', 'Cât durează conversația sau cursul. Apoi le șterg, în afară de ce îmi cere legea să păstrez.'],
      ['Cookie-uri', 'Acest site nu folosește cookie-uri și nu îți măsoară vizitele. Dacă schimbi limba, mărimea textului sau modul întunecat, browserul tău ține minte. Dacă schimbi limba în timp ce scrii, browserul tău păstrează textul și orele alese în această filă și completează formularul o singură dată. După zece minute, nu le mai folosește. Fonturile și imaginile vin chiar de pe site.'],
      ['Găzduire', 'Site-ul este pe GitHub Pages. GitHub poate înregistra adresa IP a vizitatorilor din motive de securitate. GitHub și Google pot prelucra date și în Statele Unite.'],
      ['Drepturile tale', 'Îmi poți cere să vezi, să corectezi sau să ștergi datele tale, să primești o copie sau să limitez folosirea lor. Te poți opune folosirii lor sau poți face o plângere la autoritatea spaniolă pentru protecția datelor (AEPD).']]
  },
  kana: {
    title: 'Tabel hiragana și katakana de tipărit | Mariko Furuya',
    desc: 'Tabel hiragana și katakana cu pronunție, de tipărit gratuit. Acoperă citirile cu folia roșie, ascultă fiecare semn și recapitulează.',
    h1: 'Tabel hiragana și katakana',
    lead: 'Sunt cele 46 de semne de bază ale fiecărui silabar, cu citirea în roșu. Poți tipări tabelul gratuit.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Acoperă roșul cu folia și spune fiecare citire. Dacă dispozitivul tău are voce japoneză, atinge un semn ca să îl auzi.',
    print: 'Tipărește tabelul', link: 'Citește primul cuvânt',
    h2: 'Cum le înveți',
    p: ['Începe cu un rând pe zi: a, i, u, e, o. Scrie fiecare semn de cinci ori și spune sunetul cu voce tare.',
      'Hiragana servește pentru cuvinte japoneze și gramatică. Katakana servește pentru cuvinte din alte limbi, ca <span lang="ja">ラーメン</span>.',
      'Două liniuțe schimbă sunetul: <span lang="ja">か</span> (ka) devine <span lang="ja">が</span> (ga). Un cerculeț transformă <span lang="ja">は</span> (ha) în <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Rezervă lecția gratuită', pick: 'Alege o oră', hint: 'Poți bifa până la trei. Îți confirm una prin mesaj.',
    zone: 'Ore în {x}', change: 'Schimbă fusul orar', none: 'Nu ți se potrivește niciuna? Scrie în mesaj când poți.', remove: 'Elimină',
    live: 'Ora se rezervă pe loc.', loading: 'Caut orele libere…', go: 'Rezervă lecția', done: 'Lecția este rezervată',
    doneP: 'Primești un e-mail cu linkul pentru apelul video. De acolo poți schimba sau anula ora.', taken: 'Ora aceasta tocmai s-a ocupat. Alege alta.'
  },
  pay: {
    title: 'Plata lecțiilor | Mariko Furuya',
    desc: 'Pagina pentru plata lecțiilor de japoneză cu Mariko Furuya.',
    h1: 'Plata lecțiilor', lead: 'Alege ce am stabilit împreună.', first: ['Încă nu am vorbit?', 'Rezervă lecția gratuită'],
    what: 'Ce plătești', other: 'Altă sumă', amount: 'Suma în euro', badAmount: 'Scrie suma așa: 85 sau 85,50.', badLink: 'Nu am recunoscut acest link de plată. Alege-ți lecția și verifică totalul.', month: '{x} pe lună', total: 'Total',
    card: 'Plătește cu cardul', cardP: 'Se deschide pagina securizată Stripe. În funcție de țară, poți plăti și cu Apple Pay sau Google Pay. Eu nu văd datele cardului tău.',
    renew: 'Planul se încasează în fiecare lună, până când renunți la el.', once: 'Suma este deja completată. Nimic nu se reînnoiește automat.', paypal: 'Plătește cu PayPal', bizum: 'Bizum (Spania): {x}',
    plan: 'Plan săptămânal', by: { card: 'card', transfer: 'transfer bancar', paypal: 'PayPal', bizum: 'Bizum (Spania)' },
    askP: 'Poți plăti prin {byMessage}. Cere-mi datele și ți le trimit prin mesaj.', askWa: 'Cere datele prin WhatsApp', askMail: 'Cere datele prin e-mail',
    hello: 'Bună, Mariko. Vreau să plătesc: {x}. Îmi trimiți datele?',
    stopH2: 'Renunțarea la plan sau retragerea din contract', stopP: 'Poți renunța la plan la sfârșitul fiecărei luni. În primele 14 zile te poți retrage din contract. Atunci plătești un sfert din prețul lunar pentru fiecare lecție făcută.', stopEx: 'După o lecție din planul tău de {oneMonth}, plătești {perLesson}. Îți returnez restul de {refund}.',
    withdrawH2: 'Retragerea din contract', withdrawP: 'În primele 14 zile te poți retrage din contract. Atunci plătești doar lecțiile făcute.',
    stopWhat: 'Vreau', stops: ['să renunț la plan la sfârșitul lunii', 'să mă retrag din contract'], stopHello: 'Bună, Mariko. Sunt {n}. Vreau {x}.',
    stopWa: 'Confirmă prin WhatsApp', stopMail: 'Confirmă prin e-mail', portal: 'Vezi sau anulează plata lunară'
  }
};
