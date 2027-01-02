export default {
  code: 'it', name: 'Italiano', og: 'it_IT', compact: true,
  slugs: { home: '', mini: 'mini-lezione', kana: 'tabella-hiragana-katakana', contact: 'contatti', privacy: 'privacy', pay: 'pagare' },
  ui: {
    skip: 'Vai al contenuto', menu: 'Menu', language: 'Lingua', newTab: 'si apre in una nuova scheda', more: 'Altre pagine', source: 'Fonte',
    place: 'Online in tutto il mondo, di persona su richiesta', here: 'Questo sito in italiano', size: 'Dimensione del testo', smaller: 'Testo più piccolo', larger: 'Testo più grande', dark: 'Modalità scura', light: 'Modalità chiara',
    nav: { 'home#prices': 'Prezzi', mini: 'Mini lezione', 'home#me': 'Chi sono', kana: 'Hiragana' },
    cta: 'Prima lezione gratuita', ctaLong: 'Prenota {firstLessonMinutes} minuti gratis', tryMini: 'Prova 5 minuti di lezione', speaks: 'Insegno in inglese, spagnolo, francese, tedesco, olandese e giapponese.',
    sheetGrip: 'Sposta il foglio rosso', sheetName: 'Foglio rosso', sheetOn: 'Le soluzioni sono coperte', sheetOff: 'Le soluzioni sono visibili', sheetCover: 'Copri il rosso', sheetUncover: 'Togli il foglio',
    listen: 'Ascolta', voice: 'La voce è quella automatica del tuo dispositivo.', noVoice: 'Il tuo dispositivo non ha una voce giapponese. Alla prima lezione la senti da me.'
  },
  foot: { kana: 'Tabella di hiragana e katakana', mini: 'Mini lezione', contact: 'Contatti', privacy: 'Privacy', pay: 'Pagare le lezioni' },
  home: {
    title: 'Lezioni di giapponese online con insegnante madrelingua | Mariko Furuya',
    desc: 'Lezioni di giapponese online con un’insegnante madrelingua, coautrice di una grammatica della Japan Foundation. Da soli o in due. Prima lezione gratuita.',
    h1: 'Parla giapponese dalla prima lezione',
    lead: 'Sono Mariko, insegnante giapponese con oltre 15 anni di esperienza. Dimmi una cosa che vorresti dire e la proviamo insieme. Spiego in inglese, spagnolo, francese, tedesco o olandese.',
    after: 'Una lezione singola costa {one}. Quattro lezioni al mese costano {oneMonth}.', afterLink: 'Prezzi per due persone e per gruppi',
    proof: ['{rating} su 5 in {count} recensioni di studenti', 'Coautrice di <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid'],
    study: {
      q: 'Conosci già questa parola. Che cosa dice?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'In Giappone molti libri di studio hanno le soluzioni in rosso. Sotto un foglio rosso, il rosso sparisce. Così si ripassa.',
      done: 'Emoji. Hai appena letto la tua prima parola in giapponese.', doneCta: 'Continua con la mini lezione'
    },
    goals: {
      h2: 'Perché vuoi imparare il giapponese?',
      items: [
        ['tea', 590, 435, 'Per parlare e leggere', 'Parti da zero o riprendi quello che sapevi. Mi racconti la tua settimana in giapponese e da lì nasce la grammatica. Più avanti leggiamo racconti.', 'Vedi i prezzi', 'home#prices'],
        ['torii', 610, 450, 'Per viaggiare in Giappone', 'Porta il tuo itinerario e proviamo come comprare un biglietto, prenotare un tavolo e capire la risposta.', 'Il Giappone in sei lezioni', 'contact?goal=1'],
        ['brush', 570, 452, 'Per superare il JLPT', 'Lavoriamo con domande come quelle dell’esame. Impari a vedere quale indizio esclude ogni risposta.', 'Prepara l’esame', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Ciao, sono Mariko',
      p: ['Ho studiato letteratura giapponese all’Università Meiji di Tokyo. Oggi vivo in Spagna.',
        'All’università, a Monaco di Baviera, i miei studenti scrivevano in giapponese di ristoranti che conoscevano. Si ricorda meglio come si dice «era delizioso» quando si ha ancora in mente il piatto.',
        'A lezione parliamo giapponese dal primo giorno. Se qualcosa non è chiaro, te lo spiego in inglese o in spagnolo.'],
      list: [['Sono coautrice di <cite>Marugoto Gramática B1-2</cite>, la grammatica in spagnolo della Japan Foundation', 'marugoto'],
        ['Ho insegnato alla LMU e all’Università tecnica di Monaco di Baviera', null],
        ['Ho completato una formazione di 420 ore per insegnare il giapponese agli stranieri', null]]
    },
    reviews: {
      h2: 'Che cosa dicono gli studenti',
      quote: '«Con le sue lezioni i progressi non si fanno attendere.»', by: 'Uno studente su Tusclasesparticulares. Tradotto dal francese.',
      p: 'Apprezzano anche la pazienza, le lezioni pratiche e il fatto di parlare giapponese fin dall’inizio.',
      line: '{rating} su 5 in {count} recensioni'
    }
  },
  prices: {
    h2: 'Prezzi',
    head: ['Lezione', '1 persona', '2 persone'], each: '{x} a lezione', pp: '{x} a persona', both: '{x} a persona per lezione',
    rows: [['Ogni settimana, all’ora che scegli', '4 lezioni di 60 minuti al mese', '{oneMonth}', '{twoMonth}'],
      ['Una lezione singola', '60 minuti', '{one}', '{two}'],
      ['Il Giappone in sei lezioni', '6 lezioni di 60 minuti prima del viaggio', '{oneTrip}', '{twoTrip}'],
      ['Vivere in Giappone, dodici lezioni', '12 lezioni di 60 minuti prima di trasferirti', '{oneLive}', '{twoLive}']],
    more: [['group', 'Gruppo da 3 a 6.', '4 lezioni di 60 minuti al mese. Prezzo a persona.', '{groupMonth}', 'Lista d’attesa', 'contact?wait=group'],
      ['club', 'Club di lettura in giapponese, dal livello N2.', 'Una volta al mese, 90 minuti, da 4 a 8 persone. Prezzo a persona.', '{readingClub}', 'Lista d’attesa', 'contact?wait=club'],
      ['kids', 'Bambini e ragazzi.', '4 lezioni di 45 minuti al mese.', '{kidsMonth}', '', ''],
      ['languages', 'Spagnolo, francese e tedesco.', '4 lezioni di 60 minuti al mese.', '{oneMonth}', 'Prima lezione gratuita', 'contact?goal=10'],
      ['company', 'Aziende e scuole.', '60 minuti online, fino a 6 persone.', 'da {companyFrom}', 'Chiedi un corso online', 'contact?goal=6'],
      ['workshop', 'Workshop a Valencia.', 'Mezza giornata per aziende, scuole e associazioni.', 'da {workshopFrom}', 'Chiedi un workshop a Valencia', 'contact?goal=6'],
      ['gift', 'Buono regalo.', 'Una lezione, un mese o un corso. Vale tre anni.', 'da {one}', 'Chiedi un buono', 'contact?goal=9']],
    next: 'Prossimo gruppo: {level}, {date}, {time} (ora della Spagna). Posti: {places}.', zero: 'da zero',
    note: 'Prezzi {year} per i nuovi studenti. Puoi annullare una lezione gratis fino a 24 ore prima e lasciare il piano alla fine di ogni mese.',
    fx: 'Si paga in euro. L’importe nella tua valuta è approssimativo.'
  },
  terms: { fifthTwo: 'In due costa {x}.', makeUp: 'Se annulli in tempo, spostiamo la lezione a un altro giorno entro {x} giorni.' },
  faqs: {
    h2: 'Domande frequenti',
    items: [
      ['Posso iniziare senza saper leggere il giapponese?', 'Sì. Cominciamo con una presentazione semplice. I primi caratteri arrivano con le parole che già usi.'],
      ['In che lingua sono le lezioni?', 'Pratichiamo in giapponese. Spiego in inglese, spagnolo, francese, tedesco o olandese. Non parlo italiano, ma puoi scrivermi in italiano.'],
      ['Posso prendere lezioni da un altro Paese?', 'Sì, da qualsiasi Paese. Il modulo mi mostra i tuoi orari nell’ora spagnola. Il prezzo è lo stesso ovunque.'],
      ['Come si paga?', 'Con {by}. Il piano si paga all’inizio del mese. La prima lezione è gratuita.'],
      ['E se il mese ha cinque settimane?', 'Il piano comprende quattro lezioni. La quinta settimana fai una pausa o aggiungi una lezione a {perLesson}.{fifthTwo}'],
      ['Che cosa serve per una lezione online?', 'Un computer o un tablet con videocamera, una connessione a internet e un quaderno.'],
      ['C’è un limite di età?', 'No. I miei studenti avevano tra i 12 e i 93 anni.'],
      ['E se devo annullare una lezione?', 'Fino a 24 ore prima è gratis. Se avvisi più tardi, paghi la metà.{makeUp}'],
      ['Con quale libro lavoriamo?', 'Dipende dal tuo livello e dal tuo obiettivo. Conosco bene il metodo <cite>Marugoto</cite>, perché sono coautrice della sua grammatica in spagnolo per il livello B1-2.'],
      ['Siamo in due, con livelli diversi. Possiamo studiare insieme?', 'Sì, se la differenza è piccola. Lo vediamo alla prima lezione.']
    ]
  },
  steps: [['一', 'ichi', 'Mi scrivi', 'Dimmi che cosa vuoi raggiungere e quali orari ti vanno bene.'],
    ['二', 'ni', 'Facciamo la prima lezione', 'È online, dura {firstLessonMinutes} minuti ed è gratuita.'],
    ['三', 'san', 'Ricevi un piano', 'Ti propongo su che cosa lavorare e a che ora. Decidi tu.']],
  talk: { h2: 'Che cosa vorresti dire in giapponese?', p: 'Raccontami il tuo obiettivo, anche in italiano. Ti rispondo io stessa.' },
  mini: {
    title: 'Mini lezione di giapponese gratuita, in 5 minuti | Mariko Furuya',
    desc: 'Un po’ di giapponese in cinque minuti: leggi una parola, di’ com’era il ramen e prendi il treno giusto. Gratis e senza registrazione.',
    h1: 'Una mini lezione di giapponese',
    lead: 'Leggi una parola, di’ com’era il ramen e prendi il treno giusto. Bastano cinque minuti, senza registrazione.',
    read: { h2: 'Leggi', p: 'È un piatto che conosci. Guarda i caratteri, pensa e sposta il foglio.', long: 'allunga', note: 'Questi caratteri si chiamano katakana. Servono per le parole che vengono da altre lingue.', done: 'Rāmen. La linea allunga la vocale precedente.' },
    taste: { h2: 'Di’ com’era', p: 'Ieri hai mangiato ramen a Tokyo. Oggi ti chiedono com’era. Scegli una frase e guarda come cambia la fine.' },
    say: [['Era delizioso', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> significa «delizioso». Per parlare di ieri, l’ultima <b lang="ja">い</b> diventa <b lang="ja">かった</b>.'],
      ['Era piccante', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> significa «piccante». La fine cambia allo stesso modo.'],
      ['Non era piccante', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Per dire di no, l’ultima <b lang="ja">い</b> diventa <b lang="ja">くなかった</b>.'],
      ['Non era buono', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'La fine è la stessa di «non era piccante». Ora sai dire che cosa pensi di un piatto.']],
    train: { h2: 'Prendi il treno', p: 'Sei sul binario. Chiedi se questo treno va a Kyoto.', you: 'Tu', staff: 'Personale', q: 'Che cosa fai?', opts: ['Salgo su questo treno', 'Aspetto il prossimo'], right: 'Esatto. <b lang="ja">いいえ</b> è «no». <b lang="ja">次の電車</b> è «il prossimo treno».', wrong: 'Quel treno non va a Kyoto. La risposta comincia con <b lang="ja">いいえ</b>, che significa «no». Riprova.' },
    test: { h2: 'Verifica', p: 'Sono quattro domande. Se ne sbagli una, ti porto al passo che la spiega.' },
    start: 'Inizia',
    check: [['Come si legge?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['«Era delizioso»', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['«Non era piccante»', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Che cosa significa?', '次の電車', ['il prossimo treno', 'questo treno', 'l’ultimo treno', 'il treno per Kyoto'], 3]],
    ok: 'Esatto!', no: 'Quasi. La risposta è:', back: 'Torna al passo {n}', done: 'Hai letto una parola, hai detto la tua opinione e hai preso il treno in giapponese.', doneP: 'Alla prima lezione lo diciamo ad alta voce. È gratuita e dura {firstLessonMinutes} minuti.', again: 'Ripeti le domande', next: 'Avanti'
  },
  test: { nojs: 'Questa parte richiede JavaScript. Puoi farla anche con me alla prima lezione.' },
  contact: {
    heads: { company: 'Chiedi un preventivo', gift: 'Regala lezioni di giapponese', wait: 'Iscriviti alla lista d’attesa' },
    title: 'Prenota la prima lezione di giapponese gratuita | Mariko Furuya',
    desc: 'Prenota la prima lezione di giapponese con Mariko Furuya: {firstLessonMinutes} minuti online, gratis. Dimmi il tuo obiettivo, il tuo livello e i tuoi orari.',
    goal: 'Che cosa ti interessa?', goals: ['Giapponese da zero', 'Giapponese per un viaggio', 'Giapponese per il JLPT', 'Conversare o riprendere il giapponese', 'Leggere letteratura giapponese', 'Giapponese per i miei figli', 'Giapponese per la mia azienda o scuola', 'Altro', 'Giapponese per vivere in Giappone', 'Un regalo per qualcuno', 'Un’altra lingua: spagnolo, francese o tedesco'],
    level: 'Livello', levels: ['nessuno', 'leggo i kana', 'N5', 'N4', 'N3', 'N2 o superiore', 'non lo so'],
    people: 'Chi studia', peoples: ['una persona', 'due persone', 'un gruppo'], choose: 'Scegli',
    tz: 'Fuso orario', explain: 'Lingua delle spiegazioni',
    when: 'Quando posso',
    name: 'Nome', parent: 'Il tuo nome (genitore o tutore)', email: 'E-mail', message: 'Messaggio', optional: 'facoltativo', hint: 'Per esempio: parto ad aprile con mia sorella.',
    any: 'Scrivi nella lingua che preferisci. Il messaggio contiene anche un riassunto in giapponese per me.',
    consent: 'Userò questi dati solo per risponderti.', privacy: 'Privacy',
    submit: 'Invia', byWa: 'Invia con WhatsApp', byMail: 'Apri la bozza dell’e-mail', mailNote: ['Premi «Invia» nel tuo programma di posta.', 'L’orario te lo confermo io stessa.'], required: 'Compila questo campo.', badEmail: 'Scrivi un indirizzo completo, per esempio anna@mail.it.',
    ready: 'Il tuo messaggio è pronto', readyP: 'Se non si è aperto nulla, scegli qui come inviarlo.', mail: 'E-mail', copy: 'Copia il messaggio', copied: 'Copiato', edit: 'Cambia qualcosa',
    sent: 'Messaggio inviato', sentP: 'Ti risponderò per e-mail.', failed: 'Il messaggio non è partito. Scegli qui un altro modo per inviarlo.',
    direct: 'Preferisci scrivere senza modulo?', nojs: 'Il modulo non funziona in questo browser. Scrivimi qui:',
    giftFields: ['Che cosa vuoi regalare', 'Per (nome sul buono)', 'Deve arrivare entro il', 'Da (il tuo nome)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Numero di persone', 'A che cosa vi serve il giapponese', 'Per esempio: riceviamo visite da Osaka e scriviamo e-mail ai colleghi.', 'Entro quando', 'Nome e azienda o scuola'],
    badDate: 'Scegli oggi o un giorno successivo.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Mi scrivi', 'Dimmi per chi è e che cosa vuoi regalare.'], ['Ricevi il buono', 'Dopo il pagamento te lo mando su WhatsApp o via e-mail. Puoi stamparlo o inoltrarlo.'], ['La data d’inizio è libera', 'Chi lo riceve mi scrive e sceglie l’orario. Il buono vale tre anni.']],
      company: [['Mi scrivi', 'Se non c’è ancora una data, lascia vuoto quel campo.'], ['Ricevi un preventivo', 'Ti propongo un corso o un workshop e ti dico il prezzo totale.'], ['Scegliamo le date', 'Le lezioni sono online. A Valencia tengo anche workshop in presenza.']],
      wait: [['Mi scrivi', 'Dimmi qual è il tuo livello e quali orari ti vanno bene.'], ['Il gruppo si forma', 'Quando ci sono abbastanza persone del tuo livello, ti scrivo il giorno e l’ora.'], ['Decidi tu', 'Allora mi dici sì o no. La lista d’attesa è gratuita.']]
    },
    gifts: ['Una lezione', 'Un mese, 4 lezioni', 'Il Giappone in sei lezioni', 'Il Giappone in sei lezioni, per due'],
    hello: 'Ciao Mariko, vorrei imparare il giapponese.',
    wait: 'Lista d’attesa', waitHint: 'Per esempio: posso il martedì e il giovedì sera, da marzo.',
    companyLead: 'Dimmi quante persone sono, che cosa devono saper fare in giapponese e per quando. Ti rispondo con una proposta e un prezzo totale.',
    giftLead: 'Dimmi il nome e per quale giorno ti serve il buono. Ti rispondo io stessa.',
    hellos: { gift: 'Ciao Mariko, vorrei regalare delle lezioni di giapponese.', companies: 'Ciao Mariko, mi interessano le lezioni di giapponese per un’azienda.', kids: 'Ciao Mariko, mi interessano le lezioni di giapponese per bambini.' },
    waits: { group: 'Vorrei entrare nella lista d’attesa per un gruppo.', club: 'Vorrei entrare nella lista d’attesa del club di lettura.' },
    subject: 'Prima lezione di giapponese', subjectCompany: 'Giapponese per un’azienda', subjectCourse: 'Corso online per un’azienda o una scuola',
    ask: ['Chiedi un corso online', 'Chiedi un workshop a Valencia'], alone: 'Preferisco prenotare una lezione privata',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Il club di lettura è per chi ha almeno il livello N2. Preferisci una prima lezione gratuita?', group: 'Ai bambini e ai ragazzi faccio lezione a parte, fuori dal gruppo. Preferisci una prima lezione gratuita?' }
  },
  privacy: {
    title: 'Privacy | Mariko Furuya', desc: 'Quali dati usa questo sito e perché.',
    h1: 'Privacy', service: 'Il modulo passa da un servizio di Google che me lo traduce in giapponese.',
    cal: 'Le prenotazioni passano da Cal.com, che segna l’orario nel mio calendario e ti manda la conferma.',
    pay: 'Se paghi con carta o PayPal, il pagamento passa da Stripe o PayPal. Io non vedo i dati della tua carta.',
    firebase: 'Il sito è sui server di Google (Firebase Hosting). Per individuare gli abusi, Google conserva per alcuni mesi l’indirizzo IP dei visitatori. Google può trattare dati anche negli Stati Uniti.',
    items: [['Responsabile', 'Mariko Furuya, insegnante di giapponese, Spagna.'],
      ['Dati usati', 'Solo quelli che scrivi nel modulo. Servono per risponderti e organizzare le lezioni. Se scegli WhatsApp o Gmail, il messaggio passa da quel servizio. Per leggerlo in giapponese uso Google Traduttore. Non do i tuoi dati a nessun altro.'],
      ['Base giuridica', 'La tua richiesta e, se iniziamo, il contratto per le lezioni (articolo 6, paragrafo 1, lettera b del GDPR).'],
      ['Per quanto tempo', 'Finché dura la conversazione o il corso. Poi li cancello, salvo quelli che la legge impone di conservare.'],
      ['Cookie', 'Questo sito non usa cookie e non misura le tue visite. Se cambi la lingua, la dimensione del testo o la modalità scura, il tuo browser se lo ricorda. Se cambi lingua mentre scrivi, il tuo browser conserva il tuo testo e gli orari scelti in questa scheda e compila il modulo una volta. Dopo dieci minuti, non li usa più. Caratteri e immagini vengono dal sito stesso.'],
      ['Hosting', 'Il sito è su GitHub Pages. GitHub può registrare l’indirizzo IP dei visitatori per motivi di sicurezza. GitHub e Google possono trattare dati anche negli Stati Uniti.'],
      ['I tuoi diritti', 'Puoi chiedermi di vedere, correggere o cancellare i tuoi dati, di riceverne una copia o di limitarne l’uso. Puoi anche opporti a questo uso o presentare reclamo all’autorità spagnola per la protezione dei dati (AEPD).']]
  },
  kana: {
    title: 'Tabella di hiragana e katakana da stampare | Mariko Furuya',
    desc: 'Tabella di hiragana e katakana con la pronuncia, da stampare gratis. Copri le letture con il foglio rosso, ascolta ogni carattere e ripassa.',
    h1: 'Tabella di hiragana e katakana',
    lead: 'Sono i 46 caratteri di base di ogni sillabario, con la lettura in rosso. Puoi stampare la tabella gratis.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Copri il rosso con il foglio e di’ ogni lettura. Se il tuo dispositivo ha una voce giapponese, tocca un carattere per ascoltarlo.',
    print: 'Stampa la tabella', link: 'Leggi la tua prima parola',
    h2: 'Come impararli',
    p: ['Comincia con una riga al giorno: a, i, u, e, o. Scrivi ogni carattere cinque volte e di’ il suono ad alta voce.',
      'Lo hiragana serve per le parole giapponesi e la grammatica. Il katakana serve per le parole di altre lingue, come <span lang="ja">ラーメン</span>.',
      'Due trattini cambiano il suono: <span lang="ja">か</span> (ka) diventa <span lang="ja">が</span> (ga). Un cerchietto trasforma <span lang="ja">は</span> (ha) in <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Prenota la tua lezione gratuita', pick: 'Scegli un orario', hint: 'Puoi segnarne fino a tre. Te ne confermo uno per messaggio.',
    zone: 'Orari di {x}', change: 'Cambia il fuso orario', none: 'Nessuno va bene? Scrivi nel messaggio quando puoi.', remove: 'Togli',
    live: 'L’orario è prenotato subito.', loading: 'Cerco gli orari liberi…', go: 'Prenota la lezione', done: 'Lezione prenotata',
    doneP: 'Ricevi un’e-mail con il link per la videochiamata. Da lì puoi anche cambiare o annullare l’orario.', taken: 'Questo orario è appena stato occupato. Scegline un altro.'
  },
  pay: {
    title: 'Pagare le lezioni | Mariko Furuya',
    desc: 'Pagina per pagare le lezioni di giapponese con Mariko Furuya.',
    h1: 'Pagare le lezioni', lead: 'Scegli quello che abbiamo concordato.', first: ['Non ci siamo ancora parlati?', 'Prenota la lezione gratuita'],
    what: 'Che cosa paghi', other: 'Altro importo', amount: 'Importo in euro', badAmount: 'Scrivi l’importo così: 85 o 85,50.', badLink: 'Non ho riconosciuto questo link di pagamento. Scegli la tua lezione e controlla il totale.', month: '{x} al mese', total: 'Totale',
    card: 'Paga con carta', cardP: 'Si apre la pagina sicura di Stripe. A seconda del Paese puoi pagare anche con Apple Pay o Google Pay. Io non vedo i dati della tua carta.',
    renew: 'Il piano viene addebitato ogni mese finché non lo interrompi.', once: 'L’importo è già inserito. Nulla si rinnova da solo.', paypal: 'Paga con PayPal', bizum: 'Bizum (Spagna): {x}',
    plan: 'Piano settimanale', by: { card: 'carta', transfer: 'bonifico', paypal: 'PayPal', bizum: 'Bizum (Spagna)' },
    askP: 'Puoi pagare con {byMessage}. Chiedimi i dati e te li mando in un messaggio.', askWa: 'Chiedi i dati con WhatsApp', askMail: 'Chiedi i dati per e-mail',
    hello: 'Ciao Mariko, vorrei pagare: {x}. Mi mandi i dati?',
    stopH2: 'Interrompere il piano o recedere', stopP: 'Puoi interrompere il piano alla fine di ogni mese. Nei primi 14 giorni puoi recedere dal contratto. In questo caso paghi un quarto del prezzo mensile per ogni lezione fatta.', stopEx: 'Dopo una lezione del tuo piano da {oneMonth}, paghi {perLesson}. Ti restituisco gli altri {refund}.',
    withdrawH2: 'Recedere dal contratto', withdrawP: 'Nei primi 14 giorni puoi recedere dal contratto. In questo caso paghi solo le lezioni fatte.',
    stopWhat: 'Vorrei', stops: ['interrompere il piano alla fine del mese', 'recedere dal contratto'], stopHello: 'Ciao Mariko, sono {n}. Vorrei {x}.',
    stopWa: 'Conferma con WhatsApp', stopMail: 'Conferma per e-mail', portal: 'Vedi o annulla il pagamento mensile'
  }
};
