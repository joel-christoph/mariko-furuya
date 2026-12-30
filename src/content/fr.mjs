export default {
  code: 'fr', name: 'Français', og: 'fr_FR',
  slugs: { home: '', lessons: 'cours', trip: 'japonais-pour-voyager', exam: 'jlpt', companies: 'entreprises', mini: 'mini-lecon', test: 'test-de-niveau', about: 'a-propos', contact: 'contact', privacy: 'confidentialite', kana: 'tableau-hiragana-katakana' },
  ui: {
    skip: 'Aller au contenu', menu: 'Menu', language: 'Langue', newTab: 's’ouvre dans un nouvel onglet', more: 'Autres pages', source: 'Source',
    place: 'En ligne partout dans le monde, sur place en Espagne',
    size: 'Taille du texte', smaller: 'Texte plus petit', larger: 'Texte plus grand', dark: 'Mode sombre', light: 'Mode clair',
    nav: { lessons: 'Cours et tarifs', mini: 'Mini-leçon', about: 'Qui je suis', companies: 'Entreprises' },
    cta: 'Premier cours offert', ctaLong: 'Cours offert avec moi, {firstLessonMinutes} minutes', tryMini: 'Mini-leçon en autonomie, 5 minutes', prices: 'Enfants, groupes et entreprises',
    sheetGrip: 'Glissez la feuille rouge', sheetName: 'Feuille rouge', sheetOn: 'Les solutions sont cachées', sheetOff: 'Les solutions sont visibles', sheetCover: 'Cacher le rouge', sheetUncover: 'Retirer la feuille',
    listen: 'Écouter', voice: 'La voix est la voix automatique de votre appareil.', noVoice: 'Votre appareil n’a pas de voix japonaise. Au premier cours, c’est moi que vous entendrez.'
  },
  foot: { lessons: 'Cours et tarifs', trip: 'Japonais pour voyager', exam: 'Examen JLPT', companies: 'Entreprises et écoles', kana: 'Tableau des hiragana et katakana', mini: 'Mini-leçon', test: 'Test de niveau', about: 'Qui je suis', contact: 'Contact', privacy: 'Confidentialité' },
  home: {
    title: 'Cours de japonais en ligne avec une professeure native | Mariko Furuya',
    desc: 'Cours de japonais en ligne avec une professeure native, coautrice d’une grammaire de la Fondation du Japon à Madrid. Seul ou à deux. Premier cours offert.',
    h1: 'Cours de japonais avec Mariko Furuya',
    lead: 'Je suis japonaise et j’enseigne ma langue depuis 15 ans. Dès le premier jour, nous travaillons une phrase que vous avez envie de dire.',
    after: 'Un cours à l’unité coûte {one}. Quatre cours par mois, {oneMonth}.', afterLink: 'Tarifs à deux et en groupe',
    proof: ['{rating} sur 5 pour {count} avis d’élèves', 'Coautrice de <cite>Marugoto Gramática B1-2</cite>, Fondation du Japon, Madrid'],
    study: {
      q: 'Vous connaissez déjà ce mot. Que lisez-vous ?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'kaki',
      note: 'Dans beaucoup de manuels japonais, les solutions sont imprimées en rouge. Sous une feuille rouge, le rouge disparaît. C’est ainsi que l’on révise.',
      done: 'Kaki. Vous venez de lire votre premier mot en japonais.', doneCta: 'Continuer avec la mini-leçon'
    },
    goals: {
      h2: 'Pourquoi voulez-vous apprendre le japonais ?',
      items: [
        ['tea', 590, 435, 'Pour parler et lire', 'Vous partez de zéro ou vous reprenez ce que vous saviez. Vous me racontez votre semaine en japonais et la grammaire vient de là. Plus tard, nous lisons des nouvelles.', 'Comment se passe un cours', 'lessons'],
        ['torii', 610, 450, 'Pour voyager au Japon', 'Je vais au Japon au moins une fois par an. Apportez votre itinéraire. Nous répétons comment acheter un billet, réserver une table et comprendre la réponse.', 'Le Japon en six cours', 'trip'],
        ['brush', 570, 452, 'Pour réussir le JLPT', 'Nous travaillons avec des questions comme celles de l’examen. Vous apprenez à voir quel indice écarte chaque réponse.', 'Préparer l’examen', 'exam']
      ],
      also: 'Je donne aussi des cours à des [couples et des amis](lessons), à de [petits groupes](lessons#group), à des [enfants aux racines japonaises](lessons#kids) et à des [entreprises](companies).'
    },
    me: {
      h2: 'Bonjour, je suis Mariko',
      p: ['J’ai étudié la littérature japonaise à l’université Meiji, à Tokyo. Je vis en Espagne et je vais au Japon au moins une fois par an.',
        'À Munich, j’ai enseigné neuf ans dans trois universités. Mes étudiants écrivaient en japonais sur des restaurants qu’ils connaissaient. On retient mieux comment dire « c’était délicieux » quand on revoit le plat.',
        'En cours, nous parlons japonais dès le premier jour. Si un point reste obscur, je l’explique en français.'],
      list: [['Je suis coautrice de <cite>Marugoto Gramática B1-2</cite>, la grammaire en espagnol de la Fondation du Japon', 'marugoto'],
        ['J’ai enseigné à l’Office européen des brevets, à l’université technique de Munich et à l’International School of Amsterdam', null],
        ['J’ai codirigé trois volumes d’actes des professeurs de japonais d’Espagne', 'apje5']],
      link: 'Mon parcours'
    },
    reviews: {
      h2: 'Ce que disent mes élèves',
      quote: '« Avec son enseignement, les progrès ne se font pas attendre. »', by: 'Avis publié sur Tusclasesparticulares (Vos Cours), octobre 2024.',
      p: 'On y salue aussi la patience, les cours pratiques et le japonais parlé dès le début.',
      line: '{rating} sur 5 pour {count} avis'
    }
  },
  prices: {
    h2: 'Tarifs',
    head: ['Cours', '1 personne', '2 personnes'], each: '{x} par cours', pp: '{x} par personne',
    rows: [['Chaque semaine, à l’heure de votre choix', '4 cours de 60 minutes par mois', '{oneMonth}', '{twoMonth}'],
      ['Un cours à l’unité', '60 minutes', '{one}', '{two}'],
      ['Le Japon en six cours', '6 cours de 60 minutes avant le voyage', '{oneTrip}', '{twoTrip}']],
    more: [['group', 'Groupe de 3 à 6.', '4 cours de 60 minutes par mois. Prix par personne.', '{groupMonth}', 'Liste d’attente', 'contact?wait=group'],
      ['club', 'Club de lecture en japonais, dès le N2.', 'Une fois par mois, 90 minutes, de 4 à 8 personnes. Prix par personne.', '{readingClub}', 'Liste d’attente', 'contact?wait=club'],
      ['kids', 'Enfants et adolescents.', '4 cours de 45 minutes par mois.', '{kidsMonth}', '', ''],
      ['company', 'Entreprises et écoles.', '60 minutes en ligne, jusqu’à 6 personnes.', 'dès {companyFrom}', 'Demander un devis', 'companies'],
      ['workshop', 'Atelier à Valence, en Espagne.', 'Une demi-journée pour entreprises, écoles et associations.', 'dès {workshopFrom}', 'Demander un devis', 'contact?goal=6']],
    next: 'Prochain groupe : {level}, {date}, {time} (heure d’Espagne). Places : {places}.',
    note: 'Vous pouvez annuler un cours gratuitement jusqu’à 24 heures avant et arrêter la formule à la fin de chaque mois.'
  },
  faqs: {
    h2: 'Questions fréquentes',
    items: [
      ['Puis-je commencer sans savoir lire le japonais ?', 'Oui. Nous commençons par une présentation simple. Les premiers signes arrivent avec les mots que vous utilisez déjà.'],
      ['Dans quelle langue expliquez-vous ?', 'Nous pratiquons en japonais. Je peux expliquer en français, anglais, espagnol, allemand ou néerlandais.'],
      ['Puis-je suivre les cours depuis un autre pays ?', 'Oui, depuis n’importe quel pays. Le formulaire me montre vos heures à l’heure espagnole. Le tarif est le même partout.'],
      ['Et si le mois compte cinq semaines ?', 'La formule comprend quatre cours. La cinquième semaine, vous faites une pause ou vous ajoutez un cours pour {perLesson}.'],
      ['Que faut-il pour un cours en ligne ?', 'Un ordinateur ou une tablette avec caméra, une connexion internet et un cahier.'],
      ['Y a-t-il un âge limite ?', 'Non. Mes élèves ont eu entre 12 et 93 ans.'],
      ['Et si je dois annuler un cours ?', 'L’annulation est gratuite jusqu’à 24 heures avant. Après ce délai, vous payez la moitié.'],
      ['Avec quel livre travaillons-nous ?', 'Cela dépend de votre niveau et de votre objectif. Je connais la méthode <cite>Marugoto</cite> de l’intérieur, car je suis coautrice de sa grammaire en espagnol pour le niveau B1-2.'],
      ['Nous sommes deux et n’avons pas le même niveau. Est-ce possible ?', 'Oui, si l’écart est petit. Nous le voyons au premier cours.']
    ]
  },
  steps: [['一', 'ichi', 'Vous m’écrivez', 'Dites-moi ce que vous voulez réussir et quels horaires vous arrangent.'],
    ['二', 'ni', 'Nous faisons le premier cours', 'Il est en ligne, dure {firstLessonMinutes} minutes et ne coûte rien.'],
    ['三', 'san', 'Vous recevez un plan', 'Je propose quoi travailler et à quelle heure. Vous décidez.']],
  talk: { h2: 'Qu’aimeriez-vous dire en japonais ?', p: 'Dites-moi votre objectif. Je réponds moi-même, dans la langue que vous préférez.' },
  lessons: {
    title: 'Cours de japonais en ligne : tarifs et formats | Mariko Furuya',
    desc: 'Tarifs de mes cours de japonais, dès {perLesson} par cours. Seul ou à deux, voyage, JLPT, enfants et entreprises. Premier cours offert.',
    h1: 'Cours et tarifs',
    lead: 'Les cours ont lieu en ligne, quel que soit votre pays. Je peux aussi enseigner sur place en Espagne, sur demande.',
    paths: {
      h2: 'Ce que vous pouvez réussir',
      items: [
        ['Converser', 'Raconter votre week-end, poser la même question et comprendre la réponse.', '', ''],
        ['Lire', 'Passer d’un dialogue court à une nouvelle japonaise. J’ai étudié la littérature et enseigné le japonais classique à l’université.', '', ''],
        ['Voyager', 'Commander, vous renseigner sur votre train et lire les panneaux les plus courants.', 'Le japonais pour votre voyage', 'trip'],
        ['Réussir le JLPT', 'Arriver à l’examen avec un calendrier et sans surprise.', 'Préparer l’examen', 'exam'],
        ['Garder le japonais en famille', 'Vos enfants parlent, lisent et écrivent la langue de la maison.', '', '']
      ]
    },
    method: {
      h2: 'Comment se passe un cours',
      p: ['Nous parlons japonais dès le premier jour. Si un point reste obscur, je l’explique en français.',
        'Je corrige vos exercices et vos textes. Nous travaillons la prononciation. Pour les jours sans cours, je conseille des lectures et des applications.',
        'Je crée mes propres supports. Nous apprenons aussi par le jeu.']
    },
    rules: { h2: 'Changements et annulations', p: ['L’annulation est gratuite jusqu’à 24 heures avant. Après ce délai, vous payez la moitié du cours.', 'La formule hebdomadaire se paie au début du mois et comprend quatre cours. S’il y a une cinquième semaine, vous faites une pause ou vous ajoutez un cours pour {perLesson}. Vous pouvez arrêter la formule à la fin du mois.', 'Pendant les 14 premiers jours, vous pouvez arrêter la formule et ne payer que les cours donnés.'] }
  },
  trip: {
    title: 'Japonais pour voyager : cours en ligne en 6 séances | Mariko Furuya',
    desc: 'Cours de japonais en ligne pour votre voyage au Japon : 6 séances, seul ou à deux, avec une professeure native. Commander, demander, lire les panneaux.',
    h1: 'Le japonais pour votre voyage',
    lead: 'Six cours avant le départ. Je vais au Japon chaque année et nous travaillons ce que l’on y dit aujourd’hui. À la fin, vous savez commander au restaurant, vous renseigner sur votre train et lire les panneaux les plus courants.',
    price: 'Six cours de 60 minutes : {oneTrip} pour une personne, {twoTrip} pour deux.', alt: 'Vous commencez quand vous voulez. Si vous voyagez à deux, vous pratiquez ensemble.', print: 'Imprimer les phrases',
    phrases: {
      h2: 'Douze phrases qui vous serviront', p: 'Lisez-les une fois. Cachez ensuite le rouge avec la feuille et essayez de les dire.',
      rows: [['すみません', 'sumimasen', 'Excusez-moi. Pour appeler quelqu’un ou demander le passage.'],
        ['ふたりです', 'futari desu', 'Nous sommes deux. On le dit en entrant dans un restaurant.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'Que me conseillez-vous ?'],
        ['これをください', 'kore o kudasai', 'Ceci, s’il vous plaît.'],
        ['だいじょうぶです', 'daijōbu desu', 'Ça va, merci. Ce n’est pas la peine.'],
        ['おかいけいおねがいします', 'okaikei onegai shimasu', 'L’addition, s’il vous plaît.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Merci pour le repas. On le dit en partant.'],
        ['いくらですか', 'ikura desu ka', 'Combien ça coûte ?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Peut-on payer par carte ?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'Où sont les toilettes ?'],
        ['きょうとにいきますか', 'Kyōto ni ikimasu ka', 'Il va à Kyoto ? À demander sur le quai.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Encore une fois, s’il vous plaît.']]
    },
    plan: {
      h2: 'Les six cours',
      items: ['Saluer, se présenter, remercier', 'Lire la carte et commander', 'Trains, quais et directions', 'Magasins, tailles et prix', 'Hôtel, ryokan et sources chaudes', 'Pharmacie, objets trouvés et aide']
    }
  },
  exam: {
    title: 'Préparation au JLPT en ligne, du N5 au N1 | Mariko Furuya',
    desc: 'Préparation au JLPT en ligne avec une professeure native : grammaire, kanji, lecture et écoute. Cours chaque semaine, seul ou à deux.',
    h1: 'Préparer le JLPT',
    lead: 'Le Japanese-Language Proficiency Test est l’examen officiel de japonais le plus connu. Selon la ville, il a lieu en juillet, en décembre ou aux deux dates.',
    price: '{oneMonth} par mois pour quatre cours de 60 minutes. À deux, {twoMonth}.', alt: 'Donnez-moi votre niveau et la date de l’examen. Je vous propose un calendrier jusqu’à ce jour.',
    levels: {
      h2: 'Ce que demande chaque niveau', head: ['Niveau', 'Ce que vous comprenez'],
      rows: [['N5', 'Des phrases de base et des textes très courts.'], ['N4', 'Des conversations lentes et des textes simples de la vie quotidienne.'], ['N3', 'Des situations courantes à vitesse presque normale et des titres de presse.'], ['N2', 'Des articles écrits simplement, des conversations et des informations.'], ['N1', 'Des textes complexes, des conférences et des informations à vitesse normale.']],
      after: 'Vous ne connaissez pas le vôtre ?', link: 'Faire le test de niveau'
    },
    work: {
      h2: 'Comment se préparer',
      p: ['L’examen a trois parties : vocabulaire et grammaire, lecture, écoute. Chaque cours travaille les trois avec des exercices du même type.',
        'L’examen n’évalue ni l’oral ni l’écrit. En cours, nous parlons quand même, car vous en aurez besoin après.'],
      link: 'Site officiel du JLPT'
    }
  },
  mini: {
    title: 'Mini-leçon de japonais gratuite en 5 minutes | Mariko Furuya',
    desc: 'Du japonais en cinq minutes : lire un mot, dire comment étaient les ramen et prendre le bon train. Gratuit, sans inscription.',
    h1: 'Une mini-leçon de japonais',
    lead: 'Lisez un mot, dites comment étaient les ramen et prenez le bon train. Cela dure cinq minutes, sans inscription.',
    read: { h2: 'Lire', p: 'C’est un plat que vous connaissez. Regardez les signes, réfléchissez, puis faites glisser la feuille.', long: 'allonge', note: 'Ces signes s’appellent les katakana. Ils servent à écrire les mots venus d’autres langues.', done: 'Rāmen. Le trait allonge la voyelle qui précède.' },
    taste: { h2: 'Dire comment c’était', p: 'Hier, vous avez mangé des ramen à Tokyo. Aujourd’hui, on vous demande comment c’était. Choisissez une phrase et voyez comment la fin change.' },
    say: [['C’était délicieux', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> veut dire « délicieux ». Pour parler d’hier, le dernier <b lang="ja">い</b> devient <b lang="ja">かった</b>.'],
      ['C’était épicé', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> veut dire « épicé ». La fin change de la même façon.'],
      ['Ce n’était pas épicé', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Pour dire « ne pas », le dernier <b lang="ja">い</b> devient <b lang="ja">くなかった</b>.'],
      ['Ce n’était pas bon', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'La fin est la même que dans « ce n’était pas épicé ». Vous pouvez maintenant dire ce que vous avez pensé d’un plat.']],
    train: { h2: 'Prendre le train', p: 'Vous êtes sur le quai. Vous demandez si ce train va à Kyoto.', you: 'Vous', staff: 'Agent de la gare', q: 'Que faites-vous ?', opts: ['Je monte dans ce train', 'J’attends le suivant'], right: 'C’est ça. <b lang="ja">いいえ</b> veut dire « non ». <b lang="ja">次の電車</b> veut dire « le prochain train ».', wrong: 'Ce train ne va pas à Kyoto. La réponse commence par <b lang="ja">いいえ</b>, qui veut dire « non ». Essayez encore.' },
    test: { h2: 'Vérifier', p: 'Il y a quatre questions. Si vous en manquez une, je vous ramène à l’étape qui l’explique.' },
    start: 'Commencer',
    check: [['Comment cela se lit-il ?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['« C’était délicieux »', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['« Ce n’était pas épicé »', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Que veut dire ceci ?', '次の電車', ['le prochain train', 'ce train', 'le dernier train', 'le train de Kyoto'], 3]],
    ok: 'C’est ça !', no: 'Presque. La réponse est :', back: 'Revenir à l’étape {n}', done: 'Vous avez lu un mot, donné votre avis et pris le train en japonais.', doneP: 'Au premier cours, nous le disons à voix haute. Il est offert et dure {firstLessonMinutes} minutes.', again: 'Refaire les questions', next: 'Suivant'
  },
  words: {
    h2: 'Des mots qui ont déjà fait le voyage', p: 'Le français et le japonais s’empruntent des mots depuis longtemps. Cachez le rouge et comptez ceux que vous reconnaissez.',
    a: 'Du japonais au français', b: 'Du français au japonais',
    rowsA: [['坊主', 'bōzu', 'bonze'], ['津波', 'tsunami', '« vague de port »'], ['絵文字', 'emoji', 'emoji, de « image » et « caractère »']],
    rowsB: [['アンケート', 'ankēto', 'enquête'], ['アトリエ', 'atorie', 'atelier'], ['シュークリーム', 'shūkurīmu', 'chou à la crème']]
  },
  companies: {
    title: 'Japonais pour les entreprises, en ligne | Mariko Furuya',
    desc: 'Cours de japonais pour entreprises, universités et écoles. Groupes de 6 personnes au plus, en ligne. Expérience à l’Office européen des brevets.',
    h1: 'Le japonais en entreprise',
    lead: 'Je donne des cours aux équipes qui travaillent avec le Japon. Ils ont lieu en ligne, pour six personnes au plus, avec des explications en français. À Valence, en Espagne, j’anime aussi des ateliers d’une demi-journée.',
    price: 'À partir de {companyFrom} par cours en ligne de 60 minutes, jusqu’à 6 personnes', alt: 'Atelier d’une demi-journée à Valence, en Espagne, dès {workshopFrom}.', cta: 'Demander un devis',
    phrases: {
      h2: 'Quatre phrases qui changent une réunion', p: 'Cachez le rouge. Votre équipe sait-elle ce qu’elles veulent dire ?',
      rows: [['はじめまして', 'hajimemashite', 'Enchanté. On le dit en tendant sa carte à deux mains.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Merci pour votre collaboration. Presque tous les courriels professionnels commencent ainsi.'],
        ['検討いたします', 'kentō itashimasu', 'Nous allons y réfléchir. C’est souvent un non poli.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'Un instant, s’il vous plaît.']]
    },
    use: {
      h2: 'À quoi servent ces cours',
      items: [['Recevoir des visiteurs', 'Saluer, se présenter, échanger les cartes.'], ['Écrire et téléphoner', 'Les formules fixes du courriel et du téléphone.'], ['Partir au Japon', 'La préparation de la personne qui part et de sa famille.']]
    },
    proof: { h2: 'Expérience', p: ['J’ai enseigné à l’Office européen des brevets et à l’université technique de Munich. J’explique en français, anglais, allemand ou espagnol, selon l’équipe.'] },
    schools: { h2: 'Écoles, bibliothèques et associations', p: ['Je prépare aussi des ateliers d’une séance sur l’écriture et la langue japonaises, en ligne ou à Valence, en Espagne. Dites-moi l’âge du groupe et la date.'] },
    end: 'Combien êtes-vous, et que devez-vous faire en japonais ?', endP: 'Avec ces deux informations et une date, je prépare un devis.'
  },
  about: {
    title: 'Mariko Furuya, professeure de japonais : parcours et publications',
    desc: 'Mariko Furuya (古屋まり子) : diplômée de l’université Meiji, 15 ans d’expérience, coautrice de Marugoto Gramática B1-2, Fondation du Japon, Madrid.',
    h1: 'Bonjour, je suis Mariko Furuya',
    p: ['Je suis japonaise et j’enseigne ma langue maternelle. Je suis diplômée en littérature japonaise de l’université Meiji, à Tokyo. J’ai ensuite suivi une formation de 420 heures à l’enseignement du japonais aux étrangers.',
      'J’ai 15 ans d’expérience aux Pays-Bas, en Allemagne et en Espagne. Je vais au Japon au moins une fois par an. À Munich, j’ai enseigné neuf ans dans trois universités : le japonais classique à la LMU, le japonais moderne à l’université technique.',
      'Je parle japonais, espagnol, anglais, français, allemand et néerlandais. Je connais le chemin de mes élèves, car j’ai appris moi aussi des langues très éloignées de la mienne.',
      'Je crée mes propres supports et j’étudie comment on apprend par le jeu.'],
    works: {
      h2: 'Publications et formation d’enseignants',
      rows: [['2020', 'Codirectrice des actes du 5<sup>e</sup> symposium de l’Association des professeurs de japonais en Espagne (APJE).', 'apje5'],
        ['2018', 'Coautrice de <cite>Marugoto Gramática B1-2</cite>, Fondation du Japon, Madrid. En espagnol, à télécharger gratuitement.', 'marugoto'],
        ['2018', 'Codirectrice des actes du 4<sup>e</sup> symposium de l’APJE.', 'apje4'],
        ['2017', 'Autrice de quatre comptes rendus de rencontres de l’APJE, en japonais.', 'apje'],
        ['2016', 'Codirectrice des actes du 3<sup>e</sup> symposium de l’APJE.', 'apje3'],
        ['2014', 'Intervenante au séminaire d’enseignants de la Fondation du Japon à Cologne : critiques de restaurants avec la plateforme Moodle.', 'koeln']]
    },
    taught: { h2: 'Où j’ai enseigné', items: ['LMU de Munich', 'Université technique de Munich', 'Volkshochschule de Munich', 'Office européen des brevets', 'International School of Amsterdam', 'British School de La Haye'] }
  },
  test: {
    title: 'Test de niveau de japonais gratuit en 3 minutes | Mariko Furuya',
    desc: 'Test de niveau de japonais en ligne et gratuit : jusqu’à 12 questions, des kana au N2. Sans inscription.',
    h1: 'Quel est votre niveau de japonais ?',
    lead: 'Douze questions au plus, trois minutes. Sans inscription. Le test s’arrête dès qu’il a trouvé votre niveau.',
    start: 'Commencer', q: 'Question {n}', read: 'Comment cela se lit-il ?', gap: 'Que manque-t-il ?', dunno: 'Je ne sais pas', again: 'Refaire le test', send: 'M’envoyer le résultat', nojs: 'Cette partie a besoin de JavaScript. Vous pouvez aussi la faire avec moi au premier cours.',
    results: [['Vous partez de zéro', 'C’est le bon moment pour les sons et les deux syllabaires.', 'lessons'], ['Vous lisez les kana', 'La suite, ce sont les phrases. Le niveau N5 est proche.', 'lessons'], ['Vous êtes autour du N5', 'Avec un cours par semaine, vous pouvez préparer le N5 ou le N4.', 'exam'], ['Vous êtes autour du N4', 'Vous pouvez préparer le N4 ou commencer le N3.', 'exam'], ['Vous êtes autour du N3', 'Vous vous débrouillez au quotidien. L’étape suivante est le N2.', 'exam'], ['Vous êtes peut-être au N2 ou au-dessus', 'Le test ne mesure pas plus haut. Parler, lire et faire corriger vos textes vous aidera le plus.', 'lessons']],
    see: 'Voir les cours', note: 'C’est une première estimation. Le test ne mesure pas l’oral. Nous le voyons au premier cours.'
  },
  contact: {
    title: 'Réservez votre premier cours de japonais offert | Mariko Furuya',
    desc: 'Réservez votre premier cours de japonais avec Mariko Furuya : {firstLessonMinutes} minutes en ligne, offertes. Dites-moi votre objectif, votre niveau et vos horaires.',
    goal: 'Je veux apprendre le japonais', goals: ['à partir de zéro', 'pour un voyage', 'pour le JLPT', 'pour converser ou le reprendre', 'pour lire de la littérature', 'pour mes enfants', 'pour mon entreprise ou mon école', 'pour une autre raison'],
    level: 'Niveau', levels: ['aucun', 'je lis les kana', 'N5', 'N4', 'N3', 'N2 ou plus', 'je ne sais pas'],
    people: 'Qui apprend', peoples: ['une personne', 'deux personnes', 'un groupe'], choose: 'Choisissez',
    place: 'Ville et pays', tz: 'Fuseau horaire', explain: 'Langue des explications',
    when: 'Je suis libre', whens: ['le matin', 'l’après-midi', 'le soir', 'le week-end'],
    name: 'Nom', email: 'E-mail', message: 'Message', optional: 'facultatif', hint: 'Par exemple : je pars en avril avec ma sœur.',
    any: 'Écrivez dans la langue de votre choix. Le message contient aussi un résumé en japonais pour moi.',
    consent: 'J’utilise ces informations seulement pour vous répondre.', privacy: 'Confidentialité',
    submit: 'Envoyer', byWa: 'Envoyer par WhatsApp', byMail: 'Envoyer par e-mail', required: 'Remplissez ce champ.', badEmail: 'Écrivez une adresse complète, par exemple ana@mail.fr.',
    ready: 'Votre message est prêt', readyP: 'Si rien ne s’est ouvert, choisissez ici comment l’envoyer.', mail: 'E-mail', copy: 'Copier le message', copied: 'Copié', edit: 'Modifier le message',
    sent: 'Message envoyé', sentP: 'Je vous répondrai par e-mail.', failed: 'Le message n’est pas parti. Choisissez ici un autre moyen de l’envoyer.',
    direct: 'Vous préférez écrire sans formulaire ?', hello: 'Bonjour Mariko, je voudrais apprendre le japonais.',
    waits: { group: 'Je voudrais m’inscrire sur la liste d’attente pour un groupe.', club: 'Je voudrais m’inscrire sur la liste d’attente du club de lecture.' },
    subject: 'Premier cours de japonais', subjectCompany: 'Japonais en entreprise'
  },
  privacy: {
    title: 'Confidentialité | Mariko Furuya', desc: 'Quelles données ce site utilise et pourquoi.',
    h1: 'Confidentialité', service: 'Le formulaire passe par un service de Google qui me le traduit en japonais.',
    items: [['Responsable', 'Mariko Furuya, professeure de japonais, Espagne.'],
      ['Données utilisées', 'Seulement ce que vous écrivez dans le formulaire. Je m’en sers pour vous répondre et organiser les cours. Si vous choisissez WhatsApp ou Gmail, le message passe par ce service. Pour le lire en japonais, je peux utiliser Google Traduction. Je ne transmets vos données à personne d’autre.'],
      ['Durée', 'Le temps de l’échange ou des cours. Je les supprime ensuite, sauf ce que la loi impose de garder.'],
      ['Cookies', 'Ce site n’utilise pas de cookies et ne mesure pas vos visites. Si vous changez la taille du texte ou le mode sombre, votre navigateur s’en souvient. Les polices et les images viennent du site lui-même.'],
      ['Hébergement', 'Le site est hébergé par GitHub Pages. GitHub peut enregistrer l’adresse IP des visiteurs pour des raisons de sécurité.'],
      ['Vos droits', 'Vous pouvez me demander de consulter, corriger ou supprimer vos données. Vous pouvez aussi saisir l’autorité espagnole de protection des données (AEPD).']]
  },
  kana: {
    title: 'Tableau des hiragana et katakana à imprimer | Mariko Furuya',
    desc: 'Tableau des hiragana et des katakana avec la prononciation, à imprimer gratuitement. Cachez les lectures avec la feuille rouge et écoutez chaque signe.',
    h1: 'Tableau des hiragana et katakana',
    lead: 'Voici les 46 signes de base de chaque syllabaire, avec la lecture en rouge. Vous pouvez imprimer le tableau gratuitement.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Cachez le rouge avec la feuille et dites chaque lecture. Si votre appareil a une voix japonaise, touchez un signe pour l’entendre.',
    print: 'Imprimer le tableau', link: 'Lire votre premier mot',
    h2: 'Comment les apprendre',
    p: ['Commencez par une ligne par jour : a, i, u, e, o. Écrivez chaque signe cinq fois et dites le son à voix haute.',
      'Les hiragana servent aux mots japonais et à la grammaire. Les katakana servent aux mots venus d’autres langues, comme <span lang="ja">ラーメン</span>.',
      'Deux petits traits changent le son : <span lang="ja">か</span> (ka) devient <span lang="ja">が</span> (ga). Un petit rond change <span lang="ja">は</span> (ha) en <span lang="ja">ぱ</span> (pa).']
  },
  notFound: { title: 'Page introuvable', h1: 'Cette page n’existe pas', kana: 'ありません', romaji: 'arimasen', meaning: 'il n’y en a pas', link: 'Aller à l’accueil' }
};
