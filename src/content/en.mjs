export default {
  code: 'en', name: 'English', og: 'en_GB',
  slugs: { home: '', lessons: 'lessons', trip: 'japanese-for-travel', exam: 'jlpt', companies: 'companies', about: 'about', test: 'level-test', contact: 'contact', privacy: 'privacy' },
  ui: {
    skip: 'Skip to content', menu: 'Menu', language: 'Language', perPerson: 'per person', newTab: 'opens in a new tab',
    nav: { lessons: 'Lessons and prices', companies: 'Companies', about: 'About Mariko', test: 'Level test' },
    cta: 'Free first lesson', prices: 'See prices',
    sheetGrip: 'Slide the red sheet', sheetName: 'Red sheet', sheetOn: 'The solutions are covered', sheetOff: 'The solutions are visible', sheetCover: 'Cover the red', sheetUncover: 'Take the sheet away',
    source: 'Source', footerPlace: 'Lessons online and in Alcossebre, Spain', footerMore: 'More pages'
  },
  home: {
    title: 'Japanese lessons online with a native teacher | Mariko Furuya',
    desc: 'Japanese lessons online with a native teacher who co-wrote a grammar for the Japan Foundation, Madrid. Private, small group or company. Free first lesson.',
    h1: 'Japanese lessons with Mariko Furuya',
    lead: 'She is Japanese and co-wrote <cite>Marugoto Gramática</cite> B1-2, a grammar published by the Japan Foundation in Madrid. Lessons are online. You can also learn in person in Alcossebre, on the Spanish coast.',
    study: {
      q: 'You already know this word. What does it say?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'Many study books in Japan print the solutions in red. Under a red sheet, the red disappears. Students test themselves this way.',
      done: 'Emoji. You have read your first word in Japanese.', doneCta: 'Read the next one in the first lesson'
    },
    goals: {
      h2: 'Why do you want to learn Japanese?',
      items: [
        ['For a trip to Japan', '6 group lessons', '{trip6}', 'trip'],
        ['To start from zero', 'private lesson, 60 minutes', '{private}', 'lessons'],
        ['For the JLPT exam', '12 group lessons', '{exam12}', 'exam'],
        ['To practise with other people', 'group of 3 to 6, price per lesson', '{groupPerClass}', 'lessons#group'],
        ['For my children, who have Japanese roots', 'weekly group, price per month', '{kidsMonth}', 'lessons#kids'],
        ['For my job or my company', 'up to 6 people, price per hour', 'from {companyFrom}', 'companies']
      ]
    },
    who: {
      h2: 'Your teacher',
      p: ['Mariko studied Japanese literature at Meiji University in Tokyo. She taught for nine years at three universities in Munich. She has also taught at the European Patent Office.',
        'She speaks Japanese in class from the first day. If something is unclear, she explains it in your language.'],
      link: 'Career and publications'
    },
    words: {
      h2: 'Words that have already made the trip',
      p: 'English and Japanese have borrowed from each other for centuries. Cover the red with the sheet, then see how many you recognise.',
      a: 'From Japanese to English', b: 'From English to Japanese',
      rowsA: [['大君', 'taikun', 'tycoon'], ['班長', 'hanchō', 'honcho'], ['醤油', 'shōyu', 'soy, by way of Dutch']],
      rowsB: [['コンビニ', 'konbini', 'convenience store'], ['パソコン', 'pasokon', 'personal computer'], ['リモコン', 'rimokon', 'remote control']]
    },
    start: {
      h2: 'How to start',
      steps: [['一', 'ichi', 'Write to Mariko', 'Tell her your goal, your level and your times.'],
        ['二', 'ni', 'Have the first lesson', 'It is online, takes {firstLessonMinutes} minutes and is free.'],
        ['三', 'san', 'Choose how to continue', 'Mariko suggests a plan. You decide on the format.']]
    },
    reviews: { h2: 'Student reviews', p: 'You can find them on two tutor sites.', line: '{rating} out of 5, from {count} reviews', link: 'Read them on {site}' },
    end: { h2: 'Write to Mariko in your language', p: 'She speaks six languages, so use the one you prefer.' }
  },
  lessons: {
    title: 'Online Japanese lessons: prices and formats | Mariko Furuya',
    desc: 'Prices for Japanese lessons with Mariko Furuya: private, for two, small group, travel, JLPT and children. The first online lesson is free.',
    h1: 'Lessons and prices',
    lead: 'You can take every lesson online. The price is the same across Europe.',
    head: ['Format', 'What you get', 'Price'],
    rows: [
      ['first', 'First lesson', '{firstLessonMinutes} minutes online to meet and see your level.', 'free', '', 'contact'],
      ['private', 'Private lesson', '60 minutes for you alone, online or in Alcossebre.', '{private}', '10 lessons, {pack10}', ''],
      ['pair', 'Lesson for two', '60 minutes with your partner or a friend.', '{pair}', 'per person', ''],
      ['group', 'Small group', '10 lessons of 60 minutes. 3 to 6 people at the same level.', '{group10}', 'per person', ''],
      ['trip', 'Japanese for travel', '6 lessons of 60 minutes in a small group.', '{trip6}', 'per person', 'trip'],
      ['exam', 'JLPT', '12 lessons of 60 minutes with people at your level.', '{exam12}', 'per person', 'exam'],
      ['kids', 'Children with Japanese roots', 'One 45-minute lesson a week in a small group. For families who want to keep Japanese at home.', '{kidsMonth}', 'per month', ''],
      ['companies', 'Companies and schools', '60 minutes, up to 6 people.', 'from {companyFrom}', 'per lesson', 'companies']
    ],
    method: {
      h2: 'What a lesson is like',
      p: ['You speak Japanese from the first day. When you need it, Mariko explains in your language.',
        'She corrects your exercises and your texts. She works on your pronunciation. She recommends books and apps for the days between lessons.',
        'She writes her own materials and teaches with games.']
    },
    rules: { h2: 'Changes and cancellations', p: ['You can cancel for free up to 24 hours before the lesson. After that, you pay half.'] },
    faq: {
      h2: 'Common questions',
      items: [
        ['Do I have to read Japanese before I start?', 'No. You start from zero, writing included.'],
        ['What do I need for an online lesson?', 'A computer or tablet with a camera, an internet connection and a notebook.'],
        ['Which book do we use?', 'That depends on your level and your goal. Mariko knows the <cite>Marugoto</cite> course from the inside. She co-wrote the Japanese grammar in Spanish that goes with level B1-2.'],
        ['Am I too old to start?', 'No. Her students have been between 12 and 93 years old.']
      ]
    }
  },
  trip: {
    title: 'Japanese for travel: online course in 6 lessons | Mariko Furuya',
    desc: 'Online Japanese course for your trip to Japan: 6 lessons in a small group with a native teacher. Learn to order, ask and read signs.',
    h1: 'Japanese for your trip',
    lead: 'Six online lessons in a small group. By the end you can order in a restaurant, ask for a platform and read the signs you will see most.',
    price: '{trip6} per person, 6 lessons of 60 minutes', alt: 'You can also take it as private lessons, on your own dates.',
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
    desc: 'Online JLPT preparation with a native teacher: grammar, kanji, texts and listening. 12 lessons in a group at your level, or private lessons.',
    h1: 'Prepare for the JLPT',
    lead: 'The Japanese-Language Proficiency Test is the best-known official exam of Japanese. It has five levels. Depending on the city, it takes place in July, in December or in both months.',
    price: '{exam12} per person, 12 lessons of 60 minutes', alt: 'Private preparation is also possible.',
    levels: {
      h2: 'What each level asks', head: ['Level', 'What you understand'],
      rows: [['N5', 'Basic phrases and very short texts.'], ['N4', 'Slow conversations and simple texts about daily life.'], ['N3', 'Everyday situations at almost normal speed. Newspaper headlines.'], ['N2', 'Articles in clear language, conversations and news.'], ['N1', 'Complex texts, lectures and news at normal speed.']],
      after: 'Not sure about yours?', link: 'Take the level test'
    },
    work: {
      h2: 'How you prepare',
      p: ['The exam has three parts: vocabulary with grammar, texts, listening. Every lesson trains all three with exercises of the same type.',
        'The exam does not test speaking or writing. You still speak in class, because you will need it afterwards.'],
      link: 'Official JLPT site'
    }
  },
  companies: {
    title: 'Business Japanese for companies and schools, online | Mariko Furuya',
    desc: 'Japanese lessons for companies, universities and schools. Groups of up to 6 people, online or in the province of Castellón. Experience at the European Patent Office.',
    h1: 'Japanese for companies',
    lead: 'Training for teams that work with Japan. Groups of up to six people, online or in the province of Castellón.',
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
    proof: { h2: 'Experience', p: ['Mariko has taught at the European Patent Office and at the Technical University of Munich. She explains in English, German, French or Spanish, as the team prefers.'] },
    schools: { h2: 'Schools, libraries and associations', p: ['She also prepares single workshops on Japanese writing and language. Tell Mariko the age of the group and the date.'] }
  },
  about: {
    title: 'Mariko Furuya, Japanese teacher: career and publications',
    desc: 'Mariko Furuya (古屋まり子): graduate of Meiji University, 15 years of experience, co-author of Marugoto Gramática B1-2 for the Japan Foundation, Madrid.',
    h1: 'Mariko Furuya',
    p: ['Mariko Furuya is Japanese and teaches her own language. She has a degree in Japanese literature from Meiji University in Tokyo. She then completed 420 hours of training in teaching Japanese to foreigners.',
      'She has 15 years of experience in the Netherlands, Germany and Spain. In Munich she taught for nine years at three universities. She taught classical Japanese at LMU and modern Japanese at the Technical University.',
      'She speaks Japanese, Spanish, English, French, German and Dutch. She knows her students’ path, because she has also learned languages far from her own.',
      'She writes her own materials and teaches with games.'],
    works: {
      h2: 'Publications and teacher training',
      rows: [['2020', 'Co-editor of the proceedings of the 5th symposium of the Association of Teachers of Japanese in Spain (APJE).', 'uab'],
        ['2018', 'Co-author of <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid. It is in Spanish and free to download.', 'marugoto'],
        ['2017', 'Author of four reports on APJE teacher meetings, in Japanese.', 'apje'],
        ['2014', 'Speaker at the Japan Foundation teacher seminar in Cologne, on restaurant reviews with the learning platform Moodle.', 'koeln']]
    },
    taught: { h2: 'Where she has taught', items: ['LMU Munich', 'Technical University of Munich', 'Münchner Volkshochschule', 'European Patent Office', 'International School of Amsterdam', 'British School in The Hague'] }
  },
  test: {
    title: 'Free Japanese level test in 3 minutes | Mariko Furuya',
    desc: 'Free online Japanese level test: up to 12 questions, from kana to N2. No registration.',
    h1: 'What is your level of Japanese?',
    lead: 'Up to twelve questions, three minutes. No registration. The test stops when it has found your level.',
    start: 'Start', q: 'Question {n}', read: 'How do you read this?', gap: 'What is missing?', dunno: 'I do not know', again: 'Take the test again', send: 'Send the result to Mariko', nojs: 'This test needs JavaScript. You can also do it with Mariko in the first lesson.',
    results: [['You start from zero', 'Begin with the sounds and the two syllabaries.', 'lessons'], ['You can read kana', 'Next come sentences. Level N5 is close.', 'lessons'], ['You are around N5', 'A beginner group is right for you.', 'lessons#group'], ['You are around N4', 'You can prepare for N4 or start on N3.', 'exam'], ['You are around N3', 'You can handle daily life. The next step is N2.', 'exam'], ['You are at N2 or higher', 'Speaking, texts and corrections will help you most.', 'lessons#private']],
    see: 'See the course', note: 'This is a first estimate. It does not measure how you speak. Mariko checks that in the first lesson.'
  },
  contact: {
    title: 'Book your free first Japanese lesson | Mariko Furuya',
    desc: 'Book your first Japanese lesson with Mariko Furuya: {firstLessonMinutes} minutes online, free. Tell her your goal, your level and your times.',
    h1: 'Free first lesson',
    lead: 'It takes {firstLessonMinutes} minutes and is online. Tell Mariko what you are looking for. You can write in the language you prefer.',
    goal: 'I want to learn Japanese', goals: ['for a trip', 'from zero', 'for the JLPT', 'for conversation', 'for my children', 'for my job or company', 'for another reason'],
    level: 'My level', levels: ['none', 'I read kana', 'N5', 'N4', 'N3', 'N2 or higher', 'I do not know'],
    when: 'I am free', whens: ['in the morning', 'in the afternoon', 'in the evening', 'at the weekend'],
    name: 'Name', email: 'Email', message: 'Message', optional: 'optional',
    consent: 'Mariko will use this information only to reply to you.', privacy: 'Privacy',
    submit: 'Send to Mariko', prepare: 'Prepare the message', required: 'Please fill in this field.', badEmail: 'Write a full email address, for example ana@mail.com.',
    ready: 'Your message is ready', readyP: 'Copy it, then send it to Mariko from her Superprof page. Her average reply time there is one hour.', copy: 'Copy the message', copied: 'Copied', open: 'Open Superprof',
    sent: 'Message sent', sentP: 'Mariko will reply by email.', failed: 'The message did not go out. Copy it and send it by email.',
    whatsapp: 'Write on WhatsApp', mail: 'Write an email', subject: 'First Japanese lesson', subjectCompany: 'Japanese for a company'
  },
  privacy: {
    title: 'Privacy | Mariko Furuya', desc: 'The data this site uses.',
    h1: 'Privacy',
    items: [['Who is responsible', 'Mariko Furuya, Japanese teacher, Alcossebre (Castellón, Spain).'],
      ['What data is used', 'Only what you write in the form: your contact details, your goal, your level, your times and your message. It is used to reply to you and to organise lessons. Mariko shares it with no one.'],
      ['How long it is kept', 'For as long as the conversation or the course lasts. After that it is deleted, except where the law requires a record.'],
      ['Cookies', 'This site uses no cookies. It does not track your visits. Fonts and images come from the site itself.'],
      ['Hosting', 'The site is on GitHub Pages. GitHub may record the IP address of visitors for security.'],
      ['Your rights', 'You can ask Mariko to show, correct or delete your data. If you are not satisfied, you can complain to the Spanish data protection authority (AEPD).']]
  },
  notFound: { title: 'Page not found', h1: 'This page does not exist', kana: 'ありません', romaji: 'arimasen', meaning: 'there is none', link: 'Go to the home page' }
};
