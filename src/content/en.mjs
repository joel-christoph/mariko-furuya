export default {
  code: 'en', name: 'English', og: 'en_GB',
  slugs: { home: '', lessons: 'lessons', trip: 'japanese-for-travel', exam: 'jlpt', companies: 'companies', mini: 'mini-lesson', test: 'level-test', about: 'about', contact: 'contact', privacy: 'privacy' },
  ui: {
    skip: 'Skip to content', menu: 'Menu', language: 'Language', newTab: 'opens in a new tab', more: 'More pages', source: 'Source',
    place: 'Online across Europe and in person in Alcossebre, Spain',
    size: 'Text size', smaller: 'Smaller text', larger: 'Larger text', dark: 'Dark mode', light: 'Light mode',
    nav: { lessons: 'Lessons and prices', mini: 'Mini lesson', about: 'About me', companies: 'Companies' },
    cta: 'Free first lesson', tryMini: 'Try a mini lesson', prices: 'Children, groups and companies',
    sheetGrip: 'Slide the red sheet', sheetName: 'Red sheet', sheetOn: 'The solutions are covered', sheetOff: 'The solutions are visible', sheetCover: 'Cover the red', sheetUncover: 'Take the sheet away',
    listen: 'Listen', voice: 'The voice is the automatic voice of your device.'
  },
  foot: { lessons: 'Lessons and prices', trip: 'Japanese for travel', exam: 'JLPT exam', companies: 'Companies and schools', mini: 'Mini lesson', test: 'Level test', about: 'About me', contact: 'Contact', privacy: 'Privacy' },
  home: {
    title: 'Japanese lessons online with a native teacher | Mariko Furuya',
    desc: 'Japanese lessons with a native teacher who co-wrote a grammar for the Japan Foundation, Madrid. For one or two people, for travel and for the JLPT. Free first lesson.',
    h1: 'Japanese lessons with Mariko Furuya',
    lead: 'I am Japanese and have taught my language for 15 years. From the first day, we practise something you want to say.',
    after: 'It takes {firstLessonMinutes} minutes and is online. After that, lessons start at {perLesson}.',
    proof: ['{rating} out of 5 in {count} student reviews', 'Co-author of <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid'],
    study: {
      q: 'You already know this word. What does it say?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'Many study books in Japan print the solutions in red. Under a red sheet, the red disappears. Students test themselves this way.',
      done: 'Emoji. You have read your first word in Japanese.', doneCta: 'Go on with the mini lesson'
    },
    goals: {
      h2: 'Why do you want to learn Japanese?',
      items: [
        ['tea', 590, 435, 'To speak and read', 'Start from zero or return to what you once learned. You tell me about your week in Japanese, and the grammar comes from there. Later we read short stories.', 'What lessons are like', 'lessons'],
        ['torii', 610, 450, 'To travel to Japan', 'Bring your itinerary. We rehearse how to buy a ticket, book a table and understand the reply.', 'Japan in six lessons', 'trip'],
        ['brush', 570, 452, 'To pass the JLPT', 'We work with questions like those in the exam. You learn to see which clue rules out each answer.', 'Prepare for the exam', 'exam']
      ],
      also: 'I also teach [couples and friends](lessons), [children with Japanese roots](lessons#kids) and [companies](companies).'
    },
    me: {
      h2: 'Hello, I am Mariko',
      p: ['I studied Japanese literature at Meiji University in Tokyo. In Munich I taught for nine years at three universities.',
        'My students there wrote in Japanese about restaurants they knew. You remember how to say “it was delicious” when you can still picture the dish.',
        'In class we speak Japanese from the first day. If something is unclear, I explain it in English.'],
      list: [['I co-wrote <cite>Marugoto Gramática B1-2</cite>, the Japanese grammar in Spanish by the Japan Foundation', 'marugoto'],
        ['I have taught at the European Patent Office, the Technical University of Munich and the International School of Amsterdam', null],
        ['I have co-edited three books of conference papers by teachers of Japanese in Spain', 'apje5']],
      link: 'My career and publications'
    },
    reviews: {
      h2: 'What my students say',
      quote: '“With her teaching, progress is not long in coming.”', by: 'A student on Tusclasesparticulares, October 2024. Translated from French.',
      p: 'They also mention patience, practical lessons and speaking Japanese from the start.',
      line: '{rating} out of 5 in {count} reviews'
    }
  },
  prices: {
    h2: 'Prices',
    head: ['Lesson', '1 person', '2 people'],
    rows: [['Every week, at your time', '4 lessons of 60 minutes a month', '{oneMonth}', '{twoMonth}'],
      ['A single lesson', '60 minutes', '{one}', '{two}'],
      ['Japan in six lessons', '6 lessons of 60 minutes before your trip', '{oneTrip}', '{twoTrip}']],
    more: [['kids', 'Children and teenagers.', '4 lessons of 45 minutes a month.', '{kidsMonth}', ''],
      ['group', 'Group of 3 to 6.', 'Starts when three people have the same level. Per person and lesson.', '{groupPerson}', ''],
      ['company', 'Companies and schools.', '60 minutes, up to 6 people.', 'from {companyFrom}', 'companies']],
    note: 'The price for two is the total. You can cancel a lesson for free up to 24 hours before, and leave the plan at the end of any month.'
  },
  faqs: {
    h2: 'Common questions',
    items: [
      ['Can I start if I cannot read Japanese?', 'Yes. We begin with a simple introduction. The first characters come with the words you are already using.'],
      ['Which language do you explain in?', 'We practise in Japanese. I can explain in English, Spanish, French, German or Dutch.'],
      ['What do I need for an online lesson?', 'A computer or tablet with a camera, an internet connection and a notebook.'],
      ['Is there an age limit?', 'No. My students have been between 12 and 93 years old.'],
      ['What if I have to cancel a lesson?', 'Cancelling is free up to 24 hours before. If you tell me later, you pay half.'],
      ['Which book do we use?', 'That depends on your level and your goal. I know the <cite>Marugoto</cite> course from the inside, because I co-wrote its grammar in Spanish for level B1-2.'],
      ['There are two of us, at different levels. Can we learn together?', 'If the difference is small, yes. We find out in the first lesson.']
    ]
  },
  steps: [['一', 'ichi', 'You write to me', 'Tell me what you want to achieve and which times are good for you.'],
    ['二', 'ni', 'We have the first lesson', 'It is online, takes {firstLessonMinutes} minutes and is free.'],
    ['三', 'san', 'You receive a plan', 'I suggest what to work on and at what time. You decide.']],
  talk: { h2: 'What would you like to say in Japanese?', p: 'Tell me your goal. I reply myself, in the language you prefer.' },
  lessons: {
    title: 'Online Japanese lessons: prices and formats | Mariko Furuya',
    desc: 'Prices of my Japanese lessons, from {perLesson} per lesson. For one or two people, travel, the JLPT, children and companies. Free first lesson.',
    h1: 'Lessons and prices',
    lead: 'Lessons are online or in Alcossebre. The price is the same.',
    paths: {
      h2: 'What you can achieve',
      items: [
        ['Talk', 'Say what you did at the weekend, ask the same question back and understand the reply.', '', ''],
        ['Read', 'Go from a short dialogue to a Japanese short story. I studied literature and taught classical Japanese at university.', '', ''],
        ['Travel', 'Order food, ask about your train and read the signs you will see most.', 'Japanese for your trip', 'trip'],
        ['Pass the JLPT', 'Go into the exam with a calendar behind you and without surprises.', 'Prepare for the exam', 'exam'],
        ['Keep Japanese in the family', 'Your children speak, read and write the language of home.', '', '']
      ]
    },
    method: {
      h2: 'What a lesson is like',
      p: ['We speak Japanese from the first day. If something is unclear, I explain it in English.',
        'I correct your exercises and your texts. We practise pronunciation. I recommend books and apps for the days between lessons.',
        'I write my own materials. We also learn through games.']
    },
    rules: { h2: 'Changes and cancellations', p: ['Cancelling is free up to 24 hours before. If you tell me later, you pay half of the lesson.', 'You pay for the weekly plan at the start of the month. You can leave when it ends.', 'In the first 14 days you can leave the plan and pay only for the lessons we have had.'] }
  },
  trip: {
    title: 'Japanese for travel: online course in 6 lessons | Mariko Furuya',
    desc: 'Online Japanese course for your trip to Japan: 6 lessons for one or two people with a native teacher. Learn to order, ask and read signs.',
    h1: 'Japanese for your trip',
    lead: 'Six lessons before you leave. By the end you can order in a restaurant, ask about your train and read the signs you will see most.',
    price: 'Six lessons of 60 minutes: {oneTrip} for one person, {twoTrip} for two.', alt: 'Start whenever you like. If you travel with someone, you practise together.', print: 'Print the phrases',
    phrases: {
      h2: 'Eight phrases you will use', p: 'Read them once. Then cover the red with the sheet and try to say them.',
      rows: [['すみません', 'sumimasen', 'Excuse me. Use it to call someone or to get past.'],
        ['これをください', 'kore o kudasai', 'This one, please.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'What do you recommend?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'Where is the toilet?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Can I pay by card?'],
        ['だいじょうぶです', 'daijōbu desu', 'I am fine, thank you. No need.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Once more, please.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Thank you for the meal. Say it when you leave.']]
    },
    plan: {
      h2: 'The six lessons',
      items: ['Greetings, introductions and thanks', 'Reading a menu and ordering', 'Trains, platforms and directions', 'Shops, sizes and prices', 'Hotel, ryokan and hot springs', 'Pharmacy, lost property and help']
    }
  },
  exam: {
    title: 'JLPT preparation online, N5 to N1 | Mariko Furuya',
    desc: 'Online JLPT preparation with a native teacher: grammar, kanji, reading and listening. Weekly lessons for one or two people.',
    h1: 'Prepare for the JLPT',
    lead: 'The Japanese-Language Proficiency Test is the best-known official exam of Japanese. Depending on the city, it takes place in July, in December or in both months.',
    price: '{oneMonth} a month for four lessons of 60 minutes. For two, {twoMonth}.', alt: 'Tell me your level and the date of the exam. I suggest a calendar up to that day.',
    levels: {
      h2: 'What each level asks', head: ['Level', 'What you understand'],
      rows: [['N5', 'Basic phrases and very short texts.'], ['N4', 'Slow conversations and simple texts about daily life.'], ['N3', 'Everyday situations at almost normal speed. Newspaper headlines.'], ['N2', 'Articles in plain language, conversations and news.'], ['N1', 'Complex texts, lectures and news at normal speed.']],
      after: 'Not sure about yours?', link: 'Take the level test'
    },
    work: {
      h2: 'How you prepare',
      p: ['The exam has three parts: vocabulary with grammar, reading, listening. Every lesson trains all three with exercises of the same type.',
        'The exam does not test speaking or writing. In class we do speak, because you will need it afterwards.'],
      link: 'Official JLPT site'
    }
  },
  mini: {
    title: 'Free Japanese mini lesson in 5 minutes | Mariko Furuya',
    desc: 'Learn some Japanese in five minutes: read a word, say how the ramen was and take the right train. Free, without registration.',
    h1: 'A Japanese mini lesson',
    lead: 'Read a word, say how the ramen was and take the right train. It takes five minutes, without registration.',
    read: { h2: 'Read', p: 'It is a dish you know. Look at the characters, think, then slide the sheet.', long: 'long', note: 'These characters are called katakana. Japanese uses them for words that come from other languages.', done: 'Rāmen. The line makes the vowel before it longer.' },
    taste: { h2: 'Say how it was', p: 'Yesterday you had ramen in Tokyo. Today someone asks how it was. Choose a sentence and see how the ending changes.' },
    say: [['It was delicious', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> means “delicious”. To talk about yesterday, the last <b lang="ja">い</b> turns into <b lang="ja">かった</b>.'],
      ['It was spicy', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> means “spicy”. The ending changes in the same way.'],
      ['It was not spicy', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'To say “not”, the last <b lang="ja">い</b> turns into <b lang="ja">くなかった</b>.'],
      ['It was not good', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'The ending is the same as in “it was not spicy”. Now you can say what you thought of a dish.']],
    train: { h2: 'Take the train', p: 'You are on the platform. You ask if this train goes to Kyoto.', you: 'You', staff: 'Station staff', q: 'What do you do?', opts: ['Get on this train', 'Wait for the next one'], right: 'That is right. <b lang="ja">いいえ</b> is “no”. <b lang="ja">次の電車</b> is “the next train”.', wrong: 'That train does not go to Kyoto. The reply begins with <b lang="ja">いいえ</b>, which means “no”. Try again.' },
    test: { h2: 'Check', p: 'There are four questions. If you miss one, I take you to the step that explains it.' },
    start: 'Start',
    check: [['How do you read this?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['“It was delicious”', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['“It was not spicy”', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['What does this mean?', '次の電車', ['the next train', 'this train', 'the last train', 'the train to Kyoto'], 3]],
    ok: 'That is right!', no: 'Almost. The answer is:', back: 'Go back to step {n}', done: 'You have read a word, given your opinion and taken a train in Japanese.', doneP: 'In the first lesson we say it out loud. It is free and takes {firstLessonMinutes} minutes.', again: 'Repeat the questions', next: 'Next'
  },
  words: {
    h2: 'Words that have already made the trip', p: 'English and Japanese have borrowed from each other for centuries. Cover the red and see how many you recognise.',
    a: 'From Japanese to English', b: 'From English to Japanese',
    rowsA: [['大君', 'taikun', 'tycoon'], ['班長', 'hanchō', 'honcho'], ['醤油', 'shōyu', 'soy, by way of Dutch']],
    rowsB: [['コンビニ', 'konbini', 'convenience store'], ['パソコン', 'pasokon', 'personal computer'], ['リモコン', 'rimokon', 'remote control']]
  },
  companies: {
    title: 'Business Japanese for companies and schools, online | Mariko Furuya',
    desc: 'Japanese lessons for companies, universities and schools. Groups of up to 6 people, online or in the province of Castellón. Experience at the European Patent Office.',
    h1: 'Japanese for companies',
    lead: 'I teach teams that work with Japan. Up to six people, online or in the province of Castellón.',
    price: 'From {companyFrom} per 60-minute lesson, up to 6 people', cta: 'Ask for a quote',
    phrases: {
      h2: 'Four phrases that change a meeting', p: 'Cover the red. Does your team know what they mean?',
      rows: [['はじめまして', 'hajimemashite', 'Nice to meet you. Say it as you present your card with both hands.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Thank you for your support. It opens most business emails.'],
        ['検討いたします', 'kentō itashimasu', 'We will consider it. Often a polite no.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'One moment, please.']]
    },
    use: {
      h2: 'What teams use it for',
      items: [['Receiving visitors', 'Greetings, introductions and exchanging cards.'], ['Writing and calling', 'Set phrases for email and telephone.'], ['Going to Japan', 'Preparation for the person who goes and for the family.']]
    },
    proof: { h2: 'Experience', p: ['I have taught at the European Patent Office and at the Technical University of Munich. I explain in English, German, French or Spanish, as the team prefers.'] },
    schools: { h2: 'Schools, libraries and associations', p: ['I also prepare single workshops on Japanese writing and language. Tell me the age of the group and the date.'] },
    end: 'How many are you, and what do you need to do in Japanese?', endP: 'With those two facts and a date, I prepare a quote.'
  },
  about: {
    title: 'Mariko Furuya, Japanese teacher: career and publications',
    desc: 'Mariko Furuya (古屋まり子): graduate of Meiji University, 15 years of experience, co-author of Marugoto Gramática B1-2 for the Japan Foundation, Madrid.',
    h1: 'Hello, I am Mariko Furuya',
    p: ['I am Japanese and I teach my language. I have a degree in Japanese literature from Meiji University in Tokyo. After that I completed 420 hours of training in teaching Japanese to foreigners.',
      'I have 15 years of experience in the Netherlands, Germany and Spain. In Munich I taught for nine years at three universities: classical Japanese at LMU, modern Japanese at the Technical University.',
      'I speak Japanese, Spanish, English, French, German and Dutch. I know the path of my students, because I have also learned languages far from my own.',
      'I write my own materials and study how people learn through games.'],
    works: {
      h2: 'Publications and teacher training',
      rows: [['2020', 'Co-editor of the proceedings of the 5th symposium of the Association of Teachers of Japanese in Spain (APJE).', 'apje5'],
        ['2018', 'Co-author of <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid. It is in Spanish and free to download.', 'marugoto'],
        ['2018', 'Co-editor of the proceedings of the 4th APJE symposium.', 'apje4'],
        ['2017', 'Author of four reports on APJE teacher meetings, in Japanese.', 'apje'],
        ['2016', 'Co-editor of the proceedings of the 3rd APJE symposium.', 'apje3'],
        ['2014', 'Speaker at the Japan Foundation teacher seminar in Cologne: restaurant reviews with the learning platform Moodle.', 'koeln']]
    },
    taught: { h2: 'Where I have taught', items: ['LMU Munich', 'Technical University of Munich', 'Münchner Volkshochschule', 'European Patent Office', 'International School of Amsterdam', 'British School in The Hague'] }
  },
  test: {
    title: 'Free Japanese level test in 3 minutes | Mariko Furuya',
    desc: 'Free online Japanese level test: up to 12 questions, from kana to N2. No registration.',
    h1: 'What is your level of Japanese?',
    lead: 'Up to twelve questions, three minutes. No registration. The test stops by itself when it has found your level.',
    start: 'Start', q: 'Question {n}', read: 'How do you read this?', gap: 'What is missing?', dunno: 'I do not know', again: 'Take the test again', send: 'Send me the result', nojs: 'This part needs JavaScript. You can also do it with me in the first lesson.',
    results: [['You start from zero', 'A good moment to begin with the sounds and the two syllabaries.', 'lessons'], ['You can read kana', 'Next come sentences. Level N5 is close.', 'lessons'], ['You are around N5', 'With one lesson a week you can prepare for N5 or N4.', 'exam'], ['You are around N4', 'You can prepare for N4 or start on N3.', 'exam'], ['You are around N3', 'You can handle daily life. The next step is N2.', 'exam'], ['You are at N2 or higher', 'Speaking, reading and writing with corrections will help you most.', 'lessons']],
    see: 'See the lessons', note: 'This is a first estimate. It does not measure how you speak. We look at that in the first lesson.'
  },
  contact: {
    title: 'Book your free first Japanese lesson | Mariko Furuya',
    desc: 'Book your first Japanese lesson with Mariko Furuya: {firstLessonMinutes} minutes online, free. Tell me your goal, your level and your times.',
    goal: 'I want to learn Japanese', goals: ['from zero', 'for a trip', 'for the JLPT', 'for conversation, or to take it up again', 'to read literature', 'for my children', 'for my company or school', 'for another reason'],
    level: 'Level', levels: ['none', 'I read kana', 'N5', 'N4', 'N3', 'N2 or higher', 'I do not know'],
    people: 'Who is learning', peoples: ['one person', 'two people', 'a group'],
    when: 'Good times', whens: ['mornings', 'afternoons', 'evenings', 'weekend'],
    name: 'Name', email: 'Email', message: 'Message', optional: 'optional', hint: 'For example: I am going in April with my sister.',
    consent: 'I will use this information only to reply to you.', privacy: 'Privacy',
    submit: 'Send', prepare: 'Write to Mariko', required: 'Please fill in this field.', badEmail: 'Write a full email address, for example ana@mail.com.',
    ready: 'Your message is ready', mailed: 'Your email program has opened. If nothing happened, use one of these buttons.', readyP: 'Copy it and send it to me from my Superprof page.', mail: 'Open the email', copy: 'Copy the message', copied: 'Copied', open: 'Open Superprof',
    sent: 'Message sent', sentP: 'I will reply by email.', failed: 'The message did not go out. Send it with one of these buttons.',
    subject: 'First Japanese lesson', subjectCompany: 'Japanese for a company'
  },
  privacy: {
    title: 'Privacy | Mariko Furuya', desc: 'What data this site uses and why.',
    h1: 'Privacy',
    items: [['Who is responsible', 'Mariko Furuya, Japanese teacher, Alcossebre (Castellón, Spain).'],
      ['What data is used', 'Only what you write in the form. I use it to reply to you and to organise lessons. I give it to no one else.'],
      ['How long it is kept', 'For as long as the conversation or the course lasts. After that I delete it, except what the law requires me to keep.'],
      ['Cookies', 'This site uses no cookies and does not measure your visits. If you change the text size or the dark mode, your browser remembers it. Fonts and images come from the site itself.'],
      ['Hosting', 'The site is on GitHub Pages. GitHub may record the IP address of visitors for security.'],
      ['Your rights', 'You can ask me to show, correct or delete your data. You can also complain to the Spanish data protection authority (AEPD).']]
  },
  notFound: { title: 'Page not found', h1: 'This page does not exist', kana: 'ありません', romaji: 'arimasen', meaning: 'there is none', link: 'Go to the home page' }
};
