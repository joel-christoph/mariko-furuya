export default {
  code: 'en', tag: 'en-GB', name: 'English', og: 'en_GB',
  slugs: { home: '', lessons: 'lessons', trip: 'japanese-for-travel', exam: 'jlpt', companies: 'companies', mini: 'mini-lesson', test: 'level-test', about: 'about', contact: 'contact', privacy: 'privacy', languages: 'spanish-french-german-lessons', kana: 'hiragana-katakana-chart', gift: 'japanese-lesson-gift', kids: 'japanese-for-children', live: 'japanese-for-living-in-japan', names: 'your-name-in-japanese', pay: 'pay' },
  ui: {
    skip: 'Skip to content', menu: 'Menu', language: 'Language', newTab: 'opens in a new tab', designed: 'Designed by {x}', together: 'Try a lesson together', more: 'More pages', source: 'Source',
    place: 'Online worldwide, in person on request', here: 'This website in English',
    size: 'Text size', smaller: 'Smaller text', larger: 'Larger text', dark: 'Dark mode', light: 'Light mode',
    nav: { lessons: 'Lessons and prices', mini: 'Mini lesson', about: 'About me', companies: 'Companies' },
    cta: 'Free first lesson', ctaLong: 'Book a free {firstLessonMinutes}-minute lesson', tryMini: 'Try a 5-minute lesson', speaks: 'I teach in English, Spanish, French, German, Dutch and Japanese.', prices: 'Children, groups and companies',
    sheetGrip: 'Slide the red sheet', sheetName: 'Red sheet', sheetOn: 'The solutions are covered', sheetOff: 'The solutions are visible', sheetCover: 'Cover the red', sheetUncover: 'Take the sheet away',
    listen: 'Listen', voice: 'The voice is the automatic voice of your device.', noVoice: 'Your device has no Japanese voice. In the first lesson you hear it from me.'
  },
  foot: { lessons: 'Lessons and prices', trip: 'Japanese for travel', exam: 'JLPT exam', companies: 'Companies and schools', kana: 'Hiragana and katakana chart', mini: 'Mini lesson', test: 'Level test', about: 'About me', contact: 'Contact', privacy: 'Privacy', languages: 'Spanish, French and German', gift: 'Give lessons as a gift', kids: 'Children and teenagers', live: 'Living in Japan', names: 'Your name in Japanese', pay: 'Pay for lessons' },
  home: {
    title: 'Japanese lessons online with a native teacher | Mariko Furuya',
    desc: 'Japanese lessons with a native teacher, co-author of a grammar by the Japan Foundation. For one or two people, for travel and the JLPT. Free first lesson.',
    h1: 'Speak Japanese from your first lesson',
    lead: 'I am Mariko, a native Japanese teacher with over 15 years of experience. Tell me one thing you would like to say and we will practise it together.',
    after: 'A single lesson costs {one}. Four lessons a month cost {oneMonth}.', afterLink: 'Prices for two and for groups',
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
        ['torii', 610, 450, 'To travel to Japan', 'I go to Japan at least once a year. Bring your itinerary and we rehearse how to buy a ticket, book a table and understand the reply.', 'Japan in six lessons', 'trip'],
        ['brush', 570, 452, 'To pass the JLPT', 'We work with questions like those in the exam. You learn to see which clue rules out each answer.', 'Prepare for the exam', 'exam']
      ],
      also: 'I also teach [couples and friends](lessons), [small groups](lessons#group), [children and teenagers](kids), people [moving to Japan](live) and [companies](companies). You can learn [Spanish, French and German](languages) with me too. Is it for someone else? [Give lessons](gift).'
    },
    me: {
      h2: 'Hello, I am Mariko',
      p: ['I studied Japanese literature at Meiji University in Tokyo. I live in Spain and go to Japan at least once a year.',
        'In Munich I taught at universities for nine years. My students wrote in Japanese about restaurants they knew. You remember how to say “it was delicious” when you can still picture the dish.',
        'In class we speak Japanese from the first day. If something is unclear, I explain it in English.'],
      list: [['I co-wrote <cite>Marugoto Gramática B1-2</cite>, the Japanese grammar in Spanish by the Japan Foundation', 'marugoto'],
        ['I have taught at the European Patent Office, the Technical University of Munich and the International School of Amsterdam', null],
        ['I have co-edited three books of conference papers by teachers of Japanese in Spain', 'apje5']],
      link: 'My career and publications'
    },
    reviews: {
      h2: 'What my students say',
      quote: '“With her teaching, progress is not long in coming.”', by: 'A student on Tusclasesparticulares. Translated from French.',
      p: 'They also mention patience, practical lessons and speaking Japanese from the start.',
      line: '{rating} out of 5 in {count} reviews'
    }
  },
  prices: {
    h2: 'Prices',
    head: ['Lesson', '1 person', '2 people'], each: '{x} per lesson', pp: '{x} per person',
    rows: [['Every week, at a time you choose', '4 lessons of 60 minutes a month', '{oneMonth}', '{twoMonth}'],
      ['A single lesson', '60 minutes', '{one}', '{two}'],
      ['Japan in six lessons', '6 lessons of 60 minutes before your trip', '{oneTrip}', '{twoTrip}'],
      ['Living in Japan, twelve lessons', '12 lessons of 60 minutes before you move', '{oneLive}', '{twoLive}']],
    more: [['group', 'Group of 3 to 6.', '4 lessons of 60 minutes a month. Price per person.', '{groupMonth}', 'Join the waiting list', 'contact?wait=group'],
      ['club', 'Reading club in Japanese, from N2.', 'Once a month, 90 minutes, 4 to 8 people. Price per person.', '{readingClub}', 'Join the waiting list', 'contact?wait=club'],
      ['kids', 'Children and teenagers.', '4 lessons of 45 minutes a month.', '{kidsMonth}', 'Lessons for children', 'kids'],
      ['languages', 'Spanish, French and German.', '4 lessons of 60 minutes a month, explained in English.', '{oneMonth}', 'Lessons in these languages', 'languages'],
      ['company', 'Companies and schools.', '60 minutes online, up to 6 people.', 'from {companyFrom}', 'Ask for a quote', 'companies'],
      ['workshop', 'Workshop in Valencia.', 'Half a day for companies, schools and associations.', 'from {workshopFrom}', 'Ask for a quote', 'contact?goal=6'],
      ['gift', 'Gift card.', 'One lesson, a month or a course. Valid for three years.', 'from {one}', 'Give lessons', 'gift']],
    next: 'Next group: {level}, {date}, {time} (time in Spain). Places: {places}.',
    note: 'Prices for new students in {year}. You can cancel a lesson for free up to 24 hours before, and leave the plan at the end of any month.',
    fx: 'You pay in euros. The amount in your currency is approximate.'
  },
  terms: { fifthTwo: 'For two people it costs {x}.', makeUp: 'If you cancel in time, we have the lesson on another day within {x} days.' },
  faqs: {
    h2: 'Common questions',
    items: [
      ['Can I start if I cannot read Japanese?', 'Yes. We begin with a simple introduction. The first characters come with the words you are already using.'],
      ['Which language do you explain in?', 'We practise in Japanese. I can explain in English, Spanish, French, German or Dutch.'],
      ['Can I take lessons from another country?', 'Yes, from any country. The form shows me your hours in Spanish time. The price is the same everywhere.'],
      ['How do I pay?', 'By {by}. You pay for the plan at the start of the month. The first lesson is free.'],
      ['What if the month has five weeks?', 'The plan includes four lessons. In the fifth week you rest or add a lesson for {perLesson}.{fifthTwo}'],
      ['What do I need for an online lesson?', 'A computer or tablet with a camera, an internet connection and a notebook.'],
      ['Is there an age limit?', 'No. My students have been between 12 and 93 years old.'],
      ['What if I have to cancel a lesson?', 'Cancelling is free up to 24 hours before. If you tell me later, you pay half.{makeUp}'],
      ['Which book do we use?', 'That depends on your level and your goal. I know the <cite>Marugoto</cite> course from the inside, because I co-wrote its grammar in Spanish for level B1-2.'],
      ['There are two of us, at different levels. Can we learn together?', 'If the difference is small, yes. We find out in the first lesson.']
    ]
  },
  steps: [['一', 'ichi', 'You write to me', 'Tell me what you want to achieve and which times are good for you.'],
    ['二', 'ni', 'We have the first lesson', 'It is online, takes {firstLessonMinutes} minutes and is free.'],
    ['三', 'san', 'You receive a plan', 'I suggest what to work on and at what time. You decide.']],
  talk: { h2: 'What would you like to say in Japanese?', p: 'Tell me your goal. I reply myself, in English.', fast: 'On Superprof, I reply within an hour on average.' },
  lessons: {
    title: 'Online Japanese lessons: prices and formats | Mariko Furuya',
    desc: 'Prices of my Japanese lessons, from {perLesson} per lesson. For one or two people, travel, the JLPT, children and companies. Free first lesson.',
    h1: 'Lessons and prices',
    lead: 'Lessons are online, wherever you live. I can also teach in person in Spain if you ask me.',
    paths: {
      h2: 'What you can achieve',
      items: [
        ['Talk', 'Say what you did at the weekend, ask the same question back and understand the reply.', '', ''],
        ['Read', 'Go from a short dialogue to a Japanese short story. I studied literature and taught classical Japanese at university.', '', ''],
        ['Travel', 'Order food, ask about your train and read the signs you will see most.', 'Japanese for your trip', 'trip'],
        ['Live in Japan', 'Housing, city hall, doctor and work.', 'Twelve lessons before you move', 'live'],
        ['Pass the JLPT', 'Practise all three parts with questions like those in the exam.', 'Prepare for the exam', 'exam'],
        ['Keep Japanese in the family', 'Your children speak, read and write the language of home.', 'Lessons for children', 'kids']
      ]
    },
    method: {
      h2: 'What a lesson is like',
      p: ['We speak Japanese from the first day. If something is unclear, I explain it in English.',
        'I correct your exercises and your texts. We practise pronunciation. I recommend books and apps for the days between lessons.',
        'I write my own materials. We also learn through games.']
    },
    rules: { h2: 'Changes and cancellations', p: ['Cancelling is free up to 24 hours before. If you tell me later, you pay half of the lesson.{makeUp}', 'You pay for the weekly plan at the start of the month. It includes four lessons. If there is a fifth week, you rest or add a lesson for {perLesson}.{fifthTwo} You can leave when the month ends.', 'In the first 14 days you can leave the plan. Each lesson we have had then counts as a quarter of the monthly price. After one lesson of the {oneMonth} plan you pay {perLesson} and get {refund} back.'] }
  },
  trip: {
    title: 'Japanese for travel: online course in 6 lessons | Mariko Furuya',
    desc: 'Online Japanese course for your trip to Japan: 6 lessons for one or two people with a native teacher. Learn to order, ask and read signs.',
    h1: 'Japanese for your trip',
    lead: 'Six lessons before you leave. I go to Japan every year, and we practise what people say there today. By the end you can order in a restaurant, ask about your train and read the signs you will see most.',
    price: 'Six lessons of 60 minutes: {oneTrip} for one person, {twoTrip} for two.', alt: 'Start whenever you like. If you travel with someone, you practise together.', print: 'Print the phrases',
    phrases: {
      h2: 'Twelve phrases you will use', p: 'Read them once. Then cover the red with the sheet and try to say them.',
      rows: [['すみません', 'sumimasen', 'Excuse me. Use it to call someone or to get past.'],
        ['ふたりです', 'futari desu', 'Two people. Say it when you enter a restaurant.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'What do you recommend?'],
        ['これをください', 'kore o kudasai', 'This one, please.'],
        ['だいじょうぶです', 'daijōbu desu', 'I am fine, thank you. No need.'],
        ['おかいけいおねがいします', 'okaikei onegai shimasu', 'The bill, please.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Thank you for the meal. Say it when you leave.'],
        ['いくらですか', 'ikura desu ka', 'How much is it?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Can I pay by card?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'Where is the toilet?'],
        ['きょうとにいきますか', 'Kyōto ni ikimasu ka', 'Does it go to Kyoto? Ask on the platform.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Once more, please.']]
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
    desc: 'Japanese lessons for companies, universities and schools. Online groups of up to 6 people, workshops in Valencia. Experience at the European Patent Office.',
    h1: 'Japanese for companies',
    lead: 'I teach teams that work with Japan. Lessons are online, for up to six people. In Valencia I also give half-day workshops.',
    price: 'From {companyFrom} per 60-minute online lesson, up to 6 people', alt: 'Half-day workshop in Valencia, from {workshopFrom}.', cta: 'Ask for a quote', sheet: 'One page to forward (PDF)',
    phrases: {
      h2: 'Four phrases that change a meeting', p: 'Cover the red. Does your team know what they mean?',
      rows: [['はじめまして', 'hajimemashite', 'Nice to meet you. Say it as you present your card with both hands.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Thank you for your support. It opens most business emails.'],
        ['検討いたします', 'kentō itashimasu', 'We will consider it. Often a polite no.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'One moment, please.']]
    },
    use: {
      h2: 'What teams use it for',
      items: [['Receiving visitors', 'Greetings, introductions and exchanging cards.'], ['Writing and calling', 'Set phrases for email and telephone.'], ['Going to Japan', 'Preparation for the person who goes and for the family.'], ['Checking texts', 'Emails, presentations and websites in Japanese. From {textHour} an hour. You know the total price before I start.']]
    },
    proof: { h2: 'Experience', p: ['I have taught at the European Patent Office and at the Technical University of Munich. I explain in English, German, French or Spanish, as the team prefers.'] },
    schools: { h2: 'Schools, libraries and associations', p: ['I also prepare single workshops on Japanese writing and language, online or in Valencia. Tell me the age of the group and the date.'] },
    end: 'How many are you, and what do you need to do in Japanese?', endP: 'With those two facts and a date, I prepare a quote.'
  },
  languages: {
    title: 'Spanish, French and German lessons in English | Mariko Furuya',
    desc: 'Private Spanish, French and German lessons by video, explained in English. From your first words to everyday conversation. Free first lesson.',
    h1: 'Spanish, French and German lessons',
    lead: 'I explain Spanish, French or German in English, from your first words to everyday conversation. Lessons are online.',
    price: '{oneMonth} a month for four lessons of 60 minutes. For two, {twoMonth}.', alt: 'The first lesson takes {firstLessonMinutes} minutes and is free.',
    who: { h2: 'Who these lessons are for', items: [['You live in Spain, or you are about to move there', 'We begin with what you need this week: the doctor, the town hall, a chat with the neighbours.'], ['You are going to work or study in France or Germany', 'We prepare the interview, the flat and the first day with your own cases.'], ['You learned it years ago', 'We find out what you remember and start speaking from there.']] },
    how: { h2: 'Your teacher', p: ['I am Japanese. I learned Spanish, French and German from zero, as you are doing now. I know where beginners get stuck.', 'I live in Spain and teach French here too. In Munich I taught Japanese at universities for nine years.', 'For a high-level exam or a perfect accent, I recommend a native teacher.'] },
    end: 'Which language would you like to speak?', endP: 'Tell me which one and what for. I reply myself, in English.',
    hello: 'Hello Mariko. I am interested in Spanish, French or German lessons.',
    faqH2: 'Common questions',
    items: [['Can I combine it with Japanese?', 'Yes. You can change the language from one lesson to the next within the same plan.'], ['Are there lessons for children?', 'Yes. They take 45 minutes, and four a month cost {kidsMonth}.'], ['Do I need a book?', 'Not at first. If you continue, I recommend one for your level.']]
  },
  about: {
    title: 'Mariko Furuya, Japanese teacher: career and publications',
    desc: 'Mariko Furuya (古屋まり子): graduate of Meiji University, over 15 years of experience, co-author of Marugoto Gramática B1-2 for the Japan Foundation, Madrid.',
    h1: 'Hello, I am Mariko Furuya',
    p: ['I am Japanese and I teach my language. I have a degree in Japanese literature from Meiji University in Tokyo. After that I completed 420 hours of training in teaching Japanese to foreigners.',
      'I have over 15 years of experience in the Netherlands, Germany and Spain. I go to Japan at least once a year. In Munich I taught for nine years at three universities, among them LMU (classical Japanese) and the Technical University (modern Japanese).',
      'I speak Japanese, Spanish, English, French, German and Dutch, and some Mandarin Chinese. I know the path of my students, because I have also learned languages far from my own.',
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
    results: [['You start from zero', 'A good moment to begin with the sounds and the two syllabaries.', 'lessons'], ['You can read kana', 'Next come sentences. Level N5 is close.', 'lessons'], ['You are around N5', 'With one lesson a week you can prepare for N5 or N4.', 'exam'], ['You are around N4', 'You can prepare for N4 or start on N3.', 'exam'], ['You are around N3', 'You can handle daily life. The next step is N2.', 'exam'], ['You may be at N2 or higher', 'The test does not measure beyond that. Speaking, reading and writing with corrections will help you most.', 'lessons']],
    see: 'See the lessons', note: 'This is a first estimate. It does not measure how you speak. We look at that in the first lesson.'
  },
  contact: {
    heads: { gift: 'Give Japanese lessons as a gift', wait: 'Join the waiting list' },
    title: 'Book your free first Japanese lesson | Mariko Furuya',
    desc: 'Book your first Japanese lesson with Mariko Furuya: {firstLessonMinutes} minutes online, free. Tell me your goal, your level and your times.',
    goal: 'I want to learn Japanese', goals: ['from zero', 'for a trip', 'for the JLPT', 'for conversation, or to take it up again', 'to read literature', 'for my children', 'for my company or school', 'for another reason', 'to live in Japan', 'as a gift for someone', 'another language: Spanish, French or German'],
    level: 'Level', levels: ['none', 'I read kana', 'N5', 'N4', 'N3', 'N2 or higher', 'I do not know'],
    people: 'Who is learning', peoples: ['one person', 'two people', 'a group'], choose: 'Choose',
    tz: 'Time zone', explain: 'Language for explanations',
    when: 'Good times',
    name: 'Name', email: 'Email', message: 'Message', optional: 'optional', hint: 'For example: I am going in April with my sister.',
    any: 'Write in any language. The message also includes a summary in Japanese for me.',
    consent: 'I will use this information only to reply to you.', privacy: 'Privacy',
    submit: 'Send', byWa: 'Send by WhatsApp', byMail: 'Send by email', required: 'Please fill in this field.', badEmail: 'Write a full email address, for example ana@mail.com.',
    ready: 'Your message is ready', readyP: 'If nothing has opened, choose here how to send it.', mail: 'Email', copy: 'Copy the message', copied: 'Copied', edit: 'Change something',
    sent: 'Message sent', sentP: 'I will reply by email.', failed: 'The message did not go out. Choose another way to send it here.',
    direct: 'Would you rather write without a form?', nojs: 'The form does not work in this browser. Write to me here:',
    giftFields: ['What you would like to give', 'To (first name on the card)', 'It has to arrive by', 'From (your first name)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Number of people', 'What you need Japanese for', 'For example: we receive visitors from Osaka and write emails to them.', 'Needed by', 'Name and company or school'],
    badDate: 'Choose today or a later day.',
    /* What happens after the message, when it is for a company or for a waiting list */
    next: {
      company: [['You write to me', 'If there is no date yet, leave that field empty.'], ['You receive a quote', 'I suggest a course or a workshop and tell you the total price.'], ['We choose the dates', 'Lessons are online. In Valencia I also give workshops in person.']],
      wait: [['You write to me', 'Tell me your level and the times that are good for you.'], ['The group comes together', 'When there are enough people at your level, I write to you with the day and the time.'], ['You decide', 'You can say yes or no then. The waiting list is free.']]
    },
    hello: 'Hello Mariko. I would like to learn Japanese.',
    wait: 'Waiting list', waitHint: 'For example: I am free on Tuesday and Thursday evenings, from March.',
    companyLead: 'Tell me how many people, what they need to do in Japanese and when. I’ll reply with a format and a total price.',
    hellos: { gift: 'Hello Mariko. I would like to give Japanese lessons as a gift.', companies: 'Hello Mariko. I am interested in Japanese lessons for a company.', kids: 'Hello Mariko. I am interested in Japanese lessons for children.' },
    waits: { group: 'I would like to join the waiting list for a group.', club: 'I would like to join the waiting list for the reading club.' },
    subject: 'First Japanese lesson', subjectCompany: 'Japanese for a company'
  },
  privacy: {
    title: 'Privacy | Mariko Furuya', desc: 'What data this site uses and why.',
    h1: 'Privacy', service: 'The form goes through a Google service that translates it into Japanese for me.',
    cal: 'Bookings go through Cal.com, which puts the time in my calendar and sends you the confirmation.',
    pay: 'If you pay by card or PayPal, the payment goes through Stripe or PayPal. I never see your card details.',
    cloudflare: 'The site is on the servers of Cloudflare. This company may record the IP address of visitors for security. Cloudflare and Google may also process data in the United States.',
    items: [['Who is responsible', 'Mariko Furuya, Japanese teacher, Spain.'],
      ['What data is used', 'Only what you write in the form. I use it to reply to you and to organise lessons. If you choose WhatsApp or Gmail, the message goes through that service. To read it in Japanese, I may use Google Translate. I give your data to no one else.'],
      ['Legal basis', 'Your request and, if we start, the contract for the lessons (Article 6(1)(b) of the GDPR).'],
      ['How long it is kept', 'For as long as the conversation or the course lasts. After that I delete it, except what the law requires me to keep.'],
      ['Cookies', 'This site uses no cookies and does not measure your visits. If you change the language, the text size or the dark mode, your browser remembers it. Fonts and images come from the site itself.'],
      ['Hosting', 'The site is on GitHub Pages. GitHub may record the IP address of visitors for security. GitHub and Google may also process data in the United States.'],
      ['Your rights', 'You can ask me to show, correct or delete your data, to send you a copy or to limit its use. You can also object to its use or complain to the Spanish data protection authority (AEPD).']]
  },
  kana: {
    title: 'Hiragana and katakana chart to print | Mariko Furuya',
    desc: 'Hiragana and katakana chart with pronunciation, free to print. Cover the readings with the red sheet, listen to each character and test yourself.',
    h1: 'Hiragana and katakana chart',
    lead: 'These are the 46 basic characters of each syllabary, with the reading in red. You can print the chart for free.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Cover the red with the sheet and say each reading. If your device has a Japanese voice, tap a character to hear it.',
    print: 'Print the chart', link: 'Read your first word',
    h2: 'How to learn them',
    p: ['Start with one row a day: a, i, u, e, o. Write each character five times and say its sound out loud.',
      'Hiragana is for Japanese words and grammar. Katakana is for words from other languages, like <span lang="ja">ラーメン</span>.',
      'Two small strokes change the sound: <span lang="ja">か</span> (ka) becomes <span lang="ja">が</span> (ga). A small circle turns <span lang="ja">は</span> (ha) into <span lang="ja">ぱ</span> (pa).']
  },
  notFound: { title: 'Page not found', h1: 'This page does not exist', kana: 'ありません', romaji: 'arimasen', meaning: 'there is none', link: 'Go to the home page' },
  gift: {
    title: 'Japanese lessons as a gift: gift card from {one} | Mariko Furuya',
    desc: 'Give online Japanese lessons: one lesson, a whole month or six lessons before a trip to Japan. The gift card arrives as a PDF with the name in Japanese.',
    h1: 'Give Japanese lessons',
    lead: 'For someone who is going to Japan, reads manga or has always wanted to learn. I send you a PDF gift card with their name in Japanese.',
    cta: 'Ask for a gift card',
    card: {
      top: 'Gift card',
      to: 'For {x}',
      by: 'From {x}',
      until: 'Valid until {x}',
      whats: ['One Japanese lesson', 'One month of Japanese lessons', 'Japanese for travel, six lessons', 'Japanese for travel, six lessons for two'],
      sample: ['Emma', 'エマ', 'Oliver']
    },
    rowsH2: 'What you can give',
    rows: [
      ['One lesson', '60 minutes online', '{one}'],
      ['One month', '4 lessons of 60 minutes', '{oneMonth}'],
      ['Japan in six lessons', '6 lessons before a trip, for one person', '{oneTrip}'],
      ['Japan in six lessons, for two', '6 lessons for a couple or two friends', '{twoTrip}']
    ],
    stepsH2: 'How it works',
    steps: [
      ['You write to me', 'Tell me who it is for and what you would like to give.'],
      ['You receive the card', 'After the payment I send it by WhatsApp or email. You can print it or forward it.'],
      ['They choose when to start', 'The person writes to me and picks a time. The card is valid for three years.']
    ],
    items: [
      ['What if they know no Japanese?', 'We start from zero. They do not need to prepare anything.'],
      ['Will it arrive in time?', 'The card is a PDF, so it does not travel by post. Write to me even at the last minute.'],
      ['What if they live in another country?', 'Lessons are online. They can take them from any country.']
    ],
    end: 'Who is the gift for?',
    endP: 'Tell me their name and the day you need it. I answer you myself.'
  },
  kids: {
    title: 'Japanese lessons for children and teenagers, online | Mariko Furuya',
    desc: 'Online Japanese lessons for children and teenagers with a native teacher: 45 minutes a week, {kidsMonth} a month. Also for families with Japanese roots.',
    h1: 'Japanese for children and teenagers',
    lead: 'One 45-minute lesson every week, at home and always with the same teacher. I have taught at the International School of Amsterdam and the British School in The Hague.',
    price: 'Four lessons a month: {kidsMonth}. Two siblings together: {kidsTwo}.',
    alt: 'The first lesson lasts {firstLessonMinutes} minutes and is free.',
    who: {
      h2: 'Who it is for',
      items: [
        ['Families with Japanese roots', 'To talk with grandparents, read stories and write the first kanji.'],
        ['Fans of anime and manga', 'We start with a panel or a line they already know. The grammar comes from there.'],
        ['Families moving to Japan', 'We rehearse the first day at school: introducing yourself, asking for help and making friends.']
      ]
    },
    how: {
      h2: 'What a lesson is like',
      p: [
        'We talk, play and write. The first characters come with words they already know, such as <span lang="ja">すし</span> (sushi).',
        'I make my own materials. An adult can stay nearby, above all at the beginning.'
      ]
    },
    faqH2: 'Questions from parents',
    items: [
      ['From what age?', 'From about 7, when they can read in their own language. If your child is younger, we try it in the first lesson.'],
      ['Which language do you explain in?', 'English, Spanish, French, German, Dutch or Japanese.'],
      ['What if my child does not like it?', 'The first lesson is free. After that you can stop at the end of any month.']
    ],
    study: {
      q: 'You both know this word. You can eat it.',
      cells: [['す', 'su'], ['し', 'shi']],
      pic: 'sushi',
      word: 'sushi',
      note: 'Look at the two characters, then slide the red sheet.',
      done: 'Sushi. You have read your first word together.'
    }
  },
  live: {
    title: 'Japanese for living and working in Japan: 12 lessons | Mariko Furuya',
    desc: 'Online Japanese course before you move to Japan: 12 lessons on housing, city hall, bank, doctor and work. With a native teacher, {oneLive}.',
    h1: 'Japanese for living in Japan',
    lead: 'Twelve lessons before you move to study, to work or to join your partner. We rehearse the conversations of the first weeks.',
    price: 'Twelve lessons of 60 minutes: {oneLive} for one person, {twoLive} for two.',
    alt: 'With one lesson a week, start three months before you leave.',
    phrases: {
      h2: 'Four phrases for the first week',
      p: 'Cover the red with the sheet and try to say them.',
      rows: [
        ['お世話になります', 'osewa ni narimasu', 'Thank you in advance. You say it when you meet a neighbour or your landlord.'],
        ['引っ越してきました', 'hikkoshite kimashita', 'I have just moved here.'],
        ['転入届を出したいです', 'tennyū todoke o dashitai desu', 'I would like to register my address. You say it at the city hall.'],
        ['ゆっくり話してください', 'yukkuri hanashite kudasai', 'Please speak slowly.']
      ]
    },
    plan: {
      h2: 'The twelve lessons',
      items: [
        'Introducing yourself to neighbours and colleagues',
        'The city hall and your address',
        'Finding a flat and talking to the agency',
        'Electricity, water, internet and phone',
        'The bank account',
        'Shopping, rubbish and recycling',
        'Doctor, symptoms and pharmacy',
        'Trains, passes and lost property',
        'The first day at work or in class',
        'Emails and phone calls',
        'Invitations, presents and plans',
        'Earthquakes, emergencies and help'
      ]
    },
    after: 'Also for people who go with a Working Holiday visa, a scholarship or a contract. If your company pays, I prepare a quote.',
    link: 'Japanese for companies'
  },
  names: {
    title: 'Your name in Japanese, in katakana | Mariko Furuya',
    desc: 'Type your name and see it in katakana, with the reading of each character. With a list of common names and a picture to save. Free, no registration.',
    h1: 'Your name in Japanese',
    lead: 'Type it and see it in katakana, the characters used in Japan for names from other languages.',
    label: 'Your first name',
    go: 'See it in Japanese',
    me: 'I am {x}.',
    sample: 'Emma',
    save: 'Save as a picture',
    rule: '',
    none: 'This name is not on the list yet. Write to me and I will tell you how to write it.',
    ask: 'Ask me on WhatsApp', askMail: 'Ask me by email',
    hello: 'Hello Mariko, how do I write my name in Japanese? My name is {x}.',
    next: 'In the first lesson you introduce yourself with your name. It lasts {firstLessonMinutes} minutes and is free.',
    how: 'How it works',
    p: [
      'Katakana writes sounds. Emma has two: e, ma.',
      'In Japanese, a vowel almost always follows a consonant. Grace becomes gu, rē, su.',
      'A line makes the vowel longer, as in <span lang="ja">ジェームズ</span> (James).',
      'L and R share the same characters. Lucy (<span lang="ja">ルーシー</span>) and Ruby (<span lang="ja">ルビー</span>) begin with the same one.'
    ],
    list: 'Common names in katakana',
    note: 'This is the most usual form. Some names have more than one.'
  },
  book: {
    h1: 'Book your free lesson', pick: 'Choose a time', hint: 'Pick up to three. I will confirm one by message.',
    zone: 'Times in {x}', change: 'Change the time zone', none: 'None of these suits you? Write in the message when you are free.', remove: 'Remove',
    live: 'Your time is booked straight away.', loading: 'Looking for free times…', go: 'Book the lesson', done: 'Your lesson is booked',
    doneP: 'You will get an email with the link for the video call. You can change or cancel the time from that email.', taken: 'Someone has just taken that time. Please choose another.'
  },
  pay: {
    title: 'Pay for lessons | Mariko Furuya',
    desc: 'Page for paying for Japanese lessons with Mariko Furuya.',
    h1: 'Pay for lessons', lead: 'Choose what we agreed.', first: ['Have we not spoken yet?', 'Book the free lesson'],
    what: 'What you are paying for', other: 'Another amount', amount: 'Amount in euros', badAmount: 'Write the amount like this: 85 or 85.50.', badLink: 'I couldn’t recognise this payment link. Choose your lesson and confirm the total.', month: '{x} a month', total: 'Total',
    card: 'Pay by card', cardP: 'This opens the secure page of Stripe. Depending on your country, you can also use Apple Pay, Google Pay or Bizum. I never see your card details.',
    renew: 'The plan is charged every month until you stop it.', paypal: 'Pay with PayPal', bizum: 'Bizum (Spain): {x}',
    plan: 'Weekly plan', by: { card: 'card', transfer: 'bank transfer', paypal: 'PayPal', bizum: 'Bizum (Spain)' },
    askP: 'You can pay by {byMessage}. Ask me for the details. I will send them in a message.', askWa: 'Ask for the details by WhatsApp', askMail: 'Ask for the details by email',
    hello: 'Hello Mariko. I would like to pay for: {x}. Could you send me the details?',
    stopH2: 'Stop the plan or withdraw', stopP: 'You can stop the plan at the end of any month. Within the first 14 days you can withdraw from the contract. You then pay a quarter of the monthly price for each lesson we have had. After one lesson of the {oneMonth} plan that is {perLesson}. I send back the other {refund}.',
    stopWhat: 'I would like to', stops: ['stop the plan at the end of the month', 'withdraw from the contract'], stopHello: 'Hello Mariko, this is {n}. I would like to {x}.',
    stopWa: 'Confirm by WhatsApp', stopMail: 'Confirm by email', portal: 'See or cancel the monthly payment'
  }
};
