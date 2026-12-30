export default {
  code: 'de', name: 'Deutsch', og: 'de_DE',
  slugs: { home: '', lessons: 'unterricht', trip: 'japanisch-fuer-die-reise', exam: 'jlpt', companies: 'unternehmen', mini: 'minilektion', test: 'einstufungstest', about: 'ueber-mariko', contact: 'kontakt', privacy: 'datenschutz', kana: 'hiragana-katakana-tabelle' },
  ui: {
    skip: 'Direkt zum Inhalt', menu: 'Menü', language: 'Sprache', newTab: 'öffnet in einem neuen Tab', more: 'Weitere Seiten', source: 'Quelle',
    place: 'Online weltweit, vor Ort in Spanien',
    size: 'Schriftgröße', smaller: 'Kleinere Schrift', larger: 'Größere Schrift', dark: 'Dunkler Modus', light: 'Heller Modus',
    nav: { lessons: 'Unterricht und Preise', mini: 'Minilektion', about: 'Über mich', companies: 'Unternehmen' },
    cta: 'Kostenlose Probestunde', ctaLong: 'Kostenlose Probestunde mit mir, {firstLessonMinutes} Minuten', tryMini: 'Minilektion allein, 5 Minuten', prices: 'Kinder, Gruppen und Unternehmen',
    sheetGrip: 'Rote Folie verschieben', sheetName: 'Rote Folie', sheetOn: 'Die Lösungen sind verdeckt', sheetOff: 'Die Lösungen sind sichtbar', sheetCover: 'Rot abdecken', sheetUncover: 'Folie wegnehmen',
    listen: 'Anhören', voice: 'Die Stimme ist die automatische Stimme Ihres Geräts.', noVoice: 'Ihr Gerät hat keine japanische Stimme. In der Probestunde hören Sie es von mir.'
  },
  foot: { lessons: 'Unterricht und Preise', trip: 'Japanisch für die Reise', exam: 'JLPT-Prüfung', companies: 'Unternehmen und Schulen', kana: 'Hiragana- und Katakana-Tabelle', mini: 'Minilektion', test: 'Einstufungstest', about: 'Über mich', contact: 'Kontakt', privacy: 'Datenschutz' },
  home: {
    title: 'Japanischunterricht online mit Muttersprachlerin | Mariko Furuya',
    desc: 'Japanischunterricht online. Ich habe neun Jahre an Münchner Universitäten unterrichtet und eine Grammatik der Japan Foundation mitverfasst. Kostenlose Probestunde.',
    h1: 'Japanisch\u00ADunterricht mit Mariko Furuya',
    lead: 'Ich bin Japanerin und unterrichte seit 15 Jahren meine Sprache. Vom ersten Tag an üben wir etwas, das Sie sagen möchten.',
    after: 'Ein einzelner Termin kostet {one}. Vier Termine im Monat kosten {oneMonth}.', afterLink: 'Preise für zwei und für Gruppen',
    proof: ['{rating} von 5 bei {count} Bewertungen', 'Mitautorin der <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid'],
    study: {
      q: 'Dieses Wort kennen Sie schon. Was steht hier?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'Kaki',
      note: 'In vielen japanischen Lernbüchern sind die Lösungen rot gedruckt. Unter einer roten Folie verschwindet das Rot. So fragen sich Lernende selbst ab.',
      done: 'Kaki. Sie haben gerade Ihr erstes Wort auf Japanisch gelesen.', doneCta: 'Weiter mit der Minilektion'
    },
    goals: {
      h2: 'Wofür möchten Sie Japanisch lernen?',
      items: [
        ['tea', 590, 435, 'Um zu sprechen und zu lesen', 'Sie fangen bei null an oder frischen auf, was Sie früher konnten. Sie erzählen mir auf Japanisch von Ihrer Woche. Daraus ergibt sich die Grammatik. Später lesen wir Erzählungen.', 'So läuft der Unterricht', 'lessons'],
        ['torii', 610, 450, 'Um nach Japan zu reisen', 'Ich bin mindestens einmal im Jahr in Japan. Bringen Sie Ihre Reiseroute mit. Wir proben, wie man eine Fahrkarte kauft, einen Tisch reserviert und die Antwort versteht.', 'Japan in sechs Terminen', 'trip'],
        ['brush', 570, 452, 'Um den JLPT zu bestehen', 'Wir arbeiten mit Aufgaben wie in der Prüfung. Sie lernen zu erkennen, welcher Hinweis eine Antwort ausschließt.', 'Auf die Prüfung vorbereiten', 'exam']
      ],
      also: 'Ich unterrichte auch [Paare und Freunde](lessons), [kleine Gruppen](lessons#group), [Kinder mit japanischen Wurzeln](lessons#kids) und [Unternehmen](companies).'
    },
    me: {
      h2: 'Hallo, ich bin Mariko',
      p: ['Ich habe an der Meiji-Universität in Tokio japanische Literatur studiert. Ich lebe in Spanien und bin mindestens einmal im Jahr in Japan.',
        'In München habe ich neun Jahre an drei Universitäten unterrichtet. Meine Studierenden schrieben auf Japanisch über Restaurants, die sie kannten. Wie man „es war lecker“ sagt, merkt man sich besser, wenn man das Gericht noch vor Augen hat.',
        'Im Unterricht sprechen wir vom ersten Tag an Japanisch. Was unklar bleibt, erkläre ich auf Deutsch.'],
      list: [['Ich habe die <cite>Marugoto Gramática B1-2</cite> mitverfasst, die Grammatik der Japan Foundation auf Spanisch', 'marugoto'],
        ['Ich habe am Europäischen Patentamt, an der Technischen Universität München und an der International School of Amsterdam unterrichtet', null],
        ['Ich habe drei Tagungsbände der Japanischlehrkräfte in Spanien mitherausgegeben', 'apje5']],
      link: 'Mein Werdegang'
    },
    reviews: {
      h2: 'Was Lernende sagen',
      quote: '„Mit ihrem Unterricht lassen die Fortschritte nicht auf sich warten.“', by: 'Bewertung auf Tusclasesparticulares, Oktober 2024. Aus dem Französischen übersetzt.',
      p: 'Gelobt werden auch die Geduld, der praktische Unterricht und das Sprechen von Anfang an.',
      line: '{rating} von 5 bei {count} Bewertungen'
    }
  },
  prices: {
    h2: 'Preise',
    head: ['Unterricht', '1 Person', '2 Personen'], each: '{x} pro Termin', pp: '{x} pro Person',
    rows: [['Jede Woche, zu Ihrer festen Zeit', '4 Termine mit je 60 Minuten im Monat', '{oneMonth}', '{twoMonth}'],
      ['Ein einzelner Termin', '60 Minuten', '{one}', '{two}'],
      ['Japan in sechs Terminen', '6 Termine mit je 60 Minuten vor der Reise', '{oneTrip}', '{twoTrip}']],
    more: [['group', 'Gruppe mit 3 bis 6 Personen.', '4 Termine mit je 60 Minuten im Monat. Preis pro Person.', '{groupMonth}', 'Auf die Warteliste', 'contact?wait=group'],
      ['club', 'Lesekreis auf Japanisch, ab N2.', 'Einmal im Monat, 90 Minuten, 4 bis 8 Personen. Preis pro Person.', '{readingClub}', 'Auf die Warteliste', 'contact?wait=club'],
      ['kids', 'Kinder und Jugendliche.', '4 Termine mit je 45 Minuten im Monat.', '{kidsMonth}', '', ''],
      ['company', 'Unternehmen und Schulen.', '60 Minuten online, bis zu 6 Personen.', 'ab {companyFrom}', 'Angebot anfragen', 'companies'],
      ['workshop', 'Workshop in Valencia.', 'Ein halber Tag für Unternehmen, Schulen und Vereine.', 'ab {workshopFrom}', 'Angebot anfragen', 'contact?goal=6']],
    next: 'Nächste Gruppe: {level}, {date}, {time} (Zeit in Spanien). Plätze: {places}.',
    note: 'Einen Termin können Sie bis 24 Stunden vorher kostenlos absagen. Den Plan können Sie zu jedem Monatsende beenden.'
  },
  faqs: {
    h2: 'Häufige Fragen',
    items: [
      ['Kann ich anfangen, ohne Japanisch zu lesen?', 'Ja. Wir beginnen mit einer einfachen Vorstellung. Die ersten Zeichen kommen mit den Wörtern, die Sie schon benutzen.'],
      ['In welcher Sprache erklären Sie?', 'Wir üben auf Japanisch. Erklären kann ich auf Deutsch, Englisch, Französisch, Spanisch oder Niederländisch.'],
      ['Kann ich aus einem anderen Land teilnehmen?', 'Ja, aus jedem Land. Das Formular zeigt mir Ihre Zeiten in spanischer Zeit. Der Preis ist überall gleich.'],
      ['Und wenn der Monat fünf Wochen hat?', 'Der Plan enthält vier Termine. In der fünften Woche machen Sie Pause oder nehmen einen Termin für {perLesson} dazu.'],
      ['Was brauche ich für den Online-Unterricht?', 'Einen Computer oder ein Tablet mit Kamera, eine Internetverbindung und ein Heft.'],
      ['Gibt es eine Altersgrenze?', 'Nein. Meine Schülerinnen und Schüler waren zwischen 12 und 93 Jahre alt.'],
      ['Und wenn ich einen Termin absagen muss?', 'Bis 24 Stunden vorher ist das kostenlos. Danach zahlen Sie die Hälfte.'],
      ['Mit welchem Buch arbeiten wir?', 'Das hängt von Ihrem Niveau und Ihrem Ziel ab. Das Lehrwerk <cite>Marugoto</cite> kenne ich aus erster Hand, denn ich habe seine Grammatik auf Spanisch für die Stufe B1-2 mitverfasst.'],
      ['Wir sind zu zweit und nicht gleich weit. Können wir zusammen lernen?', 'Ja, wenn der Unterschied klein ist. Das sehen wir in der Probestunde.']
    ]
  },
  steps: [['一', 'ichi', 'Sie schreiben mir', 'Nennen Sie mir Ihr Ziel und Ihre freien Zeiten.'],
    ['二', 'ni', 'Wir machen die Probestunde', 'Sie ist online, dauert {firstLessonMinutes} Minuten und ist kostenlos.'],
    ['三', 'san', 'Sie bekommen einen Plan', 'Ich schlage vor, woran wir arbeiten und wann. Sie entscheiden.']],
  talk: { h2: 'Was möchten Sie auf Japanisch sagen?', p: 'Schreiben Sie mir Ihr Ziel. Ich antworte selbst, in der Sprache, die Ihnen am liebsten ist.' },
  lessons: {
    title: 'Japanischunterricht online: Preise und Formate | Mariko Furuya',
    desc: 'Preise für meinen Japanischunterricht, ab {perLesson} pro Termin. Für eine oder zwei Personen, für Reise, JLPT, Kinder und Unternehmen. Kostenlose Probestunde.',
    h1: 'Unterricht und Preise',
    lead: 'Der Unterricht findet online statt, egal in welchem Land Sie leben. Auf Anfrage komme ich in Spanien auch vor Ort.',
    paths: {
      h2: 'Was Sie erreichen können',
      items: [
        ['Sich unterhalten', 'Vom Wochenende erzählen, dasselbe zurückfragen und die Antwort verstehen.', '', ''],
        ['Lesen', 'Vom kurzen Dialog zur japanischen Erzählung. Ich habe Literatur studiert und an der LMU klassisches Japanisch unterrichtet. Das hilft auch im Japanologiestudium.', '', ''],
        ['Reisen', 'Bestellen, nach dem Zug fragen und die häufigsten Schilder lesen.', 'Japanisch für Ihre Reise', 'trip'],
        ['Den JLPT bestehen', 'Mit einem Zeitplan in die Prüfung gehen, ohne Überraschungen.', 'Auf die Prüfung vorbereiten', 'exam'],
        ['Japanisch in der Familie erhalten', 'Ihre Kinder sprechen, lesen und schreiben die Sprache von zu Hause.', '', '']
      ]
    },
    method: {
      h2: 'So läuft der Unterricht',
      p: ['Wir sprechen vom ersten Tag an Japanisch. Was unklar bleibt, erkläre ich auf Deutsch.',
        'Ich korrigiere Ihre Übungen und Texte. Wir üben die Aussprache. Für die Tage dazwischen empfehle ich Lesestoff und Apps.',
        'Mein Material schreibe ich selbst. Wir lernen auch mit Spielen.']
    },
    rules: { h2: 'Änderungen und Absagen', p: ['Bis 24 Stunden vorher können Sie kostenlos absagen. Danach zahlen Sie die Hälfte des Termins.', 'Den Wochenplan zahlen Sie zu Beginn des Monats. Er enthält vier Termine. In einer fünften Woche machen Sie Pause oder nehmen einen Termin für {perLesson} dazu. Sie können den Plan zu jedem Monatsende beenden.', 'In den ersten 14 Tagen können Sie den Plan beenden und zahlen nur die Termine, die stattgefunden haben.'] }
  },
  trip: {
    title: 'Japanisch für die Reise: Online-Kurs mit 6 Terminen | Mariko Furuya',
    desc: 'Online-Kurs Japanisch für Ihre Japanreise: 6 Termine für eine oder zwei Personen mit einer Muttersprachlerin. Bestellen, fragen, Schilder lesen.',
    h1: 'Japanisch für Ihre Reise',
    lead: 'Sechs Termine vor der Abreise. Ich bin jedes Jahr in Japan und übe mit Ihnen, was man dort heute sagt. Danach können Sie im Restaurant bestellen, nach dem Zug fragen und die häufigsten Schilder lesen.',
    price: 'Sechs Termine mit je 60 Minuten: {oneTrip} für eine Person, {twoTrip} für zwei.', alt: 'Sie beginnen, wann Sie möchten. Wenn Sie zu zweit reisen, üben Sie zusammen.', print: 'Sätze drucken',
    phrases: {
      h2: 'Zwölf Sätze, die Sie brauchen werden', p: 'Lesen Sie die Sätze einmal. Decken Sie dann das Rot mit der Folie ab und sprechen Sie sie aus.',
      rows: [['すみません', 'sumimasen', 'Entschuldigung. So rufen Sie jemanden oder bitten um Platz.'],
        ['ふたりです', 'futari desu', 'Wir sind zu zweit. Das sagt man beim Betreten eines Restaurants.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'Was empfehlen Sie?'],
        ['これをください', 'kore o kudasai', 'Das hier, bitte.'],
        ['だいじょうぶです', 'daijōbu desu', 'Alles gut, danke. Nicht nötig.'],
        ['おかいけいおねがいします', 'okaikei onegai shimasu', 'Die Rechnung, bitte.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Danke für das Essen. Das sagt man beim Gehen.'],
        ['いくらですか', 'ikura desu ka', 'Was kostet das?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Kann ich mit Karte zahlen?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'Wo ist die Toilette?'],
        ['きょうとにいきますか', 'Kyōto ni ikimasu ka', 'Fährt er nach Kyoto? Fragen Sie das am Bahnsteig.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Noch einmal, bitte.']]
    },
    plan: {
      h2: 'Die sechs Termine',
      items: ['Grüßen, sich vorstellen, danken', 'Speisekarte lesen und bestellen', 'Züge, Gleise und Wege', 'Geschäfte, Größen und Preise', 'Hotel, Ryokan und heiße Quellen', 'Apotheke, Fundbüro und Hilfe']
    }
  },
  exam: {
    title: 'JLPT-Vorbereitung online, N5 bis N1 | Mariko Furuya',
    desc: 'Online-Vorbereitung auf den JLPT mit Muttersprachlerin: Grammatik, Kanji, Lesen und Hören. Wöchentlicher Unterricht für eine oder zwei Personen.',
    h1: 'Vorbereitung auf den JLPT',
    lead: 'Der Japanese-Language Proficiency Test ist die bekannteste offizielle Japanischprüfung. Je nach Stadt findet er im Juli, im Dezember oder in beiden Monaten statt.',
    price: '{oneMonth} im Monat für vier Termine mit je 60 Minuten. Zu zweit {twoMonth}.', alt: 'Nennen Sie mir Ihr Niveau und den Prüfungstermin. Ich schlage einen Zeitplan bis zu diesem Tag vor.',
    levels: {
      h2: 'Was jede Stufe verlangt', head: ['Stufe', 'Das verstehen Sie'],
      rows: [['N5', 'Einfache Sätze und sehr kurze Texte.'], ['N4', 'Langsame Gespräche und einfache Texte aus dem Alltag.'], ['N3', 'Alltagssituationen in fast normalem Tempo und Schlagzeilen.'], ['N2', 'Verständlich geschriebene Artikel, Gespräche und Nachrichten.'], ['N1', 'Komplexe Texte, Vorträge und Nachrichten in normalem Tempo.']],
      after: 'Sie kennen Ihre Stufe nicht?', link: 'Einstufungstest machen'
    },
    work: {
      h2: 'So bereiten Sie sich vor',
      p: ['Die Prüfung hat drei Teile: Wortschatz mit Grammatik, Lesen, Hören. Bei jedem Termin üben Sie alle drei mit Aufgaben desselben Typs.',
        'Sprechen und Schreiben werden nicht geprüft. Im Unterricht sprechen wir trotzdem, denn danach brauchen Sie es.'],
      link: 'Offizielle Seite des JLPT'
    }
  },
  mini: {
    title: 'Kostenlose Minilektion Japanisch in 5 Minuten | Mariko Furuya',
    desc: 'Japanisch in fünf Minuten: ein Wort lesen, sagen, wie die Ramen waren, und den richtigen Zug nehmen. Kostenlos und ohne Anmeldung.',
    h1: 'Eine Minilektion Japanisch',
    lead: 'Lesen Sie ein Wort, sagen Sie, wie die Ramen waren, und nehmen Sie den richtigen Zug. Das dauert fünf Minuten, ohne Anmeldung.',
    read: { h2: 'Lesen', p: 'Dieses Gericht kennen Sie. Sehen Sie sich die Zeichen an, überlegen Sie und verschieben Sie die Folie.', long: 'lang', note: 'Diese Zeichen heißen Katakana. Man schreibt damit Wörter aus anderen Sprachen.', done: 'Rāmen. Der Strich verlängert den Vokal davor.' },
    taste: { h2: 'Sagen, wie es war', p: 'Gestern haben Sie in Tokio Ramen gegessen. Heute fragt jemand, wie es war. Wählen Sie einen Satz und sehen Sie, wie sich die Endung ändert.' },
    say: [['Es war lecker', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> heißt „lecker“. Wenn es gestern war, wird das letzte <b lang="ja">い</b> zu <b lang="ja">かった</b>.'],
      ['Es war scharf', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> heißt „scharf“. Die Endung ändert sich genauso.'],
      ['Es war nicht scharf', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Für „nicht“ wird das letzte <b lang="ja">い</b> zu <b lang="ja">くなかった</b>.'],
      ['Es war nicht lecker', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Die Endung ist dieselbe wie bei „es war nicht scharf“. Jetzt können Sie sagen, wie Ihnen ein Gericht geschmeckt hat.']],
    train: { h2: 'Den Zug nehmen', p: 'Sie stehen am Bahnsteig und fragen, ob dieser Zug nach Kyoto fährt.', you: 'Sie', staff: 'Bahnpersonal', q: 'Was tun Sie?', opts: ['In diesen Zug steigen', 'Auf den nächsten warten'], right: 'Richtig. <b lang="ja">いいえ</b> heißt „nein“. <b lang="ja">次の電車</b> heißt „der nächste Zug“.', wrong: 'Dieser Zug fährt nicht nach Kyoto. Die Antwort beginnt mit <b lang="ja">いいえ</b>, das heißt „nein“. Versuchen Sie es noch einmal.' },
    test: { h2: 'Prüfen', p: 'Es sind vier Fragen. Wenn eine nicht gelingt, führe ich Sie zu dem Schritt, der sie erklärt.' },
    start: 'Anfangen',
    check: [['Wie liest man das?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['„Es war lecker“', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['„Es war nicht scharf“', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Was heißt das?', '次の電車', ['der nächste Zug', 'dieser Zug', 'der letzte Zug', 'der Zug nach Kyoto'], 3]],
    ok: 'Richtig!', no: 'Fast. Die Antwort ist:', back: 'Zurück zu Schritt {n}', done: 'Sie haben auf Japanisch gelesen, Ihre Meinung gesagt und den Zug genommen.', doneP: 'In der Probestunde sprechen wir es laut aus. Sie ist kostenlos und dauert {firstLessonMinutes} Minuten.', again: 'Fragen wiederholen', next: 'Weiter'
  },
  words: {
    h2: 'Wörter, die schon gereist sind', p: 'Deutsch und Japanisch haben voneinander Wörter geliehen. Decken Sie das Rot ab und prüfen Sie, wie viele Sie erkennen.',
    a: 'Vom Japanischen ins Deutsche', b: 'Vom Deutschen ins Japanische',
    rowsA: [['人力車', 'jinrikisha', 'Rikscha'], ['醤油', 'shōyu', 'Soja, über das Niederländische'], ['絵文字', 'emoji', 'Emoji, wörtlich „Bildzeichen“']],
    rowsB: [['アルバイト', 'arubaito', 'Arbeit, heute „Nebenjob“'], ['カルテ', 'karute', 'Karte, die Patientenakte'], ['ゲレンデ', 'gerende', 'Gelände, die Skipiste']]
  },
  companies: {
    title: 'Business-Japanisch für Unternehmen, online | Mariko Furuya',
    desc: 'Japanischunterricht für Unternehmen, Universitäten und Schulen. Gruppen bis 6 Personen, online. Erfahrung am Europäischen Patentamt und an der TU München.',
    h1: 'Japanisch für Unternehmen',
    lead: 'Ich unterrichte Teams, die mit Japan arbeiten. Der Unterricht ist online, für bis zu sechs Personen, mit Erklärungen auf Deutsch. In Valencia gebe ich auch halbtägige Workshops.',
    price: 'Ab {companyFrom} pro Online-Termin mit 60 Minuten, bis zu 6 Personen', alt: 'Halbtägiger Workshop in Valencia, ab {workshopFrom}.', cta: 'Angebot anfragen',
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
    proof: { h2: 'Erfahrung', p: ['Ich habe am Europäischen Patentamt und an der Technischen Universität München unterrichtet. Ich erkläre auf Deutsch, Englisch, Französisch oder Spanisch, wie es dem Team am liebsten ist.'] },
    schools: { h2: 'Schulen, Bibliotheken und Vereine', p: ['Ich bereite auch einzelne Workshops über japanische Schrift und Sprache vor, online oder in Valencia. Nennen Sie mir das Alter der Gruppe und den Termin.'] },
    end: 'Wie viele sind Sie, und was müssen Sie auf Japanisch können?', endP: 'Mit diesen zwei Angaben und einem Termin erstelle ich ein Angebot.'
  },
  about: {
    title: 'Mariko Furuya, Japanischlehrerin: Werdegang und Veröffentlichungen',
    desc: 'Mariko Furuya (古屋まり子): Absolventin der Meiji-Universität, 15 Jahre Erfahrung, Mitautorin der Marugoto Gramática B1-2 der Japan Foundation, Madrid.',
    h1: 'Hallo, ich bin Mariko Furuya',
    p: ['Ich bin Japanerin und unterrichte meine Muttersprache. An der Meiji-Universität in Tokio habe ich japanische Literatur studiert. Danach habe ich eine Ausbildung von 420 Stunden für Japanisch als Fremdsprache abgeschlossen.',
      'Ich habe 15 Jahre Erfahrung in den Niederlanden, Deutschland und Spanien. Mindestens einmal im Jahr bin ich in Japan. In München habe ich neun Jahre an drei Universitäten unterrichtet: klassisches Japanisch an der LMU, modernes Japanisch an der Technischen Universität.',
      'Ich spreche Japanisch, Spanisch, Englisch, Französisch, Deutsch und Niederländisch. Den Weg meiner Schülerinnen und Schüler kenne ich, denn auch ich habe Sprachen gelernt, die weit von meiner eigenen entfernt sind.',
      'Mein Material schreibe ich selbst. Mich beschäftigt, wie man mit Spielen lernt.'],
    works: {
      h2: 'Veröffentlichungen und Fortbildung von Lehrkräften',
      rows: [['2020', 'Mitherausgeberin des Tagungsbands zum 5. Symposium des Verbands der Japanischlehrkräfte in Spanien (APJE).', 'apje5'],
        ['2018', 'Mitautorin der <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid. Auf Spanisch und kostenlos zum Herunterladen.', 'marugoto'],
        ['2018', 'Mitherausgeberin des Tagungsbands zum 4. Symposium der APJE.', 'apje4'],
        ['2017', 'Autorin von vier Berichten über Treffen der APJE, auf Japanisch.', 'apje'],
        ['2016', 'Mitherausgeberin des Tagungsbands zum 3. Symposium der APJE.', 'apje3'],
        ['2014', 'Vortrag beim Seminar für Lehrkräfte der Japan Foundation in Köln: Restaurantkritiken mit der Lernplattform Moodle.', 'koeln']]
    },
    taught: { h2: 'Wo ich unterrichtet habe', items: ['LMU München', 'Technische Universität München', 'Münchner Volkshochschule', 'Europäisches Patentamt', 'International School of Amsterdam', 'British School in Den Haag'] }
  },
  test: {
    title: 'Japanisch-Einstufungstest, kostenlos in 3 Minuten | Mariko Furuya',
    desc: 'Kostenloser Japanisch-Einstufungstest online: bis zu 12 Fragen, von Kana bis N2. Ohne Anmeldung.',
    h1: 'Wie gut ist Ihr Japanisch?',
    lead: 'Bis zu zwölf Fragen, drei Minuten. Ohne Anmeldung. Der Test hört auf, sobald er Ihr Niveau gefunden hat.',
    start: 'Anfangen', q: 'Frage {n}', read: 'Wie liest man das?', gap: 'Was fehlt?', dunno: 'Weiß ich nicht', again: 'Test wiederholen', send: 'Ergebnis an mich senden', nojs: 'Dieser Teil braucht JavaScript. Sie können ihn auch mit mir in der Probestunde machen.',
    results: [['Sie fangen bei null an', 'Ein guter Moment für die Laute und die beiden Silbenschriften.', 'lessons'], ['Sie können Kana lesen', 'Als Nächstes kommen Sätze. Die Stufe N5 ist nah.', 'lessons'], ['Sie sind etwa auf N5', 'Mit einem Termin pro Woche können Sie sich auf N5 oder N4 vorbereiten.', 'exam'], ['Sie sind etwa auf N4', 'Sie können sich auf N4 vorbereiten oder mit N3 beginnen.', 'exam'], ['Sie sind etwa auf N3', 'Im Alltag kommen Sie zurecht. Der nächste Schritt ist N2.', 'exam'], ['Sie sind vielleicht auf N2 oder höher', 'Weiter misst der Test nicht. Am meisten helfen Ihnen Gespräche, Lektüre und korrigierte Texte.', 'lessons']],
    see: 'Unterricht ansehen', note: 'Das ist eine erste Einschätzung. Das Sprechen misst der Test nicht. Das sehen wir in der Probestunde.'
  },
  contact: {
    title: 'Kostenlose Probestunde Japanisch buchen | Mariko Furuya',
    desc: 'Buchen Sie Ihre Probestunde Japanisch mit Mariko Furuya: {firstLessonMinutes} Minuten online, kostenlos. Nennen Sie mir Ziel, Niveau und Zeiten.',
    goal: 'Ich möchte Japanisch lernen', goals: ['von Anfang an', 'für eine Reise', 'für den JLPT', 'für Gespräche oder zum Auffrischen', 'um Literatur zu lesen', 'für meine Kinder', 'für mein Unternehmen oder meine Schule', 'aus einem anderen Grund'],
    level: 'Niveau', levels: ['keines', 'ich lese Kana', 'N5', 'N4', 'N3', 'N2 oder höher', 'weiß ich nicht'],
    people: 'Wer lernt', peoples: ['eine Person', 'zwei Personen', 'eine Gruppe'], choose: 'Bitte wählen',
    place: 'Stadt und Land', tz: 'Zeitzone', explain: 'Sprache der Erklärungen',
    when: 'Ich habe Zeit', whens: ['vormittags', 'nachmittags', 'abends', 'am Wochenende'],
    name: 'Name', email: 'E-Mail', message: 'Nachricht', optional: 'freiwillig', hint: 'Zum Beispiel: Ich reise im April mit meiner Schwester.',
    any: 'Schreiben Sie in jeder Sprache, die Sie möchten. Die Nachricht enthält auch eine Zusammenfassung auf Japanisch für mich.',
    consent: 'Ich verwende diese Angaben nur, um Ihnen zu antworten.', privacy: 'Datenschutz',
    submit: 'Senden', byWa: 'Per WhatsApp senden', byMail: 'Per E-Mail senden', required: 'Bitte füllen Sie dieses Feld aus.', badEmail: 'Bitte geben Sie eine vollständige Adresse ein, etwa ana@mail.de.',
    ready: 'Ihre Nachricht ist fertig', readyP: 'Falls sich nichts geöffnet hat, wählen Sie hier, wie Sie sie senden.', mail: 'E-Mail', copy: 'Nachricht kopieren', copied: 'Kopiert', edit: 'Etwas ändern',
    sent: 'Nachricht gesendet', sentP: 'Ich antworte Ihnen per E-Mail.', failed: 'Die Nachricht wurde nicht gesendet. Wählen Sie hier einen anderen Weg.',
    direct: 'Möchten Sie lieber ohne Formular schreiben?', hello: 'Hallo Mariko, ich möchte Japanisch lernen.',
    waits: { group: 'Ich möchte auf die Warteliste für eine Gruppe.', club: 'Ich möchte auf die Warteliste für den Lesekreis.' },
    subject: 'Probestunde Japanisch', subjectCompany: 'Japanisch für ein Unternehmen'
  },
  privacy: {
    title: 'Datenschutz | Mariko Furuya', desc: 'Welche Daten diese Website verwendet und wofür.',
    h1: 'Datenschutz', service: 'Das Formular läuft über einen Dienst von Google, der es für mich ins Japanische übersetzt.',
    items: [['Verantwortlich', 'Mariko Furuya, Japanischlehrerin, Spanien.'],
      ['Welche Daten', 'Nur das, was Sie in das Formular schreiben. Ich nutze es, um Ihnen zu antworten und den Unterricht zu planen. Wenn Sie WhatsApp oder Gmail wählen, läuft die Nachricht über diesen Dienst. Um sie auf Japanisch zu lesen, nutze ich manchmal Google Übersetzer. An andere gebe ich Ihre Daten nicht weiter.'],
      ['Wie lange', 'Solange das Gespräch oder der Kurs dauert. Danach lösche ich die Daten, außer das Gesetz verlangt eine Aufbewahrung.'],
      ['Cookies', 'Diese Website verwendet keine Cookies und misst Ihre Besuche nicht. Wenn Sie die Schriftgröße oder den dunklen Modus ändern, merkt sich das Ihr Browser. Schriften und Bilder kommen von der Website selbst.'],
      ['Hosting', 'Die Website liegt bei GitHub Pages. GitHub kann aus Sicherheitsgründen die IP-Adresse der Besucher speichern.'],
      ['Ihre Rechte', 'Sie können bei mir Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen. Sie können sich auch bei der spanischen Datenschutzbehörde (AEPD) beschweren.']]
  },
  kana: {
    title: 'Hiragana- und Katakana-Tabelle zum Ausdrucken | Mariko Furuya',
    desc: 'Hiragana- und Katakana-Tabelle mit Aussprache, kostenlos zum Ausdrucken. Mit roter Folie zum Abdecken und Stimme zum Anhören.',
    h1: 'Hiragana- und Katakana-Tabelle',
    lead: 'Das sind die 46 Grundzeichen jeder Silbenschrift, mit der Lesung in Rot. Sie können die Tabelle kostenlos ausdrucken.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Decken Sie das Rot mit der Folie ab und sprechen Sie jede Lesung aus. Wenn Ihr Gerät eine japanische Stimme hat, tippen Sie auf ein Zeichen, um es zu hören.',
    print: 'Tabelle drucken', link: 'Ihr erstes Wort lesen',
    h2: 'So lernen Sie die Zeichen',
    p: ['Beginnen Sie mit einer Reihe pro Tag: a, i, u, e, o. Schreiben Sie jedes Zeichen fünfmal und sprechen Sie den Laut dazu.',
      'Hiragana steht für japanische Wörter und Grammatik, Katakana für Wörter aus anderen Sprachen wie <span lang="ja">ラーメン</span>.',
      'Zwei kleine Striche ändern den Laut: Aus <span lang="ja">か</span> (ka) wird <span lang="ja">が</span> (ga). Ein kleiner Kreis macht aus <span lang="ja">は</span> (ha) ein <span lang="ja">ぱ</span> (pa).']
  },
  notFound: { title: 'Seite nicht gefunden', h1: 'Diese Seite gibt es nicht', kana: 'ありません', romaji: 'arimasen', meaning: 'gibt es nicht', link: 'Startseite öffnen' }
};
