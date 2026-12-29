export default {
  code: 'de', name: 'Deutsch', og: 'de_DE',
  slugs: { home: '', lessons: 'unterricht', trip: 'japanisch-fuer-die-reise', exam: 'jlpt', companies: 'unternehmen', about: 'ueber-mariko', test: 'einstufungstest', contact: 'kontakt', privacy: 'datenschutz' },
  ui: {
    skip: 'Direkt zum Inhalt', menu: 'Menü', language: 'Sprache', perPerson: 'pro Person', newTab: 'öffnet in einem neuen Tab',
    nav: { lessons: 'Unterricht und Preise', companies: 'Unternehmen', about: 'Über Mariko', test: 'Einstufungstest' },
    cta: 'Kostenlose Probestunde', prices: 'Preise ansehen',
    sheetGrip: 'Rote Folie verschieben', sheetName: 'Rote Folie', sheetOn: 'Die Lösungen sind verdeckt', sheetOff: 'Die Lösungen sind sichtbar', sheetCover: 'Rot abdecken', sheetUncover: 'Folie wegnehmen',
    source: 'Quelle', footerPlace: 'Unterricht online und in Alcossebre, Spanien', footerMore: 'Weitere Seiten'
  },
  home: {
    title: 'Japanischunterricht online mit Muttersprachlerin | Mariko Furuya',
    desc: 'Japanischunterricht online. Mariko Furuya hat neun Jahre an Münchner Universitäten unterrichtet und eine Grammatik der Japan Foundation mitverfasst. Kostenlose Probestunde.',
    h1: 'Japanisch\u00ADunterricht mit Mariko Furuya',
    lead: 'Sie ist Japanerin und hat neun Jahre an drei Münchner Universitäten unterrichtet. Für die Japan Foundation in Madrid hat sie die Grammatik <cite>Marugoto</cite> B1-2 mitverfasst. Der Unterricht findet online statt.',
    study: {
      q: 'Dieses Wort kennen Sie schon. Was steht hier?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'Kaki',
      note: 'In vielen japanischen Lernbüchern sind die Lösungen rot gedruckt. Unter einer roten Folie verschwindet das Rot. So fragen sich Lernende selbst ab.',
      done: 'Kaki. Sie haben gerade Ihr erstes Wort auf Japanisch gelesen.', doneCta: 'Das nächste lesen Sie in der Probestunde'
    },
    goals: {
      h2: 'Wofür möchten Sie Japanisch lernen?',
      items: [
        ['Für eine Reise nach Japan', '6 Termine in der Gruppe', '{trip6}', 'trip'],
        ['Für den Einstieg ohne Vorkenntnisse', 'Einzelstunde, 60 Minuten', '{private}', 'lessons'],
        ['Für die JLPT-Prüfung', '12 Termine in der Gruppe', '{exam12}', 'exam'],
        ['Um mit anderen zu üben', '3 bis 6 Personen, Preis pro Termin', '{groupPerClass}', 'lessons#group'],
        ['Für meine Kinder mit japanischen Wurzeln', 'wöchentliche Gruppe, Preis pro Monat', '{kidsMonth}', 'lessons#kids'],
        ['Für meinen Beruf oder mein Unternehmen', 'bis zu 6 Personen, Preis pro Stunde', 'ab {companyFrom}', 'companies']
      ]
    },
    who: {
      h2: 'Ihre Lehrerin',
      p: ['Mariko hat an der Meiji-Universität in Tokio japanische Literatur studiert. An der LMU München unterrichtete sie klassisches Japanisch, an der Technischen Universität München modernes Japanisch. Sie hat auch am Europäischen Patentamt unterrichtet.',
        'Im Unterricht spricht sie vom ersten Tag an Japanisch. Was unklar bleibt, erklärt sie auf Deutsch.'],
      link: 'Werdegang und Veröffentlichungen'
    },
    words: {
      h2: 'Wörter, die schon gereist sind',
      p: 'Deutsch und Japanisch haben voneinander Wörter geliehen. Decken Sie das Rot mit der Folie ab und prüfen Sie, wie viele Sie erkennen.',
      a: 'Vom Japanischen ins Deutsche', b: 'Vom Deutschen ins Japanische',
      rowsA: [['人力車', 'jinrikisha', 'Rikscha'], ['醤油', 'shōyu', 'Soja, über das Niederländische'], ['絵文字', 'emoji', 'Emoji, wörtlich „Bildzeichen“']],
      rowsB: [['アルバイト', 'arubaito', 'Arbeit, heute „Nebenjob“'], ['カルテ', 'karute', 'Karte, die Patientenakte'], ['ゲレンデ', 'gerende', 'Gelände, die Skipiste']]
    },
    start: {
      h2: 'So fangen Sie an',
      steps: [['一', 'ichi', 'Sie schreiben Mariko', 'Nennen Sie Ihr Ziel, Ihr Niveau und Ihre freien Zeiten.'],
        ['二', 'ni', 'Sie machen die Probestunde', 'Sie ist online, dauert {firstLessonMinutes} Minuten und ist kostenlos.'],
        ['三', 'san', 'Sie entscheiden, wie es weitergeht', 'Mariko schlägt einen Plan vor. Das Format wählen Sie.']]
    },
    reviews: { h2: 'Bewertungen', p: 'Sie stehen auf zwei Portalen für Privatunterricht.', line: '{rating} von 5 bei {count} Bewertungen', link: 'Auf {site} lesen' },
    end: { h2: 'Schreiben Sie Mariko auf Deutsch', p: 'Sie spricht sechs Sprachen. Nehmen Sie die, die Ihnen am liebsten ist.' }
  },
  lessons: {
    title: 'Japanischunterricht online: Preise und Formate | Mariko Furuya',
    desc: 'Preise für Japanischunterricht mit Mariko Furuya: einzeln, zu zweit, in der kleinen Gruppe, für die Reise, JLPT und Kinder. Kostenlose Probestunde online.',
    h1: 'Unterricht und Preise',
    lead: 'Alle Termine können online stattfinden. Der Preis ist in ganz Europa gleich.',
    head: ['Format', 'Was Sie bekommen', 'Preis'],
    rows: [
      ['first', 'Probestunde', '{firstLessonMinutes} Minuten online, um sich kennenzulernen und Ihr Niveau einzuschätzen.', 'kostenlos', '', 'contact'],
      ['private', 'Einzelunterricht', '60 Minuten nur für Sie, online oder in Alcossebre.', '{private}', '10 Termine, {pack10}', ''],
      ['pair', 'Unterricht zu zweit', '60 Minuten mit Partnerin, Partner oder Freunden.', '{pair}', 'pro Person', ''],
      ['group', 'Kleine Gruppe', '10 Termine mit je 60 Minuten. 3 bis 6 Personen auf gleichem Niveau.', '{group10}', 'pro Person', ''],
      ['trip', 'Japanisch für die Reise', '6 Termine mit je 60 Minuten in der kleinen Gruppe.', '{trip6}', 'pro Person', 'trip'],
      ['exam', 'JLPT', '12 Termine mit je 60 Minuten, mit Personen auf Ihrem Niveau.', '{exam12}', 'pro Person', 'exam'],
      ['kids', 'Kinder mit japanischen Wurzeln', 'Einmal pro Woche 45 Minuten in der kleinen Gruppe. Für Familien, die Japanisch zu Hause erhalten möchten.', '{kidsMonth}', 'pro Monat', ''],
      ['companies', 'Unternehmen und Schulen', '60 Minuten, bis zu 6 Personen.', 'ab {companyFrom}', 'pro Termin', 'companies']
    ],
    method: {
      h2: 'So läuft der Unterricht',
      p: ['Sie sprechen vom ersten Tag an Japanisch. Wenn nötig, erklärt Mariko auf Deutsch.',
        'Sie korrigiert Ihre Übungen und Texte. Sie arbeitet mit Ihnen an der Aussprache. Für die Tage dazwischen empfiehlt sie Lesestoff und Apps.',
        'Mariko schreibt ihr Material selbst. Im Unterricht nutzt sie auch Spiele.']
    },
    rules: { h2: 'Änderungen und Absagen', p: ['Bis 24 Stunden vorher können Sie kostenlos absagen. Danach zahlen Sie die Hälfte.'] },
    faq: {
      h2: 'Häufige Fragen',
      items: [
        ['Muss ich vorher schon Japanisch lesen können?', 'Nein. Sie fangen bei null an, auch mit der Schrift.'],
        ['Was brauche ich für den Online-Unterricht?', 'Einen Computer oder ein Tablet mit Kamera, eine Internetverbindung und ein Heft.'],
        ['Mit welchem Buch wird gearbeitet?', 'Das hängt von Ihrem Niveau und Ihrem Ziel ab. Das Lehrwerk <cite>Marugoto</cite> kennt Mariko aus erster Hand. Sie hat die japanische Grammatik auf Spanisch mitverfasst, die zur Stufe B1-2 gehört.'],
        ['Gibt es eine Altersgrenze?', 'Nein. Ihre Schülerinnen und Schüler waren zwischen 12 und 93 Jahre alt.']
      ]
    }
  },
  trip: {
    title: 'Japanisch für die Reise: Online-Kurs mit 6 Terminen | Mariko Furuya',
    desc: 'Online-Kurs Japanisch für Ihre Japanreise: 6 Termine in der kleinen Gruppe mit einer Muttersprachlerin. Bestellen, fragen, Schilder lesen.',
    h1: 'Japanisch für Ihre Reise',
    lead: 'Sechs Online-Termine in der kleinen Gruppe. Danach können Sie im Restaurant bestellen, nach dem Gleis fragen und die häufigsten Schilder lesen.',
    price: '{trip6} pro Person, 6 Termine mit je 60 Minuten', alt: 'Auch als Einzelunterricht möglich, zu Ihren Zeiten.',
    phrases: {
      h2: 'Acht Sätze, die Sie brauchen werden', p: 'Lesen Sie die Sätze einmal. Decken Sie dann das Rot mit der Folie ab und sprechen Sie sie aus.',
      rows: [['すみません', 'sumimasen', 'Entschuldigung. So rufen Sie jemanden oder bitten um Platz.'],
        ['これをください', 'kore o kudasai', 'Das hier, bitte.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'Was empfehlen Sie?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'Wo ist die Toilette?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Kann ich mit Karte zahlen?'],
        ['だいじょうぶです', 'daijōbu desu', 'Alles gut, danke. Nicht nötig.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Noch einmal, bitte.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Danke für das Essen. Das sagt man beim Gehen.']]
    },
    plan: {
      h2: 'Die sechs Termine',
      items: ['Grüßen, sich vorstellen, danken', 'Speisekarte lesen und bestellen', 'Züge, Gleise und Wege', 'Geschäfte, Größen und Preise', 'Hotel, Ryokan und heiße Quellen', 'Apotheke, Fundbüro und Hilfe']
    }
  },
  exam: {
    title: 'JLPT-Vorbereitung online, N5 bis N1 | Mariko Furuya',
    desc: 'Online-Vorbereitung auf den JLPT mit Muttersprachlerin: Grammatik, Kanji, Lesen und Hören. 12 Termine in der Gruppe auf Ihrem Niveau oder Einzelunterricht.',
    h1: 'Vorbereitung auf den JLPT',
    lead: 'Der Japanese-Language Proficiency Test ist die bekannteste offizielle Japanischprüfung. Er hat fünf Stufen. Je nach Stadt findet er im Juli, im Dezember oder in beiden Monaten statt.',
    price: '{exam12} pro Person, 12 Termine mit je 60 Minuten', alt: 'Die Vorbereitung ist auch als Einzelunterricht möglich.',
    levels: {
      h2: 'Was jede Stufe verlangt', head: ['Stufe', 'Das verstehen Sie'],
      rows: [['N5', 'Einfache Sätze und sehr kurze Texte.'], ['N4', 'Langsame Gespräche und einfache Texte aus dem Alltag.'], ['N3', 'Alltagssituationen in fast normalem Tempo und Schlagzeilen.'], ['N2', 'Klar geschriebene Artikel, Gespräche und Nachrichten.'], ['N1', 'Komplexe Texte, Vorträge und Nachrichten in normalem Tempo.']],
      after: 'Sie kennen Ihre Stufe nicht?', link: 'Einstufungstest machen'
    },
    work: {
      h2: 'So bereiten Sie sich vor',
      p: ['Die Prüfung hat drei Teile. Das sind Wortschatz mit Grammatik, Lesen und Hören. Bei jedem Termin üben Sie alle drei mit Aufgaben desselben Typs.',
        'Sprechen und Schreiben werden nicht geprüft. Im Unterricht sprechen Sie trotzdem, denn danach brauchen Sie es.'],
      link: 'Offizielle Seite des JLPT'
    }
  },
  companies: {
    title: 'Business-Japanisch für Unternehmen, online | Mariko Furuya',
    desc: 'Japanischunterricht für Unternehmen, Universitäten und Schulen. Gruppen bis 6 Personen, online. Erfahrung am Europäischen Patentamt und an der TU München.',
    h1: 'Japanisch für Unternehmen',
    lead: 'Unterricht für Teams, die mit Japan arbeiten. Gruppen mit bis zu sechs Personen, online und auf Deutsch erklärt.',
    price: 'Ab {companyFrom} pro Termin mit 60 Minuten, bis zu 6 Personen', cta: 'Angebot anfragen',
    phrases: {
      h2: 'Vier Sätze, die ein Treffen verändern', p: 'Decken Sie das Rot ab. Weiß Ihr Team, was sie bedeuten?',
      rows: [['はじめまして', 'hajimemashite', 'Freut mich. Man sagt es, wenn man die Visitenkarte mit beiden Händen überreicht.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Danke für die Zusammenarbeit. So beginnt fast jede geschäftliche E-Mail.'],
        ['検討いたします', 'kentō itashimasu', 'Wir prüfen das. Oft ist es ein höfliches Nein.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'Einen Moment, bitte.']]
    },
    use: {
      h2: 'Wofür Teams den Unterricht nutzen',
      items: [['Besuch empfangen', 'Begrüßung, Vorstellung und Visitenkarten.'], ['Schreiben und telefonieren', 'Feste Formeln für E-Mail und Telefon.'], ['Nach Japan gehen', 'Vorbereitung für die Person, die geht, und für ihre Familie.']]
    },
    proof: { h2: 'Erfahrung', p: ['Mariko hat am Europäischen Patentamt und an der Technischen Universität München unterrichtet. Sie erklärt auf Deutsch, Englisch, Französisch oder Spanisch.'] },
    schools: { h2: 'Schulen, Bibliotheken und Vereine', p: ['Mariko bereitet auch einzelne Workshops über japanische Schrift und Sprache vor. Nennen Sie ihr das Alter der Gruppe und den Termin.'] }
  },
  about: {
    title: 'Mariko Furuya, Japanischlehrerin: Werdegang und Veröffentlichungen',
    desc: 'Mariko Furuya (古屋まり子): Absolventin der Meiji-Universität, 15 Jahre Erfahrung, Mitautorin der Marugoto Gramática B1-2 der Japan Foundation, Madrid.',
    h1: 'Mariko Furuya',
    p: ['Mariko Furuya ist Japanerin und unterrichtet ihre Muttersprache. Sie hat an der Meiji-Universität in Tokio japanische Literatur studiert. Danach absolvierte sie eine Ausbildung von 420 Stunden für Japanisch als Fremdsprache.',
      'Sie hat 15 Jahre Erfahrung in den Niederlanden, Deutschland und Spanien. In München unterrichtete sie neun Jahre an drei Universitäten. An der LMU war es klassisches Japanisch, an der Technischen Universität modernes.',
      'Sie spricht Japanisch, Spanisch, Englisch, Französisch, Deutsch und Niederländisch. Den Weg ihrer Schülerinnen und Schüler kennt sie, denn auch sie hat Sprachen gelernt, die weit von der eigenen entfernt sind.',
      'Mariko schreibt ihr Material selbst. Im Unterricht nutzt sie auch Spiele.'],
    works: {
      h2: 'Veröffentlichungen und Fortbildung von Lehrkräften',
      rows: [['2020', 'Mitherausgeberin des Tagungsbands zum 5. Symposium des Verbands der Japanischlehrkräfte in Spanien (APJE).', 'uab'],
        ['2018', 'Mitautorin der <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid. Auf Spanisch und kostenlos zum Herunterladen.', 'marugoto'],
        ['2017', 'Autorin von vier Berichten über Treffen der APJE, auf Japanisch.', 'apje'],
        ['2014', 'Vortrag beim Seminar für Lehrkräfte der Japan Foundation in Köln über Restaurantkritiken mit der Lernplattform Moodle.', 'koeln']]
    },
    taught: { h2: 'Wo sie unterrichtet hat', items: ['LMU München', 'Technische Universität München', 'Münchner Volkshochschule', 'Europäisches Patentamt', 'International School of Amsterdam', 'British School in Den Haag'] }
  },
  test: {
    title: 'Japanisch-Einstufungstest, kostenlos in 3 Minuten | Mariko Furuya',
    desc: 'Kostenloser Japanisch-Einstufungstest online: bis zu 12 Fragen, von Kana bis N2. Ohne Anmeldung.',
    h1: 'Wie gut ist Ihr Japanisch?',
    lead: 'Bis zu zwölf Fragen, drei Minuten. Ohne Anmeldung. Der Test hört auf, sobald er Ihr Niveau gefunden hat.',
    start: 'Anfangen', q: 'Frage {n}', read: 'Wie liest man das?', gap: 'Was fehlt?', dunno: 'Weiß ich nicht', again: 'Test wiederholen', send: 'Ergebnis an Mariko senden', nojs: 'Dieser Test braucht JavaScript. Sie können ihn auch mit Mariko in der Probestunde machen.',
    results: [['Sie fangen bei null an', 'Beginnen Sie mit den Lauten und den beiden Silbenschriften.', 'lessons'], ['Sie können Kana lesen', 'Als Nächstes kommen Sätze. Die Stufe N5 ist nah.', 'lessons'], ['Sie sind etwa auf N5', 'Eine Gruppe für Anfänger ist für Sie richtig.', 'lessons#group'], ['Sie sind etwa auf N4', 'Sie können sich auf N4 vorbereiten oder mit N3 beginnen.', 'exam'], ['Sie sind etwa auf N3', 'Im Alltag kommen Sie zurecht. Der nächste Schritt ist N2.', 'exam'], ['Sie sind auf N2 oder höher', 'Am meisten helfen Ihnen Gespräche, Lektüre und korrigierte Texte.', 'lessons#private']],
    see: 'Kurs ansehen', note: 'Das ist eine erste Einschätzung. Das Sprechen misst der Test nicht. Mariko prüft es in der Probestunde.'
  },
  contact: {
    title: 'Kostenlose Probestunde Japanisch buchen | Mariko Furuya',
    desc: 'Buchen Sie Ihre Probestunde Japanisch mit Mariko Furuya: {firstLessonMinutes} Minuten online, kostenlos. Nennen Sie Ziel, Niveau und Zeiten.',
    h1: 'Kostenlose Probestunde',
    lead: 'Sie dauert {firstLessonMinutes} Minuten und findet online statt. Schreiben Sie Mariko, was Sie suchen. Die Sprache wählen Sie.',
    goal: 'Ich möchte Japanisch lernen', goals: ['für eine Reise', 'von Anfang an', 'für den JLPT', 'für Gespräche', 'für meine Kinder', 'für Beruf oder Unternehmen', 'aus einem anderen Grund'],
    level: 'Mein Niveau', levels: ['keines', 'ich lese Kana', 'N5', 'N4', 'N3', 'N2 oder höher', 'weiß ich nicht'],
    when: 'Ich habe Zeit', whens: ['vormittags', 'nachmittags', 'abends', 'am Wochenende'],
    name: 'Name', email: 'E-Mail', message: 'Nachricht', optional: 'freiwillig',
    consent: 'Mariko verwendet diese Angaben nur, um Ihnen zu antworten.', privacy: 'Datenschutz',
    submit: 'An Mariko senden', prepare: 'Nachricht vorbereiten', required: 'Bitte füllen Sie dieses Feld aus.', badEmail: 'Bitte geben Sie eine vollständige Adresse ein, etwa ana@mail.de.',
    ready: 'Ihre Nachricht ist fertig', readyP: 'Kopieren Sie den Text und schicken Sie ihn Mariko über ihr Profil bei Superprof. Dort antwortet sie im Schnitt in einer Stunde.', copy: 'Nachricht kopieren', copied: 'Kopiert', open: 'Superprof öffnen',
    sent: 'Nachricht gesendet', sentP: 'Mariko antwortet Ihnen per E-Mail.', failed: 'Die Nachricht wurde nicht gesendet. Kopieren Sie den Text und schicken Sie ihn per E-Mail.',
    whatsapp: 'Per WhatsApp schreiben', mail: 'E-Mail schreiben', subject: 'Probestunde Japanisch', subjectCompany: 'Japanisch für ein Unternehmen'
  },
  privacy: {
    title: 'Datenschutz | Mariko Furuya', desc: 'Welche Daten diese Website verwendet.',
    h1: 'Datenschutz',
    items: [['Verantwortlich', 'Mariko Furuya, Japanischlehrerin, Alcossebre (Castellón, Spanien).'],
      ['Welche Daten', 'Nur das, was Sie in das Formular schreiben. Das sind Name, E-Mail, Ziel, Niveau, Zeiten und Nachricht. Mariko nutzt sie, um Ihnen zu antworten und den Unterricht zu planen. Sie gibt sie an niemanden weiter.'],
      ['Wie lange', 'Solange das Gespräch oder der Kurs dauert. Danach werden die Daten gelöscht, außer das Gesetz verlangt eine Aufbewahrung.'],
      ['Cookies', 'Diese Website verwendet keine Cookies und misst Ihre Besuche nicht. Schriften und Bilder kommen von der Website selbst.'],
      ['Hosting', 'Die Website liegt bei GitHub Pages. GitHub kann aus Sicherheitsgründen die IP-Adresse der Besucher speichern.'],
      ['Ihre Rechte', 'Sie können bei Mariko Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen. Sie können sich auch bei der spanischen Datenschutzbehörde (AEPD) beschweren.']]
  },
  notFound: { title: 'Seite nicht gefunden', h1: 'Diese Seite gibt es nicht', kana: 'ありません', romaji: 'arimasen', meaning: 'gibt es nicht', link: 'Startseite öffnen' }
};
