export default {
  code: 'hu', name: 'Magyar', og: 'hu_HU', compact: true,
  slugs: { home: '', mini: 'mini-lecke', kana: 'hiragana-katakana-tablazat', contact: 'kapcsolat', privacy: 'adatvedelem', pay: 'fizetes' },
  ui: {
    skip: 'Ugrás a tartalomra', menu: 'Menü', language: 'Nyelv', newTab: 'új lapon nyílik meg', more: 'További oldalak', source: 'Forrás',
    place: 'Online a világ bármely pontjáról, személyesen egyeztetés alapján', here: 'Ez az oldal magyarul', size: 'Betűméret', smaller: 'Kisebb betűk', larger: 'Nagyobb betűk', dark: 'Sötét mód', light: 'Világos mód',
    nav: { 'home#prices': 'Árak', mini: 'Minilecke', 'home#me': 'Rólam', kana: 'Hiragana' },
    cta: 'Ingyenes első óra', ctaLong: 'Foglalj ingyenes órát, {firstLessonMinutes} perc', tryMini: 'Próbálj ki egy 5 perces órát', speaks: 'Angolul, spanyolul, franciául, németül, hollandul és japánul tanítok.',
    sheetGrip: 'Húzd el a piros lapot', sheetName: 'Piros lap', sheetOn: 'A megoldások le vannak takarva', sheetOff: 'A megoldások láthatók', sheetCover: 'Takard le a pirosat', sheetUncover: 'Vedd le a lapot',
    listen: 'Meghallgatom', voice: 'Ez a készüléked automatikus hangja.', noVoice: 'A készülékednek nincs japán hangja. Az első órán tőlem hallod.'
  },
  foot: { kana: 'Hiragana- és katakanatáblázat', mini: 'Minilecke', contact: 'Kapcsolat', privacy: 'Adatvédelem', pay: 'Órák kifizetése' },
  home: {
    title: 'Online japánórák anyanyelvi tanárral | Mariko Furuya',
    desc: 'Online japánórák anyanyelvi tanárral, aki a madridi Japán Alapítvány nyelvtankönyvének társszerzője. Egy vagy két főnek. Az első óra ingyenes.',
    h1: 'Beszélj japánul már az első órán',
    lead: 'Mariko vagyok, japán anyanyelvű tanár több mint 15 év tapasztalattal. Írd meg, mit szeretnél japánul mondani, és együtt gyakoroljuk. Angolul, spanyolul, franciául, németül vagy hollandul magyarázok.',
    after: 'Egy óra ára {one}. Havi négy óra ára {oneMonth}.', afterLink: 'Árak két főnek és csoportoknak',
    proof: ['{rating} az 5-ből {count} tanulói értékelés alapján', 'A <cite>Marugoto Gramática B1-2</cite> társszerzője, Japán Alapítvány, Madrid'],
    study: {
      q: 'Ezt a szót már ismered. Mi van ide írva?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emodzsi',
      note: 'Japánban sok tankönyvben pirossal nyomtatják a megoldásokat. Piros lap alatt a piros eltűnik. Így ellenőrzik magukat a tanulók.',
      done: 'Emodzsi. Most olvastad el az első szavadat japánul.', doneCta: 'Tovább a minileckére'
    },
    goals: {
      h2: 'Miért szeretnél japánul tanulni?',
      items: [
        ['tea', 590, 435, 'Hogy beszélj és olvass', 'Nulláról kezdesz, vagy felfrissíted, amit egykor tudtál. Japánul mesélsz a hetedről, és ebből jön a nyelvtan. Később novellákat olvasunk.', 'Nézd meg az árakat', 'home#prices'],
        ['torii', 610, 450, 'Hogy Japánba utazz', 'Hozd el az útitervedet, és elpróbáljuk, hogyan veszel jegyet, foglalsz asztalt és érted meg a választ.', 'Japán hat órában', 'contact?goal=1'],
        ['brush', 570, 452, 'Hogy letedd a JLPT-t', 'Olyan kérdésekkel dolgozunk, mint a vizsgán. Megtanulod észrevenni, melyik jel zárja ki az egyes válaszokat.', 'Felkészülés a vizsgára', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Szia, Mariko vagyok',
      p: ['Japán irodalmat tanultam a tokiói Meidzsi Egyetemen. Ma Spanyolországban élek.',
        'A müncheni egyetemen a diákjaim japánul írtak olyan éttermekről, amelyeket ismertek. Könnyebb megjegyezni, hogyan mondják azt, hogy „finom volt”, ha még magad előtt látod az ételt.',
        'Az órákon az első naptól japánul beszélünk. Ha valami nem világos, elmagyarázom angolul vagy spanyolul.'],
      list: [['Társszerzője vagyok a <cite>Marugoto Gramática B1-2</cite> című könyvnek, a Japán Alapítvány spanyol nyelvű nyelvtanának', 'marugoto'],
        ['Tanítottam Münchenben az LMU egyetemen és a Műszaki Egyetemen', null],
        ['Elvégeztem egy 420 órás képzést a japán mint idegen nyelv tanításáról', null]]
    },
    reviews: {
      h2: 'Mit mondanak a tanulóim',
      quote: '„Az ő óráival nem kell sokat várni a fejlődésre.”', by: 'Egy tanuló a Tusclasesparticulares oldalon. Franciából fordítva.',
      p: 'A türelmet, a gyakorlatias órákat és azt is dicsérik, hogy az elejétől japánul beszélünk.',
      line: '{rating} az 5-ből {count} értékelés alapján'
    }
  },
  prices: {
    h2: 'Árak',
    head: ['Óra', '1 fő', '2 fő'], each: '{x} óránként', pp: '{x} fejenként', both: '{x} fejenként és óránként',
    rows: [['Minden héten, az általad választott időben', 'Havi 4 óra, egyenként 60 perc', '{oneMonth}', '{twoMonth}'],
      ['Egyetlen óra', '60 perc', '{one}', '{two}'],
      ['Japán hat órában', '6 darab 60 perces óra az utazás előtt', '{oneTrip}', '{twoTrip}'],
      ['Élet Japánban, tizenkét óra', '12 darab 60 perces óra a költözés előtt', '{oneLive}', '{twoLive}']],
    more: [['group', '3–6 fős csoport.', 'Havi 4 óra, egyenként 60 perc. Az ár fejenként értendő.', '{groupMonth}', 'Várólista', 'contact?wait=group'],
      ['club', 'Japán nyelvű olvasókör, N2 szinttől.', 'Havonta egyszer, 90 perc, 4–8 fő. Az ár fejenként értendő.', '{readingClub}', 'Várólista', 'contact?wait=club'],
      ['kids', 'Gyerekek és kamaszok.', 'Havi 4 óra, egyenként 45 perc.', '{kidsMonth}', '', ''],
      ['languages', 'Spanyol, francia és német.', 'Havi 4 óra, egyenként 60 perc.', '{oneMonth}', 'Ingyenes első óra', 'contact?goal=10'],
      ['company', 'Cégek és iskolák.', '60 perc online, legfeljebb 6 fő.', '{companyFrom}-tól', 'Kérj online tanfolyamot', 'contact?goal=6'],
      ['workshop', 'Workshop Valenciában.', 'Fél nap cégeknek, iskoláknak és egyesületeknek.', '{workshopFrom}-tól', 'Kérj valenciai workshopot', 'contact?goal=6'],
      ['gift', 'Ajándékkártya.', 'Egy óra, egy hónap vagy egy tanfolyam. Három évig érvényes.', '{one}-tól', 'Kérj kártyát', 'contact?goal=9']],
    next: 'Következő csoport: {level}, {date}, {time} (spanyolországi idő). Helyek: {places}.', zero: 'nulláról',
    note: 'A {year}. évi árak új tanulóknak szólnak. Egy órát legkésőbb 24 órával előtte ingyen lemondhatsz, a csomagból pedig minden hónap végén kiléphetsz.',
    fx: 'A fizetés euróban történik. A saját pénznemedben látható összeg hozzávetőleges.'
  },
  terms: { fifthTwo: 'Két főnek {x}.', makeUp: 'Ha időben lemondod, {x} napon belül egy másik napon tartjuk meg az órát.' },
  faqs: {
    h2: 'Gyakori kérdések',
    items: [
      ['Elkezdhetem, ha nem tudok japánul olvasni?', 'Igen. Egyszerű bemutatkozással kezdünk. Az első írásjelek azokkal a szavakkal jönnek, amelyeket már használsz.'],
      ['Milyen nyelven zajlanak az órák?', 'Japánul gyakorlunk. Angolul, spanyolul, franciául, németül vagy hollandul magyarázok. Magyarul nem beszélek, de írhatsz nekem magyarul.'],
      ['Más országból is tanulhatok?', 'Igen, bármelyik országból. Az űrlap spanyolországi idő szerint mutatja nekem a megadott időpontokat. Az ár mindenhol ugyanannyi.'],
      ['Hogyan fizethetek?', 'Fizethetsz {by}. A csomag árát a hónap elején kell kifizetni. Az első óra ingyenes.'],
      ['És ha a hónap öt hétből áll?', 'A csomag négy órát tartalmaz. Az ötödik héten pihensz, vagy kérsz még egy órát {perLesson}-ért.{fifthTwo}'],
      ['Mi kell egy online órához?', 'Kamerás számítógép vagy táblagép, internet és egy füzet.'],
      ['Van korhatár?', 'Nincs. A tanulóim 12 és 93 év közöttiek voltak.'],
      ['És ha le kell mondanom egy órát?', 'Legkésőbb 24 órával előtte ingyenes. Később a díj felét fizeted.{makeUp}'],
      ['Milyen könyvből dolgozunk?', 'A szintedtől és a célodtól függ. A <cite>Marugoto</cite> tankönyvet jól ismerem, mert a B1-2 szint spanyol nyelvű nyelvtanának társszerzője vagyok.'],
      ['Ketten vagyunk, és nem azonos a szintünk. Tanulhatunk együtt?', 'Igen, ha kicsi a különbség. Az első órán kiderül.']
    ]
  },
  steps: [['一', 'ichi', 'Írsz nekem', 'Írd meg, mit szeretnél elérni, és melyik időpontok jók neked.'],
    ['二', 'ni', 'Megtartjuk az első órát', 'Online van, {firstLessonMinutes} perces és ingyenes.'],
    ['三', 'san', 'Kapsz egy tervet', 'Javaslom, min dolgozzunk és mikor. Te döntesz.']],
  talk: { h2: 'Mit szeretnél japánul mondani?', p: 'Írd meg a célodat, akár magyarul is. Én magam válaszolok.' },
  mini: {
    title: 'Ingyenes japán minilecke 5 percben | Mariko Furuya',
    desc: 'Egy kis japán öt percben: olvass el egy szót, mondd el, milyen volt a rámen, és szállj fel a jó vonatra. Ingyenes, regisztráció nélkül.',
    h1: 'Egy japán minilecke',
    lead: 'Olvass el egy szót, mondd el, milyen volt a rámen, és szállj fel a jó vonatra. Öt perc, regisztráció nélkül.',
    read: { h2: 'Olvass', p: 'Ezt az ételt ismered. Nézd meg az írásjeleket, gondolkodj, és húzd el a lapot.', long: 'hosszú', note: 'Ezeket az írásjeleket katakanának hívják. Más nyelvekből származó szavakat írnak velük.', done: 'Rāmen. A vonal megnyújtja az előtte álló magánhangzót.' },
    taste: { h2: 'Mondd el, milyen volt', p: 'Tegnap ráment ettél Tokióban. Ma valaki megkérdezi, milyen volt. Válassz egy mondatot, és figyeld, hogyan változik a vége.' },
    say: [['Finom volt', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', 'Az <b lang="ja">おいしい</b> azt jelenti: „finom”. Ha a tegnapról beszélünk, az utolsó <b lang="ja">い</b> helyére <b lang="ja">かった</b> kerül.'],
      ['Csípős volt', 'から', 'かった', 'Rāmen wa karakatta desu.', 'A <b lang="ja">からい</b> azt jelenti: „csípős”. A vége ugyanúgy változik.'],
      ['Nem volt csípős', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Tagadásnál az utolsó <b lang="ja">い</b> helyére <b lang="ja">くなかった</b> kerül.'],
      ['Nem volt finom', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'A vége ugyanaz, mint a „nem volt csípős” mondatban. Most már el tudod mondani, mit gondolsz egy ételről.']],
    train: { h2: 'Szállj fel a vonatra', p: 'A peronon állsz. Megkérdezed, hogy ez a vonat Kiotóba megy-e.', you: 'Te', staff: 'Állomási dolgozó', q: 'Mit teszel?', opts: ['Felszállok erre a vonatra', 'Megvárom a következőt'], right: 'Így van. Az <b lang="ja">いいえ</b> azt jelenti: „nem”. A <b lang="ja">次の電車</b> azt jelenti: „a következő vonat”.', wrong: 'Ez a vonat nem megy Kiotóba. A válasz így kezdődik: <b lang="ja">いいえ</b>, ami azt jelenti: „nem”. Próbáld újra.' },
    test: { h2: 'Ellenőrizd', p: 'Négy kérdés van. Ha valamelyik nem sikerül, visszaviszlek ahhoz a lépéshez, amelyik elmagyarázza.' },
    start: 'Kezdés',
    check: [['Hogyan olvasod ezt?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['„Finom volt”', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['„Nem volt csípős”', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Mit jelent ez?', '次の電車', ['a következő vonat', 'ez a vonat', 'az utolsó vonat', 'a kiotói vonat'], 3]],
    ok: 'Így van!', no: 'Majdnem. A válasz:', back: 'Vissza ide: {n}. lépés', done: 'Elolvastál egy szót, véleményt mondtál, és felszálltál a vonatra. Mindezt japánul.', doneP: 'Az első órán hangosan is kimondjuk. Ingyenes, és {firstLessonMinutes} percig tart.', again: 'Kérdések újra', next: 'Tovább'
  },
  test: { nojs: 'Ehhez a részhez JavaScript kell. Az első órán velem is megcsinálhatod.' },
  contact: {
    heads: { company: 'Kérj ajánlatot', gift: 'Ajándékozz japánórákat', wait: 'Iratkozz fel a várólistára' },
    title: 'Foglald le az ingyenes első japánórát | Mariko Furuya',
    desc: 'Foglald le az első japánórádat Mariko Furuyával: {firstLessonMinutes} perc online, ingyen. Írd meg a célodat, a szintedet és a jó időpontokat.',
    goal: 'Mi érdekel?', goals: ['Japán nyelv nulláról', 'Japán nyelv egy utazáshoz', 'Japán nyelv a JLPT-hez', 'Beszélgetés vagy újrakezdés', 'Japán irodalom olvasása', 'Japánóra a gyerekeimnek', 'Japánóra a cégemnek vagy az iskolámnak', 'Valami más', 'Japán nyelv a Japánba költözéshez', 'Ajándék valakinek', 'Másik nyelv: spanyol, francia vagy német'],
    level: 'Szint', levels: ['semmilyen', 'olvasok kanát', 'N5', 'N4', 'N3', 'N2 vagy magasabb', 'nem tudom'],
    people: 'Ki tanul', peoples: ['egy fő', 'két fő', 'egy csoport'], choose: 'Válassz',
    tz: 'Időzóna', explain: 'A magyarázat nyelve',
    when: 'Ráérek',
    name: 'Név', parent: 'A neved (szülő vagy gondviselő)', email: 'E-mail', message: 'Üzenet', optional: 'nem kötelező', hint: 'Például: áprilisban utazom a nővéremmel.',
    any: 'Írj bármilyen nyelven. Az üzenetben van egy japán összefoglaló is nekem.',
    consent: 'Ezeket az adatokat csak arra használom, hogy válaszoljak neked.', privacy: 'Adatvédelem',
    submit: 'Küldés', byWa: 'Küldés WhatsAppon', byMail: 'E-mail-piszkozat megnyitása', mailNote: ['Nyomd meg a „Küldés” gombot a levelezőprogramodban.', 'Az időpontot én magam erősítem meg.'], required: 'Töltsd ki ezt a mezőt.', badEmail: 'Írj be egy teljes címet, például anna@mail.hu.',
    ready: 'Az üzeneted elkészült', readyP: 'Ha semmi sem nyílt meg, itt válaszd ki, hogyan küldöd el.', mail: 'E-mail', copy: 'Üzenet másolása', copied: 'Másolva', edit: 'Módosítok valamit',
    sent: 'Üzenet elküldve', sentP: 'E-mailben válaszolok.', failed: 'Az üzenet nem ment el. Válassz itt másik módot.',
    direct: 'Inkább űrlap nélkül írnál?', nojs: 'Az űrlap ebben a böngészőben nem működik. Írj nekem itt:',
    giftFields: ['Mit szeretnél ajándékozni', 'Kinek (név a kártyán)', 'Legkésőbb ekkorra érkezzen meg', 'Kitől (a te neved)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Létszám', 'Mire kell nektek a japán nyelv', 'Például: oszakai vendégeket fogadunk, és e-mailben írunk nekik.', 'Mikorra', 'Név és cég vagy iskola'],
    badDate: 'Válaszd a mai vagy egy későbbi napot.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Írsz nekem', 'Írd meg, kinek szól, és mit szeretnél ajándékozni.'], ['Megkapod a kártyát', 'Fizetés után WhatsAppon vagy e-mailben küldöm. Kinyomtathatod vagy továbbküldheted.'], ['Bármikor el lehet kezdeni', 'A megajándékozott ír nekem, és kiválasztja az időpontot. A kártya három évig érvényes.']],
      company: [['Írsz nekem', 'Ha még nincs dátum, hagyd üresen azt a mezőt.'], ['Kapsz egy ajánlatot', 'Javaslok egy tanfolyamot vagy workshopot, és megírom a teljes árat.'], ['Kiválasztjuk az időpontokat', 'Az órák online vannak. Valenciában személyes workshopot is tartok.']],
      wait: [['Írsz nekem', 'Írd meg, milyen szinten vagy, és melyik időpontok jók neked.'], ['Összeáll a csoport', 'Amikor elég ember van a te szinteden, megírom neked a napot és az órát.'], ['Te döntesz', 'Akkor mondasz igent vagy nemet. A várólista ingyenes.']]
    },
    gifts: ['Egy óra', 'Egy hónap, 4 óra', 'Japán hat órában', 'Japán hat órában, két főnek'],
    hello: 'Szia, Mariko! Japánul szeretnék tanulni.',
    wait: 'Várólista', waitHint: 'Például: kedden és csütörtökön este érek rá, márciustól.',
    companyLead: 'Írd meg, hány emberről van szó, mit kell tudniuk japánul és mikorra. Javaslattal és teljes árral válaszolok.',
    giftLead: 'Írd meg a nevet, és hogy mikorra kell a kártya. Én magam válaszolok.',
    hellos: { gift: 'Szia, Mariko! Japánórákat szeretnék ajándékozni.', companies: 'Szia, Mariko! Céges japánórák érdekelnek.', kids: 'Szia, Mariko! Gyerekeknek szóló japánórák érdekelnek.' },
    waits: { group: 'Szeretnék felkerülni egy csoport várólistájára.', club: 'Szeretnék felkerülni az olvasókör várólistájára.' },
    subject: 'Első japánóra', subjectCompany: 'Japán nyelv egy cégnek', subjectCourse: 'Online tanfolyam egy cégnek vagy iskolának',
    ask: ['Kérj online tanfolyamot', 'Kérj valenciai workshopot'], alone: 'Inkább magánórát foglalok',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Az olvasókörbe N2 szinttől lehet jelentkezni. Szeretnél helyette egy ingyenes első órát?', group: 'A gyerekeket és a kamaszokat a csoporttól külön tanítom. Szeretnél helyette egy ingyenes első órát?' }
  },
  privacy: {
    title: 'Adatvédelem | Mariko Furuya', desc: 'Milyen adatokat használ ez az oldal, és miért.',
    h1: 'Adatvédelem', service: 'Az űrlap egy Google-szolgáltatáson megy át, amely japánra fordítja nekem.',
    cal: 'A foglalások a Cal.com szolgáltatáson mennek át. Ez beírja az időpontot a naptáramba, és elküldi neked a visszaigazolást.',
    pay: 'Ha kártyával vagy PayPallal fizetsz, a fizetés a Stripe vagy a PayPal rendszerén megy át. A kártyád adatait nem látom.',
    firebase: 'Az oldal a Google szerverein van (Firebase Hosting). A visszaélések felismeréséhez a Google néhány hónapig megőrzi a látogatók IP-címét. A Google az Egyesült Államokban is kezelhet adatokat.',
    items: [['Adatkezelő', 'Mariko Furuya, japántanár, Spanyolország.'],
      ['Milyen adatok', 'Csak az, amit az űrlapba írsz. Arra használom, hogy válaszoljak, és megszervezzem az órákat. Ha a WhatsAppot vagy a Gmailt választod, az üzenet azon a szolgáltatáson megy át. Hogy japánul olvassam, a Google Fordítót használom. Másnak nem adom át az adataidat.'],
      ['Jogalap', 'A kérésed és, ha elkezdjük, az órákról szóló szerződés (GDPR 6. cikk (1) bekezdés b) pont).'],
      ['Meddig', 'Amíg a beszélgetés vagy a tanfolyam tart. Utána törlöm, kivéve azt, amit a törvény szerint meg kell őriznem.'],
      ['Sütik', 'Ez az oldal nem használ sütiket, és nem méri a látogatásaidat. Ha megváltoztatod a nyelvet, a betűméretet vagy a sötét módot, a böngésződ megjegyzi. Ha írás közben nyelvet váltasz, a böngésződ ezen a böngészőlapon megőrzi a szövegedet és a kiválasztott időpontokat, és egyszer kitölti velük az űrlapot. Tíz perc után már nem használja őket. A betűk és a képek magáról az oldalról töltődnek be.'],
      ['Tárhely', 'Az oldal a GitHub Pagesen van. A GitHub biztonsági okból rögzítheti a látogatók IP-címét. A GitHub és a Google az Egyesült Államokban is kezelhet adatokat.'],
      ['A jogaid', 'Kérheted tőlem az adataid megtekintését, javítását vagy törlését, egy másolatot, vagy a használatuk korlátozását. Tiltakozhatsz is a használatuk ellen, és panaszt tehetsz a spanyol adatvédelmi hatóságnál (AEPD).']]
  },
  kana: {
    title: 'Nyomtatható hiragana- és katakanatáblázat | Mariko Furuya',
    desc: 'Hiragana- és katakanatáblázat kiejtéssel, ingyen nyomtatható. Takard le a kiejtést a piros lappal, hallgasd meg az írásjeleket, és ismételj.',
    h1: 'Hiragana- és katakanatáblázat',
    lead: 'Ez a 46 alapvető írásjel mindkét szótagírásból, pirossal a kiejtésük. A táblázatot ingyen kinyomtathatod.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Takard le a pirosat a lappal, és mondd ki mindegyik írásjelet. Ha a készülékednek van japán hangja, koppints egy írásjelre, és meghallgathatod.',
    print: 'Táblázat nyomtatása', link: 'Olvasd el az első szavadat',
    h2: 'Hogyan tanuld meg őket',
    p: ['Kezdd napi egy sorral: a, i, u, e, o. Írd le mindegyik írásjelet ötször, és mondd ki hangosan.',
      'A hiraganát japán szavakhoz és a nyelvtanhoz használják, a katakanát más nyelvekből jött szavakhoz, mint a <span lang="ja">ラーメン</span>.',
      'Két kis vonás megváltoztatja a hangot: <span lang="ja">か</span> (ka) helyett <span lang="ja">が</span> (ga) lesz. Egy kis körrel <span lang="ja">は</span> (ha) helyett <span lang="ja">ぱ</span> (pa) lesz.']
  },
  book: {
    h1: 'Foglald le az ingyenes órádat', pick: 'Válassz időpontot', hint: 'Legfeljebb hármat jelölhetsz meg. Az egyiket üzenetben megerősítem.',
    zone: 'Időpontok: {x}', change: 'Időzóna módosítása', none: 'Egyik sem jó? Írd meg az üzenetben, mikor érsz rá.', remove: 'Törlés',
    live: 'A foglalás azonnal érvényes.', loading: 'Szabad időpontok keresése…', go: 'Óra foglalása', done: 'Lefoglaltad az órát',
    doneP: 'E-mailt kapsz a videóhívás linkjével. Onnan módosíthatod vagy le is mondhatod az időpontot.', taken: 'Ezt az időpontot épp most foglalták le. Válassz másikat.'
  },
  pay: {
    title: 'Órák kifizetése | Mariko Furuya',
    desc: 'Oldal Mariko Furuya japánóráinak kifizetéséhez.',
    h1: 'Órák kifizetése', lead: 'Válaszd ki, miben állapodtunk meg.', first: ['Még nem beszéltünk?', 'Foglald le az ingyenes órát'],
    what: 'Mit fizetsz ki', other: 'Más összeg', amount: 'Összeg euróban', badAmount: 'Így írd be az összeget: 85 vagy 85,50.', badLink: 'Nem ismertem fel ezt a fizetési linket. Válaszd ki az órádat, és ellenőrizd a végösszeget.', month: 'havi {x}', total: 'Összesen',
    card: 'Fizetés kártyával', cardP: 'Megnyílik a Stripe biztonságos oldala. Országtól függően Apple Pay vagy Google Pay is használható. A kártyád adatait nem látom.',
    renew: 'A csomag díját minden hónapban levonják, amíg ki nem lépsz.', once: 'Az összeg már be van írva. Semmi sem újul meg magától.', paypal: 'Fizetés PayPallal', bizum: 'Bizum (Spanyolország): {x}',
    plan: 'Heti csomag', by: { card: 'kártyával', transfer: 'átutalással', paypal: 'PayPallal', bizum: 'Bizummal (Spanyolország)' },
    askP: 'Fizethetsz {byMessage}. Kérd el az adatokat. Üzenetben elküldöm őket.', askWa: 'Adatok kérése WhatsAppon', askMail: 'Adatok kérése e-mailben',
    hello: 'Szia, Mariko! Szeretném kifizetni: {x}. Elküldöd az adatokat?',
    stopH2: 'Kilépés a csomagból vagy elállás', stopP: 'A csomagból minden hónap végén kiléphetsz. Az első 14 napban elállhatsz a szerződéstől. Ilyenkor minden megtartott óráért a havi ár negyedét fizeted.', stopEx: 'A {oneMonth}-s csomagod egy órája után {perLesson}-t fizetsz. A többi {refund}-t visszafizetem.',
    withdrawH2: 'Elállás a szerződéstől', withdrawP: 'Az első 14 napban elállhatsz a szerződéstől. Ilyenkor csak a megtartott órákért fizetsz.',
    stopWhat: 'Szeretnék', stops: ['kilépni a csomagból a hónap végén', 'elállni a szerződéstől'], stopHello: 'Szia, Mariko! {n} vagyok. Szeretnék {x}.',
    stopWa: 'Megerősítés WhatsAppon', stopMail: 'Megerősítés e-mailben', portal: 'A havi fizetés megtekintése vagy lemondása'
  }
};
