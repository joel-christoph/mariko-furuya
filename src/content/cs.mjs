export default {
  code: 'cs', name: 'Čeština', og: 'cs_CZ', compact: true,
  slugs: { home: '', mini: 'mini-lekce', kana: 'tabulka-hiragana-katakana', contact: 'kontakt', privacy: 'soukromi', pay: 'platba' },
  ui: {
    skip: 'Přejít na obsah', menu: 'Menu', language: 'Jazyk', newTab: 'otevře se na nové kartě', more: 'Další stránky', source: 'Zdroj',
    place: 'Online po celém světě, osobně po domluvě', here: 'Tento web česky', size: 'Velikost písma', smaller: 'Menší písmo', larger: 'Větší písmo', dark: 'Tmavý režim', light: 'Světlý režim',
    nav: { 'home#prices': 'Ceny', mini: 'Minilekce', 'home#me': 'O mně', kana: 'Hiragana' },
    cta: 'První lekce zdarma', ctaLong: 'Rezervujte si {firstLessonMinutes} minut zdarma', tryMini: 'Vyzkoušejte lekci na 5 minut', speaks: 'Učím anglicky, španělsky, francouzsky, německy, nizozemsky a japonsky.',
    sheetGrip: 'Posuňte červenou fólii', sheetName: 'Červená fólie', sheetOn: 'Řešení jsou zakrytá', sheetOff: 'Řešení jsou vidět', sheetCover: 'Zakrýt červenou', sheetUncover: 'Odebrat fólii',
    listen: 'Poslechnout', voice: 'Je to automatický hlas vašeho zařízení.', noVoice: 'Vaše zařízení nemá japonský hlas. Na první lekci uslyšíte mě.'
  },
  foot: { kana: 'Tabulka hiragany a katakany', mini: 'Minilekce', contact: 'Kontakt', privacy: 'Soukromí', pay: 'Platba za lekce' },
  home: {
    title: 'Lekce japonštiny online s rodilou mluvčí | Mariko Furuya',
    desc: 'Lekce japonštiny online s rodilou mluvčí, spoluautorkou gramatiky vydané Japonskou nadací v Madridu. Pro jednoho nebo pro dva. První lekce zdarma.',
    h1: 'Mluvte japonsky od první lekce',
    lead: 'Jsem Mariko, učitelka z Japonska s více než 15 lety zkušeností. Napište mi, co byste chtěli japonsky říct, a společně to procvičíme. Vysvětluji anglicky, španělsky, francouzsky, německy nebo nizozemsky.',
    after: 'Jedna lekce stojí {one}. Čtyři lekce měsíčně stojí {oneMonth}.', afterLink: 'Ceny pro dva a pro skupiny',
    proof: ['{rating} z 5 v {count} hodnoceních studentů', 'Spoluautorka <cite>Marugoto Gramática B1-2</cite>, Japonská nadace, Madrid'],
    study: {
      q: 'Tohle slovo už znáte. Co je tu napsáno?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'V Japonsku má mnoho učebnic řešení vytištěná červeně. Pod červenou fólií červená zmizí. Tak se opakuje učivo.',
      done: 'Emoji. Právě jste přečetli své první slovo v japonštině.', doneCta: 'Pokračovat minilekcí'
    },
    goals: {
      h2: 'Proč se chcete učit japonsky?',
      items: [
        ['tea', 590, 435, 'Abyste mluvili a četli', 'Začínáte od nuly nebo navazujete na to, co jste kdysi uměli. Vyprávíte mi japonsky o svém týdnu a z toho vychází gramatika. Později čteme povídky.', 'Podívat se na ceny', 'home#prices'],
        ['torii', 610, 450, 'Abyste jeli do Japonska', 'Přineste si plán cesty a nacvičíme, jak koupit jízdenku, rezervovat stůl a porozumět odpovědi.', 'Japonsko v šesti lekcích', 'contact?goal=1'],
        ['brush', 570, 452, 'Abyste složili JLPT', 'Pracujeme s otázkami jako u zkoušky. Naučíte se vidět, která nápověda odpověď vylučuje.', 'Připravit se na zkoušku', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Dobrý den, jsem Mariko',
      p: ['Vystudovala jsem japonskou literaturu na univerzitě Meidži v Tokiu. Dnes žiji ve Španělsku.',
        'Na univerzitě v Mnichově psali moji studenti japonsky o restauracích, které znali. Jak se řekne „bylo to výborné“, si zapamatujete lépe, když to jídlo ještě vidíte před sebou.',
        'Na lekcích mluvíme japonsky od prvního dne. Když něco není jasné, vysvětlím to anglicky nebo španělsky.'],
      list: [['Jsem spoluautorkou <cite>Marugoto Gramática B1-2</cite>, gramatiky Japonské nadace ve španělštině', 'marugoto'],
        ['Učila jsem na univerzitě LMU a na Technické univerzitě v Mnichově', null],
        ['Absolvovala jsem 420hodinový kurz výuky japonštiny jako cizího jazyka', null]]
    },
    reviews: {
      h2: 'Co říkají studenti',
      quote: '„S jejími lekcemi na sebe pokroky nenechají dlouho čekat.“', by: 'Hodnocení na webu Tusclasesparticulares. Přeloženo z francouzštiny.',
      p: 'Studenti oceňují také trpělivost, praktické lekce a to, že mluvíme japonsky od začátku.',
      line: '{rating} z 5 v {count} hodnoceních'
    }
  },
  prices: {
    h2: 'Ceny',
    head: ['Lekce', '1 osoba', '2 osoby'], each: '{x} za lekci', pp: '{x} na osobu', both: '{x} na osobu za lekci',
    rows: [['Každý týden, v čase podle vás', '4 lekce po 60 minutách měsíčně', '{oneMonth}', '{twoMonth}'],
      ['Jedna samostatná lekce', '60 minut', '{one}', '{two}'],
      ['Japonsko v šesti lekcích', '6 lekcí po 60 minutách před cestou', '{oneTrip}', '{twoTrip}'],
      ['Život v Japonsku, dvanáct lekcí', '12 lekcí po 60 minutách před stěhováním', '{oneLive}', '{twoLive}']],
    more: [['group', 'Skupina 3 až 6 lidí.', '4 lekce po 60 minutách měsíčně. Cena za osobu.', '{groupMonth}', 'Čekací listina', 'contact?wait=group'],
      ['club', 'Čtenářský klub v japonštině, od N2.', 'Jednou za měsíc, 90 minut, 4 až 8 lidí. Cena za osobu.', '{readingClub}', 'Čekací listina', 'contact?wait=club'],
      ['kids', 'Děti a dospívající.', '4 lekce po 45 minutách měsíčně.', '{kidsMonth}', '', ''],
      ['languages', 'Španělština, francouzština a němčina.', '4 lekce po 60 minutách měsíčně.', '{oneMonth}', 'První lekce zdarma', 'contact?goal=10'],
      ['company', 'Firmy a školy.', '60 minut online, nejvýše 6 osob.', 'od {companyFrom}', 'Požádat o online kurz', 'contact?goal=6'],
      ['workshop', 'Workshop ve Valencii.', 'Půl dne pro firmy, školy a spolky.', 'od {workshopFrom}', 'Požádat o workshop ve Valencii', 'contact?goal=6'],
      ['gift', 'Dárkový poukaz.', 'Jedna lekce, měsíc nebo kurz. Platí tři roky.', 'od {one}', 'Objednat poukaz', 'contact?goal=9']],
    next: 'Další skupina: {level}, {date}, {time} (španělský čas). Volná místa: {places}.', zero: 'od nuly',
    note: 'Ceny pro nové studenty v roce {year}. Lekci můžete zdarma zrušit nejpozději 24 hodin předem a plán ukončit na konci každého měsíce.',
    fx: 'Platí se v eurech. Částka ve vaší měně je orientační.'
  },
  terms: { fifthTwo: 'Pro dvě osoby stojí {x}.', makeUp: 'Když lekci zrušíte včas, přesuneme ji na jiný den do {x} dnů.' },
  faqs: {
    h2: 'Časté otázky',
    items: [
      ['Mohu začít, když neumím japonsky číst?', 'Ano. Začneme jednoduchým představením. První znaky přijdou se slovy, která už používáte.'],
      ['V jakém jazyce lekce probíhají?', 'Procvičujeme v japonštině. Vysvětluji anglicky, španělsky, francouzsky, německy nebo nizozemsky. Česky nemluvím, ale napsat mi česky můžete.'],
      ['Mohu se učit z jiné země?', 'Ano, z kterékoli země. Formulář mi ukáže vaše hodiny ve španělském čase. Cena je všude stejná.'],
      ['Jak se platí?', 'Zaplatit můžete {by}. Plán se platí na začátku měsíce. První lekce je zdarma.'],
      ['A když má měsíc pět týdnů?', 'Plán obsahuje čtyři lekce. Pátý týden máte volno, nebo si přidáte lekci za {perLesson}.{fifthTwo}'],
      ['Co potřebuji na online lekci?', 'Počítač nebo tablet s kamerou, připojení k internetu a sešit.'],
      ['Je tu věková hranice?', 'Ne. Mým studentům bylo od 12 do 93 let.'],
      ['A když musím lekci zrušit?', 'Nejpozději 24 hodin předem je to zdarma. Později platíte polovinu.{makeUp}'],
      ['S jakou učebnicí pracujeme?', 'Záleží na vaší úrovni a cíli. Učebnici <cite>Marugoto</cite> znám velmi dobře, protože jsem spoluautorkou její gramatiky ve španělštině pro úroveň B1-2.'],
      ['Jsme dva a nejsme na stejné úrovni. Můžeme se učit spolu?', 'Ano, pokud je rozdíl malý. Zjistíme to na první lekci.']
    ]
  },
  steps: [['一', 'ichi', 'Napíšete mi', 'Řekněte mi, čeho chcete dosáhnout a které časy vám vyhovují.'],
    ['二', 'ni', 'Máme první lekci', 'Je online, trvá {firstLessonMinutes} minut a je zdarma.'],
    ['三', 'san', 'Dostanete plán', 'Navrhnu, na čem pracovat a kdy. Rozhodnutí je na vás.']],
  talk: { h2: 'Co byste chtěli říct japonsky?', p: 'Napište mi svůj cíl, klidně česky. Odpovídám osobně.' },
  mini: {
    title: 'Minilekce japonštiny zdarma za 5 minut | Mariko Furuya',
    desc: 'Trocha japonštiny za pět minut: přečtěte slovo, řekněte, jaký byl ramen, a nastupte do správného vlaku. Zdarma a bez registrace.',
    h1: 'Minilekce japonštiny',
    lead: 'Přečtěte slovo, řekněte, jaký byl ramen, a nastupte do správného vlaku. Trvá to pět minut, bez registrace.',
    read: { h2: 'Přečtěte si slovo', p: 'Je to jídlo, které znáte. Podívejte se na znaky, zamyslete se a posuňte fólii.', long: 'dlouze', note: 'Tyto znaky se jmenují katakana. Píší se jimi slova z jiných jazyků.', done: 'Rāmen. Čárka prodlužuje předchozí samohlásku.' },
    taste: { h2: 'Řekněte, jaké to bylo', p: 'Včera jste v Tokiu měli ramen. Dnes se vás někdo ptá, jaký byl. Vyberte větu a sledujte, jak se mění konec.' },
    say: [['Byl výborný', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> znamená „výborný“. Když mluvíme o včerejšku, poslední <b lang="ja">い</b> se změní na <b lang="ja">かった</b>.'],
      ['Byl pálivý', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> znamená „pálivý“. Konec se mění stejně.'],
      ['Nebyl pálivý', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Pro zápor se poslední <b lang="ja">い</b> změní na <b lang="ja">くなかった</b>.'],
      ['Nebyl dobrý', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Konec je stejný jako u „nebyl pálivý“. Teď už umíte říct, jak vám jídlo chutnalo.']],
    train: { h2: 'Nastupte do vlaku', p: 'Stojíte na nástupišti. Ptáte se, jestli tento vlak jede do Kjóta.', you: 'Vy', staff: 'Zaměstnanec stanice', q: 'Co uděláte?', opts: ['Nastoupím do tohoto vlaku', 'Počkám na další'], right: 'Správně. <b lang="ja">いいえ</b> je „ne“. <b lang="ja">次の電車</b> je „další vlak“.', wrong: 'Tento vlak do Kjóta nejede. Odpověď začíná slovem <b lang="ja">いいえ</b>, které znamená „ne“. Zkuste to znovu.' },
    test: { h2: 'Ověřte si to', p: 'Jsou tu čtyři otázky. Když se některá nepovede, vrátíte se ke kroku, který ji vysvětluje.' },
    start: 'Začít',
    check: [['Jak se to čte?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['„Byl výborný“', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['„Nebyl pálivý“', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Co to znamená?', '次の電車', ['další vlak', 'tento vlak', 'poslední vlak', 'vlak do Kjóta'], 3]],
    ok: 'Správně!', no: 'Skoro. Odpověď je:', back: 'Zpět ke kroku {n}', done: 'Přečetli jste slovo, řekli svůj názor a nastoupili do vlaku. Všechno japonsky.', doneP: 'Na první lekci to řekneme nahlas. Je zdarma a trvá {firstLessonMinutes} minut.', again: 'Zopakovat otázky', next: 'Další'
  },
  test: { nojs: 'Tato část potřebuje JavaScript. Můžete ji také udělat se mnou na první lekci.' },
  contact: {
    heads: { company: 'Požádejte o nabídku', gift: 'Darujte lekce japonštiny', wait: 'Zapište se na čekací listinu' },
    title: 'Objednejte si první lekci japonštiny zdarma | Mariko Furuya',
    desc: 'Objednejte si první lekci japonštiny s Mariko Furuya: {firstLessonMinutes} minut online, zdarma. Napište mi svůj cíl, úroveň a časy.',
    goal: 'O co máte zájem?', goals: ['Japonština od nuly', 'Japonština na cestu', 'Japonština na zkoušku JLPT', 'Konverzace nebo oživení japonštiny', 'Četba japonské literatury', 'Japonština pro mé děti', 'Japonština pro mou firmu nebo školu', 'Něco jiného', 'Japonština pro život v Japonsku', 'Dárek pro někoho', 'Jiný jazyk: španělština, francouzština nebo němčina'],
    level: 'Úroveň', levels: ['žádná', 'čtu kanu', 'N5', 'N4', 'N3', 'N2 nebo vyšší', 'nevím'],
    people: 'Kdo se učí', peoples: ['jedna osoba', 'dvě osoby', 'skupina'], choose: 'Vyberte',
    tz: 'Časové pásmo', explain: 'Jazyk výkladu',
    when: 'Mám čas',
    name: 'Jméno', parent: 'Vaše jméno (rodič nebo zákonný zástupce)', email: 'E-mail', message: 'Zpráva', optional: 'nepovinné', hint: 'Například: v dubnu jedu se sestrou.',
    any: 'Pište v kterémkoli jazyce. Zpráva obsahuje také shrnutí v japonštině pro mě.',
    consent: 'Tyto údaje použiji jen k tomu, abych vám odpověděla.', privacy: 'Soukromí',
    submit: 'Odeslat', byWa: 'Poslat přes WhatsApp', byMail: 'Otevřít koncept e-mailu', mailNote: ['Ve svém e-mailovém programu stiskněte „Odeslat“.', 'Čas vám potvrdím osobně.'], required: 'Vyplňte toto pole.', badEmail: 'Napište celou adresu, například anna@mail.cz.',
    ready: 'Vaše zpráva je připravená', readyP: 'Pokud se nic neotevřelo, vyberte tady, jak ji poslat.', mail: 'E-mail', copy: 'Kopírovat zprávu', copied: 'Zkopírováno', edit: 'Něco změnit',
    sent: 'Zpráva odeslána', sentP: 'Odpovím vám e-mailem.', failed: 'Zpráva neodešla. Vyberte tady jiný způsob.',
    direct: 'Chcete raději napsat bez formuláře?', nojs: 'Formulář v tomto prohlížeči nefunguje. Napište mi zde:',
    giftFields: ['Co chcete darovat', 'Pro (jméno na poukazu)', 'Má dorazit nejpozději', 'Od (vaše jméno)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Počet osob', 'K čemu japonštinu potřebujete', 'Například: přijímáme hosty z Ósaky a píšeme jim e-maily.', 'Do kdy', 'Jméno a firma nebo škola'],
    badDate: 'Vyberte dnešní nebo pozdější den.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Napíšete mi', 'Řekněte mi, pro koho poukaz je a co chcete darovat.'], ['Dostanete poukaz', 'Po zaplacení ho pošlu přes WhatsApp nebo e-mailem. Můžete ho vytisknout nebo přeposlat.'], ['Začít se dá kdykoli', 'Obdarovaný mi napíše a vybere si čas. Poukaz platí tři roky.']],
      company: [['Napíšete mi', 'Pokud ještě neznáte termín, nechte pole prázdné.'], ['Dostanete nabídku', 'Navrhnu kurz nebo workshop a řeknu vám celkovou cenu.'], ['Vybereme termíny', 'Lekce jsou online. Ve Valencii vedu i workshopy na místě.']],
      wait: [['Napíšete mi', 'Řekněte mi, jakou máte úroveň a které časy vám vyhovují.'], ['Sejde se skupina', 'Až bude dost lidí na vaší úrovni, napíšu vám den a hodinu.'], ['Rozhodnutí je na vás', 'Pak mi řeknete ano, nebo ne. Čekací listina je zdarma.']]
    },
    gifts: ['Jedna lekce', 'Měsíc, 4 lekce', 'Japonsko v šesti lekcích', 'Japonsko v šesti lekcích, pro dva'],
    hello: 'Dobrý den, Mariko. Chci se učit japonsky.',
    wait: 'Čekací listina', waitHint: 'Například: mohu v úterý a ve čtvrtek večer, od března.',
    companyLead: 'Napište mi, kolika lidí se to týká, co mají japonsky zvládnout a do kdy. Odpovím s návrhem a celkovou cenou.',
    giftLead: 'Napište mi jméno a den, kdy poukaz potřebujete. Odpovídám osobně.',
    hellos: { gift: 'Dobrý den, Mariko. Chci darovat lekce japonštiny.', companies: 'Dobrý den, Mariko. Mám zájem o lekce japonštiny pro firmu.', kids: 'Dobrý den, Mariko. Mám zájem o lekce japonštiny pro děti.' },
    waits: { group: 'Chci se zapsat na čekací listinu do skupiny.', club: 'Chci se zapsat na čekací listinu do čtenářského klubu.' },
    subject: 'První lekce japonštiny', subjectCompany: 'Japonština pro firmu', subjectCourse: 'Online kurz pro firmu nebo školu',
    ask: ['Požádat o online kurz', 'Požádat o workshop ve Valencii'], alone: 'Raději si rezervovat soukromou lekci',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Čtenářský klub je pro lidi od úrovně N2. Chcete místo toho první lekci zdarma?', group: 'Děti a dospívající učím zvlášť, mimo skupinu. Chcete místo toho první lekci zdarma?' }
  },
  privacy: {
    title: 'Soukromí | Mariko Furuya', desc: 'Jaké údaje tento web používá a proč.',
    h1: 'Soukromí', service: 'Formulář prochází službou Google, která mi ho překládá do japonštiny.',
    cal: 'Rezervace jdou přes Cal.com. Služba zapíše termín do mého kalendáře a pošle vám potvrzení.',
    pay: 'Pokud platíte kartou nebo přes PayPal, platba jde přes Stripe nebo PayPal. Údaje o vaší kartě nevidím.',
    firebase: 'Web běží na serverech společnosti Google (Firebase Hosting). Kvůli odhalování zneužití uchovává Google IP adresu návštěvníků několik měsíců. Google může údaje zpracovávat i ve Spojených státech.',
    items: [['Správkyně údajů', 'Mariko Furuya, učitelka japonštiny, Španělsko.'],
      ['Jaké údaje', 'Jen to, co napíšete do formuláře. Slouží k tomu, abych vám odpověděla a naplánovala lekce. Když zvolíte WhatsApp nebo Gmail, zpráva jde přes tuto službu. Abych si ji přečetla japonsky, používám Překladač Google. Nikomu dalšímu vaše údaje nedávám.'],
      ['Právní základ', 'Vaše žádost a, pokud začneme, smlouva o lekcích (čl. 6 odst. 1 písm. b) GDPR).'],
      ['Jak dlouho', 'Dokud trvá komunikace nebo kurz. Potom je smažu, kromě toho, co musím uchovat podle zákona.'],
      ['Cookies', 'Tento web nepoužívá cookies a neměří vaše návštěvy. Když změníte jazyk, velikost písma nebo tmavý režim, váš prohlížeč si to zapamatuje. Když během psaní změníte jazyk, prohlížeč uchová váš text a vybrané časy v této kartě a jednou jimi vyplní formulář. Po deseti minutách už je nepoužije. Písma a obrázky jsou přímo z tohoto webu.'],
      ['Hosting', 'Web běží na GitHub Pages. GitHub může z bezpečnostních důvodů zaznamenat IP adresu návštěvníků. GitHub a Google mohou údaje zpracovávat i ve Spojených státech.'],
      ['Vaše práva', 'Můžete mě požádat o náhled, opravu nebo smazání svých údajů, o jejich kopii nebo o omezení jejich používání. Můžete také vznést námitku proti jejich používání nebo se obrátit na španělský úřad pro ochranu údajů (AEPD).']]
  },
  kana: {
    title: 'Tabulka hiragany a katakany k tisku | Mariko Furuya',
    desc: 'Tabulka hiragany a katakany s výslovností, zdarma k tisku. Zakryjte čtení červenou fólií, poslechněte si každý znak a opakujte.',
    h1: 'Tabulka hiragany a katakany',
    lead: 'Je to 46 základních znaků každé slabičné abecedy se čtením v červené barvě. Tabulku si můžete zdarma vytisknout.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Zakryjte červenou barvu fólií a řekněte, jak se každý znak čte. Pokud má vaše zařízení japonský hlas, klepněte na znak a uslyšíte ho.',
    print: 'Vytisknout tabulku', link: 'Přečíst první slovo',
    h2: 'Jak se je naučit',
    p: ['Začněte jednou řadou denně: a, i, u, e, o. Každý znak napište pětkrát a řekněte ho nahlas.',
      'Hiragana slouží pro japonská slova a gramatiku. Katakana slouží pro slova z jiných jazyků, třeba <span lang="ja">ラーメン</span>.',
      'Dvě čárky mění zvuk: <span lang="ja">か</span> (ka) se změní na <span lang="ja">が</span> (ga). Kroužek změní <span lang="ja">は</span> (ha) na <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Rezervujte si lekci zdarma', pick: 'Vyberte si čas', hint: 'Můžete označit až tři. Jeden vám potvrdím zprávou.',
    zone: 'Časy: {x}', change: 'Změnit časové pásmo', none: 'Nehodí se žádný? Napište do zprávy, kdy můžete.', remove: 'Odebrat',
    live: 'Termín se rezervuje hned.', loading: 'Hledám volné časy…', go: 'Rezervovat lekci', done: 'Lekce je rezervovaná',
    doneP: 'Přijde vám e-mail s odkazem na videohovor. Termín v něm můžete také změnit nebo zrušit.', taken: 'Tento čas už je obsazený. Vyberte prosím jiný.'
  },
  pay: {
    title: 'Platba za lekce | Mariko Furuya',
    desc: 'Stránka pro platbu lekcí japonštiny u Mariko Furuya.',
    h1: 'Platba za lekce', lead: 'Vyberte, na čem jsme se domluvili.', first: ['Ještě jsme spolu nemluvili?', 'Rezervujte si lekci zdarma'],
    what: 'Za co platíte', other: 'Jiná částka', amount: 'Částka v eurech', badAmount: 'Napište částku takto: 85 nebo 85,50.', badLink: 'Tento odkaz na platbu jsem nerozpoznala. Vyberte svou lekci a zkontrolujte celkovou částku.', month: '{x} měsíčně', total: 'Celkem',
    card: 'Zaplatit kartou', cardP: 'Otevře se zabezpečená stránka Stripe. Podle země můžete zaplatit i přes Apple Pay nebo Google Pay. Údaje o vaší kartě nevidím.',
    renew: 'Plán se strhává každý měsíc, dokud ho neukončíte.', once: 'Částka je už vyplněná. Nic se neobnovuje automaticky.', paypal: 'Zaplatit přes PayPal', bizum: 'Bizum (Španělsko): {x}',
    plan: 'Týdenní plán', by: { card: 'kartou', transfer: 'převodem', paypal: 'přes PayPal', bizum: 'přes Bizum (Španělsko)' },
    askP: 'Zaplatit můžete {byMessage}. Napište si o údaje. Pošlu vám je ve zprávě.', askWa: 'Požádat o údaje přes WhatsApp', askMail: 'Požádat o údaje e-mailem',
    hello: 'Dobrý den, Mariko. Chci zaplatit: {x}. Můžete mi poslat údaje?',
    stopH2: 'Ukončení plánu nebo odstoupení od smlouvy', stopP: 'Plán můžete ukončit na konci každého měsíce. Během prvních 14 dnů můžete od smlouvy odstoupit. Za každou lekci, která proběhla, pak zaplatíte čtvrtinu měsíční ceny.', stopEx: 'Po jedné lekci ze svého plánu za {oneMonth} zaplatíte {perLesson}. Zbývajících {refund} vám vrátím.',
    withdrawH2: 'Odstoupení od smlouvy', withdrawP: 'Během prvních 14 dnů můžete od smlouvy odstoupit. Pak zaplatíte jen za lekce, které proběhly.',
    stopWhat: 'Chci', stops: ['ukončit plán na konci měsíce', 'odstoupit od smlouvy'], stopHello: 'Dobrý den, Mariko. Tady {n}. Chci {x}.',
    stopWa: 'Potvrdit přes WhatsApp', stopMail: 'Potvrdit e-mailem', portal: 'Zobrazit nebo zrušit měsíční platbu'
  }
};
