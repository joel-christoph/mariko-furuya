export default {
  code: 'fr', name: 'Français', og: 'fr_FR',
  slugs: { home: '', lessons: 'cours', trip: 'japonais-pour-voyager', exam: 'jlpt', companies: 'entreprises', mini: 'mini-lecon', test: 'test-de-niveau', about: 'a-propos', contact: 'contact', privacy: 'confidentialite', languages: 'cours-espagnol-allemand', kana: 'tableau-hiragana-katakana', gift: 'offrir-des-cours-de-japonais', kids: 'japonais-pour-enfants', live: 'japonais-pour-vivre-au-japon', names: 'prenom-en-japonais', pay: 'payer' },
  ui: {
    skip: 'Aller au contenu', menu: 'Menu', language: 'Langue', newTab: 's’ouvre dans un nouvel onglet', together: 'Essayer un cours à deux', more: 'Autres pages', source: 'Source',
    place: 'En ligne partout dans le monde, en présentiel sur demande', here: 'Ce site en français',
    size: 'Taille du texte', smaller: 'Texte plus petit', larger: 'Texte plus grand', dark: 'Mode sombre', light: 'Mode clair',
    nav: { lessons: 'Cours et tarifs', mini: 'Mini-leçon', about: 'Qui je suis', companies: 'Entreprises' },
    cta: 'Premier cours offert', ctaLong: 'Réservez {firstLessonMinutes} minutes offertes', tryMini: 'Essayez 5 minutes de cours', speaks: 'J’enseigne en français, anglais, espagnol, allemand, néerlandais et japonais.', prices: 'Enfants, groupes et entreprises',
    sheetGrip: 'Glissez la feuille rouge', sheetName: 'Feuille rouge', sheetOn: 'Les solutions sont cachées', sheetOff: 'Les solutions sont visibles', sheetCover: 'Cacher le rouge', sheetUncover: 'Retirer la feuille',
    listen: 'Écouter', voice: 'La voix est la voix automatique de votre appareil.', noVoice: 'Votre appareil n’a pas de voix japonaise. Au premier cours, c’est moi que vous entendrez.'
  },
  foot: { lessons: 'Cours et tarifs', trip: 'Japonais pour voyager', exam: 'Examen JLPT', companies: 'Entreprises et écoles', kana: 'Tableau des hiragana et katakana', mini: 'Mini-leçon', test: 'Test de niveau', about: 'Qui je suis', contact: 'Contact', privacy: 'Confidentialité', languages: 'Espagnol et allemand', gift: 'Offrir des cours', kids: 'Enfants et adolescents', live: 'Vivre au Japon', names: 'Votre prénom en japonais', pay: 'Payer les cours' },
  home: {
    title: 'Cours de japonais en ligne avec une professeure native | Mariko Furuya',
    desc: 'Cours de japonais en ligne avec une professeure native, coautrice d’une grammaire de la Fondation du Japon à Madrid. Seul ou à deux. Premier cours offert.',
    h1: 'Parlez japonais dès le premier cours',
    lead: 'Je suis Mariko, professeure japonaise avec plus de 15 ans d’expérience. Dites-moi une phrase que vous aimeriez savoir dire et nous la travaillerons ensemble.',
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
        ['torii', 610, 450, 'Pour voyager au Japon', 'Apportez votre itinéraire. Nous répétons comment acheter un billet, réserver une table et comprendre la réponse.', 'Le Japon en six cours', 'trip'],
        ['brush', 570, 452, 'Pour réussir le JLPT', 'Nous travaillons avec des questions comme celles de l’examen. Vous apprenez à voir quel indice écarte chaque réponse.', 'Préparer l’examen', 'exam']
      ],
      also: 'Je donne aussi des cours à des [couples et des amis](lessons), à de [petits groupes](lessons#group), à des [enfants et adolescents](kids), aux personnes qui [partent vivre au Japon](live) et à des [entreprises](companies). Avec moi, vous pouvez apprendre [l’espagnol et l’allemand](languages). C’est pour quelqu’un d’autre ? [Offrez des cours](gift).'
    },
    me: {
      h2: 'Bonjour, je suis Mariko',
      p: ['J’ai étudié la littérature japonaise à l’université Meiji, à Tokyo. Je vis aujourd’hui en Espagne.',
        'À l’université, à Munich, mes étudiants écrivaient en japonais sur des restaurants qu’ils connaissaient. On retient mieux comment dire « c’était délicieux » quand on revoit le plat.',
        'En cours, nous parlons japonais dès le premier jour. Si un point reste obscur, je l’explique en français.'],
      list: [['Je suis coautrice de <cite>Marugoto Gramática B1-2</cite>, la grammaire en espagnol de la Fondation du Japon', 'marugoto'],
        ['J’ai enseigné à la LMU et à l’université technique de Munich', null],
        ['J’ai suivi une formation de 420 heures à l’enseignement du japonais aux étrangers', null]],
      link: 'En savoir plus sur moi'
    },
    reviews: {
      h2: 'Ce que disent mes élèves',
      quote: '« Avec son enseignement, les progrès ne se font pas attendre. »', by: 'Avis publié sur Tusclasesparticulares (Vos Cours).',
      p: 'On y salue aussi la patience, les cours pratiques et le japonais parlé dès le début.',
      line: '{rating} sur 5 pour {count} avis'
    }
  },
  prices: {
    h2: 'Tarifs',
    head: ['Cours', '1 personne', '2 personnes'], each: '{x} par cours', pp: '{x} par personne', both: '{x} par personne et par cours',
    rows: [['Chaque semaine, à l’heure de votre choix', '4 cours de 60 minutes par mois', '{oneMonth}', '{twoMonth}'],
      ['Un cours à l’unité', '60 minutes', '{one}', '{two}'],
      ['Le Japon en six cours', '6 cours de 60 minutes avant le voyage', '{oneTrip}', '{twoTrip}'],
      ['Vivre au Japon, douze cours', '12 cours de 60 minutes avant le départ', '{oneLive}', '{twoLive}']],
    more: [['group', 'Groupe de 3 à 6.', '4 cours de 60 minutes par mois. Prix par personne.', '{groupMonth}', 'Liste d’attente', 'contact?wait=group'],
      ['club', 'Club de lecture en japonais, dès le N2.', 'Une fois par mois, 90 minutes, de 4 à 8 personnes. Prix par personne.', '{readingClub}', 'Liste d’attente', 'contact?wait=club'],
      ['kids', 'Enfants et adolescents.', '4 cours de 45 minutes par mois.', '{kidsMonth}', 'Cours pour enfants', 'kids'],
      ['languages', 'Espagnol et allemand.', '4 cours de 60 minutes par mois, expliqués en français.', '{oneMonth}', 'Cours d’espagnol et d’allemand', 'languages'],
      ['company', 'Entreprises et écoles.', '60 minutes en ligne, jusqu’à 6 personnes.', 'dès {companyFrom}', 'Demander un devis', 'companies'],
      ['workshop', 'Atelier à Valence, en Espagne.', 'Une demi-journée pour entreprises, écoles et associations.', 'dès {workshopFrom}', 'Demander un devis', 'contact?goal=6'],
      ['gift', 'Carte cadeau.', 'Un cours, un mois ou une formule. Valable trois ans.', 'dès {one}', 'Offrir des cours', 'gift']],
    next: 'Prochain groupe : {level}, {date}, {time} (heure d’Espagne). Places : {places}.', zero: 'à partir de zéro',
    note: 'Tarifs {year} pour les nouveaux élèves. Vous pouvez annuler un cours gratuitement jusqu’à 24 heures avant et arrêter la formule à la fin de chaque mois.',
    fx: 'Le paiement se fait en euros. Le montant dans votre monnaie est approximatif.'
  },
  terms: { fifthTwo: 'À deux, il coûte {x}.', makeUp: 'Si vous annulez à temps, nous reportons le cours à un autre jour, dans les {x} jours.' },
  faqs: {
    h2: 'Questions fréquentes',
    items: [
      ['Puis-je commencer sans savoir lire le japonais ?', 'Oui. Nous commençons par une présentation simple. Les premiers signes arrivent avec les mots que vous utilisez déjà.'],
      ['Dans quelle langue expliquez-vous ?', 'Nous pratiquons en japonais. Je peux expliquer en français, anglais, espagnol, allemand ou néerlandais.'],
      ['Puis-je suivre les cours depuis un autre pays ?', 'Oui, depuis n’importe quel pays. Le formulaire me montre vos heures à l’heure espagnole. Le tarif est le même partout.'],
      ['Comment se fait le paiement ?', 'Par {by}. La formule se paie au début du mois. Le premier cours est offert.'],
      ['Et si le mois compte cinq semaines ?', 'La formule comprend quatre cours. La cinquième semaine, vous faites une pause ou vous ajoutez un cours pour {perLesson}.{fifthTwo}'],
      ['Que faut-il pour un cours en ligne ?', 'Un ordinateur ou une tablette avec caméra, une connexion internet et un cahier.'],
      ['Y a-t-il un âge limite ?', 'Non. Mes élèves ont eu entre 12 et 93 ans.'],
      ['Et si je dois annuler un cours ?', 'L’annulation est gratuite jusqu’à 24 heures avant. Après ce délai, vous payez la moitié.{makeUp}'],
      ['Avec quel livre travaillons-nous ?', 'Cela dépend de votre niveau et de votre objectif. Je connais la méthode <cite>Marugoto</cite> de l’intérieur, car je suis coautrice de sa grammaire en espagnol pour le niveau B1-2.'],
      ['Nous sommes deux et n’avons pas le même niveau. Est-ce possible ?', 'Oui, si l’écart est petit. Nous le voyons au premier cours.']
    ]
  },
  steps: [['一', 'ichi', 'Vous m’écrivez', 'Dites-moi ce que vous voulez réussir et quels horaires vous arrangent.'],
    ['二', 'ni', 'Nous faisons le premier cours', 'Il est en ligne, dure {firstLessonMinutes} minutes et ne coûte rien.'],
    ['三', 'san', 'Vous recevez un plan', 'Je propose quoi travailler et à quelle heure. Vous décidez.']],
  talk: { h2: 'Qu’aimeriez-vous dire en japonais ?', p: 'Dites-moi votre objectif. Je réponds moi-même, en français.' },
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
        ['Vivre au Japon', 'Logement, mairie, médecin et travail.', 'Douze cours avant le départ', 'live'],
        ['Réussir le JLPT', 'S’entraîner aux trois parties avec des questions comme à l’examen.', 'Préparer l’examen', 'exam'],
        ['Garder le japonais en famille', 'Vos enfants parlent, lisent et écrivent la langue de la maison.', 'Cours pour enfants', 'kids']
      ]
    },
    method: {
      h2: 'Comment se passe un cours',
      p: ['Nous parlons japonais dès le premier jour. Si un point reste obscur, je l’explique en français.',
        'Je corrige vos exercices et vos textes. Nous travaillons la prononciation. Pour les jours sans cours, je conseille des lectures et des applications.',
        'Je crée mes propres supports. Nous apprenons aussi par le jeu.']
    },
    rules: { h2: 'Changements et annulations', p: ['L’annulation est gratuite jusqu’à 24 heures avant. Après ce délai, vous payez la moitié du cours.{makeUp}', 'La formule hebdomadaire se paie au début du mois et comprend quatre cours. S’il y a une cinquième semaine, vous faites une pause ou vous ajoutez un cours pour {perLesson}.{fifthTwo} Vous pouvez arrêter la formule à la fin du mois.', 'Pendant les 14 premiers jours, vous pouvez arrêter la formule. Chaque cours donné compte alors pour un quart du prix mensuel. Après un cours de la formule à {oneMonth}, vous payez {perLesson} et je vous rembourse {refund}.'] }
  },
  trip: {
    title: 'Japonais pour voyager : cours en ligne en 6 séances | Mariko Furuya',
    desc: 'Cours de japonais en ligne pour votre voyage au Japon : 6 séances, seul ou à deux, avec une professeure native. Commander, demander, lire les panneaux.',
    h1: 'Le japonais pour votre voyage',
    lead: 'Six cours avant le départ. Nous travaillons ce que l’on dit aujourd’hui au Japon. À la fin, vous savez commander au restaurant, vous renseigner sur votre train et lire les panneaux les plus courants.',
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
      link: 'Site officiel du JLPT', jpf: 'Examens de japonais de la Fondation du Japon'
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
    desc: 'Cours de japonais pour entreprises, universités et écoles. Groupes de 6 personnes au plus, en ligne. Plus de 15 ans d’expérience.',
    h1: 'Le japonais en entreprise',
    lead: 'Je donne des cours aux équipes qui travaillent avec le Japon. Ils ont lieu en ligne, pour six personnes au plus, avec des explications en français. À Valence, en Espagne, j’anime aussi des ateliers d’une demi-journée.',
    price: 'À partir de {companyFrom} par cours en ligne de 60 minutes, jusqu’à 6 personnes', alt: 'Atelier d’une demi-journée à Valence, en Espagne, dès {workshopFrom}.', cta: 'Demander un devis', sheet: 'Une page à transmettre (PDF)',
    phrases: {
      h2: 'Quatre phrases qui changent une réunion', p: 'Cachez le rouge. Votre équipe sait-elle ce qu’elles veulent dire ?',
      rows: [['はじめまして', 'hajimemashite', 'Enchanté. On le dit en tendant sa carte à deux mains.'],
        ['お世話になっております', 'osewa ni natte orimasu', 'Merci pour votre collaboration. Presque tous les courriels professionnels commencent ainsi.'],
        ['検討いたします', 'kentō itashimasu', 'Nous allons y réfléchir. C’est souvent un non poli.'],
        ['少々お待ちください', 'shōshō omachi kudasai', 'Un instant, s’il vous plaît.']]
    },
    use: {
      h2: 'À quoi servent ces cours',
      items: [['Recevoir des visiteurs', 'Saluer, se présenter, échanger les cartes.'], ['Écrire et téléphoner', 'Les formules fixes du courriel et du téléphone.'], ['Partir au Japon', 'La préparation de la personne qui part et de sa famille.'], [
        'Relire des textes',
        'E-mails, présentations et sites en japonais. À partir de {textHour} de l’heure. Vous connaissez le prix total avant le début.'
      ]]
    },
    proof: { h2: 'Expérience', p: ['J’ai enseigné à la LMU et à l’université technique de Munich. J’explique en français, anglais, allemand ou espagnol, selon l’équipe.'] },
    schools: { h2: 'Écoles, bibliothèques et associations', p: ['Je prépare aussi des ateliers d’une séance sur l’écriture et la langue japonaises, en ligne ou à Valence, en Espagne. Dites-moi l’âge du groupe et la date.'] },
    end: 'Combien êtes-vous, et que devez-vous faire en japonais ?', endP: 'Avec ces deux informations et une date, je prépare un devis.'
  },
  languages: {
    title: 'Cours d’espagnol et d’allemand en ligne | Mariko Furuya',
    desc: 'Cours particuliers d’espagnol et d’allemand en visio, expliqués en français. Des premiers mots à la conversation de tous les jours. Premier cours offert.',
    h1: 'Cours d’espagnol et d’allemand',
    lead: 'J’explique l’espagnol ou l’allemand en français, des premiers mots à la conversation de tous les jours. Les cours ont lieu en ligne.',
    price: '{oneMonth} par mois pour quatre cours de 60 minutes. À deux, {twoMonth}.', alt: 'Le premier cours dure {firstLessonMinutes} minutes et ne coûte rien.',
    who: { h2: 'À qui s’adressent ces cours', items: [['Vous vivez en Espagne ou vous allez y habiter', 'Nous commençons par ce dont vous avez besoin cette semaine : le médecin, la mairie, une conversation avec les voisins.'], ['Vous allez travailler ou étudier à l’étranger', 'Nous préparons l’entretien, le logement et le premier jour avec vos propres exemples.'], ['Vous l’avez appris il y a longtemps', 'Nous voyons ce qu’il vous reste et nous parlons à partir de là.']] },
    how: { h2: 'Votre professeure', p: ['Je suis japonaise. J’ai appris l’espagnol et l’allemand en partant de zéro, comme vous. Je sais où l’on bute quand on commence.', 'Je vis en Espagne. À Munich, j’ai enseigné le japonais à la LMU et à l’université technique.', 'Pour un examen de niveau avancé ou un entraînement spécial à la prononciation, je peux vous recommander un professeur spécialisé dans ce domaine.'] },
    end: 'Quelle langue aimeriez-vous parler ?', endP: 'Dites-moi laquelle et dans quel but. Je réponds moi-même, en français.',
    hello: 'Bonjour Mariko, je m’intéresse aux cours d’espagnol ou d’allemand.',
    faqH2: 'Questions fréquentes',
    items: [['Puis-je combiner avec le japonais ?', 'Oui. Vous pouvez changer de langue d’un cours à l’autre dans la même formule.'], ['Y a-t-il des cours pour enfants ?', 'Oui. Ils durent 45 minutes, et quatre cours par mois coûtent {kidsMonth}.'], ['Faut-il un livre ?', 'Pas au début. Si vous continuez, je vous en conseille un pour votre niveau.']]
  },
  about: {
    title: 'Mariko Furuya, professeure native de japonais : à propos de moi',
    desc: 'Mariko Furuya (古屋まり子) : diplômée de l’université Meiji, plus de 15 ans d’expérience, coautrice de Marugoto Gramática B1-2, Fondation du Japon, Madrid.',
    h1: 'Bonjour, je suis Mariko Furuya',
    p: ['Je suis japonaise et j’enseigne ma langue maternelle. Je suis diplômée en littérature japonaise de l’université Meiji, à Tokyo. J’ai ensuite suivi une formation de 420 heures à l’enseignement du japonais aux étrangers.',
      'J’ai plus de 15 ans d’expérience. À Munich, j’ai enseigné le japonais classique à la LMU et le japonais moderne à l’université technique.',
      'Je parle japonais, espagnol, anglais, français, allemand et néerlandais, et un peu le mandarin. Je connais le chemin de mes élèves, car j’ai appris moi aussi des langues très éloignées de la mienne.',
      'Je crée mes propres supports et j’étudie comment on apprend par le jeu.'],
    works: { h2: 'Publication', p: ['Coautrice de <cite>Marugoto Gramática B1-2</cite>, Fondation du Japon, Madrid. En espagnol, à télécharger gratuitement.'], link: 'Ouvrir la grammaire (PDF)' }
  },
  test: {
    title: 'Test de niveau de japonais gratuit en 3 minutes | Mariko Furuya',
    desc: 'Test de niveau de japonais en ligne et gratuit : jusqu’à 12 questions, des kana au N2. Sans inscription.',
    h1: 'Quel est votre niveau de japonais ?',
    lead: 'Douze questions au plus, trois minutes. Sans inscription. Le test s’arrête dès qu’il a trouvé votre niveau.',
    start: 'Commencer', q: 'Question {n}', read: 'Comment cela se lit-il ?', gap: 'Que manque-t-il ?', dunno: 'Je ne sais pas', again: 'Refaire le test', send: 'Utiliser mon résultat pour demander un cours', nojs: 'Cette partie a besoin de JavaScript. Vous pouvez aussi la faire avec moi au premier cours.',
    results: [['Vous partez de zéro', 'C’est le bon moment pour les sons et les deux syllabaires.', 'lessons'], ['Vous lisez les kana', 'La suite, ce sont les phrases. Le niveau N5 est proche.', 'lessons'], ['Vous êtes autour du N5', 'Avec un cours par semaine, vous pouvez préparer le N5 ou le N4.', 'exam'], ['Vous êtes autour du N4', 'Vous pouvez préparer le N4 ou commencer le N3.', 'exam'], ['Vous êtes autour du N3', 'Vous vous débrouillez au quotidien. L’étape suivante est le N2.', 'exam'], ['Vous êtes peut-être au N2 ou au-dessus', 'Le test ne mesure pas plus haut. Parler, lire et faire corriger vos textes vous aidera le plus.', 'lessons']],
    see: 'Voir les cours', note: 'C’est une première estimation. Le test ne mesure pas l’oral. Nous le voyons au premier cours.'
  },
  contact: {
    heads: { company: 'Demandez un devis', gift: 'Offrez des cours de japonais', wait: 'Inscrivez-vous sur la liste d’attente' },
    title: 'Réservez votre premier cours de japonais offert | Mariko Furuya',
    desc: 'Réservez votre premier cours de japonais avec Mariko Furuya : {firstLessonMinutes} minutes en ligne, offertes. Dites-moi votre objectif, votre niveau et vos horaires.',
    goal: 'Qu’est-ce qui vous intéresse ?', goals: ['Le japonais à partir de zéro', 'Le japonais pour un voyage', 'Le japonais pour le JLPT', 'Converser ou reprendre le japonais', 'Lire de la littérature japonaise', 'Le japonais pour mes enfants', 'Le japonais pour mon entreprise ou mon école', 'Autre chose', 'Le japonais pour vivre au Japon', 'Un cadeau pour quelqu’un', 'Une autre langue : espagnol ou allemand'],
    level: 'Niveau', levels: ['aucun', 'je lis les kana', 'N5', 'N4', 'N3', 'N2 ou plus', 'je ne sais pas'],
    people: 'Qui apprend', peoples: ['une personne', 'deux personnes', 'un groupe'], choose: 'Choisissez',
    tz: 'Fuseau horaire', explain: 'Langue des explications',
    when: 'Je suis libre',
    name: 'Nom', parent: 'Votre nom (parent ou tuteur)', email: 'E-mail', message: 'Message', optional: 'facultatif', hint: 'Par exemple : je pars en avril avec ma sœur.',
    any: 'Écrivez dans la langue de votre choix. Le message contient aussi un résumé en japonais pour moi.',
    consent: 'J’utilise ces informations seulement pour vous répondre.', privacy: 'Confidentialité',
    submit: 'Envoyer', byWa: 'Envoyer par WhatsApp', byMail: 'Ouvrir le brouillon de l’e-mail', mailNote: ['Appuyez sur « Envoyer » dans votre messagerie.', 'Je confirme l’heure moi-même.'], required: 'Remplissez ce champ.', badEmail: 'Écrivez une adresse complète, par exemple ana@mail.fr.',
    ready: 'Votre message est prêt', readyP: 'Si rien ne s’est ouvert, choisissez ici comment l’envoyer.', mail: 'E-mail', copy: 'Copier le message', copied: 'Copié', edit: 'Modifier le message',
    sent: 'Message envoyé', sentP: 'Je vous répondrai par e-mail.', failed: 'Le message n’est pas parti. Choisissez ici un autre moyen de l’envoyer.',
    direct: 'Vous préférez écrire sans formulaire ?', nojs: 'Le formulaire ne fonctionne pas dans ce navigateur. Écrivez-moi ici :',
    giftFields: ['Ce que vous voulez offrir', 'Pour (prénom sur la carte)', 'Doit arriver au plus tard le', 'De la part de (votre prénom)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Nombre de personnes', 'Ce que vous devez faire en japonais', 'Par exemple : nous recevons des visiteurs d’Osaka et leur écrivons des e-mails.', 'Pour quand', 'Nom et entreprise ou école'],
    badDate: 'Choisissez aujourd’hui ou une date ultérieure.',
    /* What happens after the message, when it is for a company or for a waiting list */
    next: {
      company: [['Vous m’écrivez', 'Si la date n’est pas encore fixée, laissez ce champ vide.'], ['Vous recevez un devis', 'Je propose un cours ou un atelier et vous indique le prix total.'], ['Nous choisissons les dates', 'Les cours ont lieu en ligne. À Valence, en Espagne, j’anime aussi des ateliers sur place.']],
      wait: [['Vous m’écrivez', 'Dites-moi votre niveau et les horaires qui vous arrangent.'], ['Le groupe se forme', 'Dès qu’il y a assez de personnes de votre niveau, je vous écris le jour et l’heure.'], ['Vous décidez', 'Vous dites alors oui ou non. La liste d’attente est gratuite.']]
    },
    hello: 'Bonjour Mariko, je voudrais apprendre le japonais.',
    wait: 'Liste d’attente', waitHint: 'Par exemple : je suis libre le mardi et le jeudi soir, à partir de mars.',
    companyLead: 'Dites-moi combien de personnes sont concernées, ce qu’elles doivent savoir faire en japonais et pour quand. Je vous réponds avec un format et un prix total.',
    hellos: { gift: 'Bonjour Mariko, je voudrais offrir des cours de japonais.', companies: 'Bonjour Mariko, je m’intéresse aux cours de japonais en entreprise.', kids: 'Bonjour Mariko, je m’intéresse aux cours de japonais pour enfants.' },
    waits: { group: 'Je voudrais m’inscrire sur la liste d’attente pour un groupe.', club: 'Je voudrais m’inscrire sur la liste d’attente du club de lecture.' },
    subject: 'Premier cours de japonais', subjectCompany: 'Japonais en entreprise', subjectCourse: 'Cours en ligne pour une entreprise ou une école',
    ask: ['Demander un cours en ligne', 'Demander un atelier à Valence, en Espagne'], alone: 'Réserver plutôt un cours particulier',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Le club de lecture s’adresse aux personnes à partir du N2. Voulez-vous plutôt un premier cours offert ?', group: 'Je donne cours aux enfants et aux adolescents en dehors du groupe. Voulez-vous plutôt un premier cours offert ?' }
  },
  privacy: {
    title: 'Confidentialité | Mariko Furuya', desc: 'Quelles données ce site utilise et pourquoi.',
    h1: 'Confidentialité', service: 'Le formulaire passe par un service de Google qui me le traduit en japonais.',
    cal: 'Les réservations passent par Cal.com, qui inscrit l’heure dans mon agenda et vous envoie la confirmation.',
    pay: 'Si vous payez par carte ou PayPal, le paiement passe par Stripe ou PayPal. Je ne vois pas les données de votre carte.',
    firebase: 'Le site est hébergé par Google (Firebase Hosting). Pour détecter les abus, Google conserve l’adresse IP des visiteurs pendant quelques mois. Google peut aussi traiter des données aux États-Unis.',
    items: [['Responsable', 'Mariko Furuya, professeure de japonais, Espagne.'],
      ['Données utilisées', 'Seulement ce que vous écrivez dans le formulaire. Je m’en sers pour vous répondre et organiser les cours. Si vous choisissez WhatsApp ou Gmail, le message passe par ce service. Pour le lire en japonais, je peux utiliser Google Traduction. Je ne transmets vos données à personne d’autre.'],
      ['Base légale', 'Votre demande et, si nous commençons, le contrat pour les cours (article 6.1.b du RGPD).'],
      ['Durée', 'Le temps de l’échange ou des cours. Je les supprime ensuite, sauf ce que la loi impose de garder.'],
      ['Cookies', 'Ce site n’utilise pas de cookies et ne mesure pas vos visites. Si vous changez la langue, la taille du texte ou le mode sombre, votre navigateur s’en souvient. Si vous changez de langue pendant que vous écrivez, votre navigateur garde votre texte et les heures choisies dans cet onglet et remplit le formulaire une fois. Après dix minutes, il ne les utilise plus. Les polices et les images viennent du site lui-même.'],
      ['Hébergement', 'Le site est hébergé par GitHub Pages. GitHub peut enregistrer l’adresse IP des visiteurs pour des raisons de sécurité. GitHub et Google peuvent aussi traiter des données aux États-Unis.'],
      ['Vos droits', 'Vous pouvez me demander de consulter, corriger ou supprimer vos données, d’en recevoir une copie ou d’en limiter l’usage. Vous pouvez aussi vous opposer à cet usage ou saisir l’autorité espagnole de protection des données (AEPD).']]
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
  notFound: { title: 'Page introuvable', h1: 'Cette page n’existe pas', kana: 'ありません', romaji: 'arimasen', meaning: 'il n’y en a pas', link: 'Aller à l’accueil' },
  gift: {
    title: 'Offrir des cours de japonais : carte cadeau dès {one} | Mariko Furuya',
    desc: 'Offrez des cours de japonais en ligne : un cours, un mois entier ou six cours avant un voyage au Japon. La carte arrive en PDF avec le prénom en japonais.',
    h1: 'Offrir des cours de japonais',
    lead: 'Pour une personne qui part au Japon, lit des mangas ou a toujours voulu apprendre. Je vous envoie une carte en PDF avec son prénom en japonais.',
    cta: 'Demander une carte',
    card: {
      top: 'Carte cadeau',
      to: 'Pour {x}',
      by: 'De la part de {x}',
      until: 'Valable jusqu’au {x}',
      whats: ['Un cours de japonais', 'Un mois de cours de japonais', 'Le japonais pour voyager, six cours', 'Le japonais pour voyager, six cours à deux'],
      sample: ['Chloé', 'クロエ', 'Hugo'], example: 'Exemple'
    },
    rowsH2: 'Ce que vous pouvez offrir',
    rows: [
      ['Un cours', '60 minutes en ligne', '{one}'],
      ['Un mois', '4 cours de 60 minutes', '{oneMonth}'],
      ['Le Japon en six cours', '6 cours avant un voyage, pour une personne', '{oneTrip}'],
      ['Le Japon en six cours, à deux', '6 cours pour un couple ou deux amis', '{twoTrip}']
    ],
    stepsH2: 'Comment ça se passe',
    steps: [
      ['Vous m’écrivez', 'Dites-moi pour qui est la carte et ce que vous voulez offrir.'],
      ['Vous recevez la carte', 'Après le paiement, je l’envoie par WhatsApp ou par e-mail. Vous pouvez l’imprimer ou la transférer.'],
      ['La date de début est libre', 'La personne m’écrit et choisit son heure. La carte est valable trois ans.']
    ],
    items: [
      ['Et si la personne ne connaît pas le japonais ?', 'Nous commençons de zéro. Il n’y a rien à préparer.'],
      ['La carte arrivera-t-elle à temps ?', 'C’est un PDF, donc sans délai postal. Écrivez-moi même au dernier moment.'],
      ['Et si la personne vit dans un autre pays ?', 'Les cours sont en ligne. On peut les suivre depuis n’importe quel pays.']
    ],
    end: 'Pour qui est le cadeau ?',
    endP: 'Dites-moi son prénom et pour quel jour il vous faut la carte. Je vous réponds moi-même.'
  },
  kids: {
    title: 'Cours de japonais pour enfants et adolescents, en ligne | Mariko Furuya',
    desc: 'Cours de japonais en ligne pour enfants et ados, avec une professeure native : 45 minutes par semaine, {kidsMonth} par mois. Aussi pour familles franco-japonaises.',
    h1: 'Le japonais pour enfants et adolescents',
    lead: 'Un cours de 45 minutes chaque semaine, à la maison et toujours avec la même professeure. J’ai aussi enseigné dans des écoles internationales.',
    price: 'Quatre cours par mois : {kidsMonth}. Deux enfants de la même famille ensemble : {kidsTwo}.',
    alt: 'Le premier cours dure {firstLessonMinutes} minutes et il est gratuit.',
    who: {
      h2: 'Pour qui',
      items: [
        [
          'Familles aux racines japonaises',
          'Pour parler avec les grands-parents, lire des histoires et écrire les premiers kanji.'
        ],
        ['Fans d’anime et de manga', 'Nous partons d’une case ou d’une phrase qu’ils connaissent déjà. La grammaire vient de là.'],
        ['Familles qui partent vivre au Japon', 'Nous répétons le premier jour d’école : se présenter, demander de l’aide et se faire des amis.']
      ]
    },
    how: {
      h2: 'Comment se passe un cours',
      p: [
        'Nous parlons, jouons et écrivons. Les premiers signes arrivent avec des mots déjà connus, comme <span lang="ja">すし</span> (sushi).',
        'Je prépare mes propres supports. Un adulte peut rester à côté, surtout au début.'
      ]
    },
    faqH2: 'Questions de parents',
    items: [
      [
        'À partir de quel âge ?',
        'À partir de 7 ans environ, quand l’enfant lit dans sa propre langue. S’il est plus jeune, nous essayons pendant le premier cours.'
      ],
      ['Dans quelle langue expliquez-vous ?', 'En français, anglais, espagnol, allemand, néerlandais ou japonais.'],
      ['Et si cela ne lui plaît pas ?', 'Le premier cours est gratuit. Ensuite, vous pouvez arrêter à la fin de chaque mois.']
    ],
    study: {
      q: 'Vous connaissez ce mot tous les deux. Cela se mange.',
      cells: [['す', 'su'], ['し', 'shi']],
      pic: 'sushi',
      word: 'sushi',
      note: 'Regardez les deux signes, puis faites glisser la feuille rouge.',
      done: 'Sushi. Vous venez de lire votre premier mot ensemble.'
    }
  },
  live: {
    title: 'Le japonais pour vivre et travailler au Japon : 12 cours | Mariko Furuya',
    desc: 'Cours de japonais en ligne avant de partir vivre au Japon : 12 séances sur le logement, la mairie, la banque, le médecin et le travail. {oneLive}.',
    h1: 'Le japonais pour vivre au Japon',
    lead: 'Douze cours avant de partir pour étudier, travailler ou rejoindre quelqu’un. Nous répétons les conversations des premières semaines.',
    price: 'Douze cours de 60 minutes : {oneLive} pour une personne, {twoLive} pour deux.',
    alt: 'Avec un cours par semaine, commencez trois mois avant le départ.',
    phrases: {
      h2: 'Quatre phrases pour la première semaine',
      p: 'Cachez le rouge avec la feuille et essayez de les dire.',
      rows: [
        ['お世話になります', 'osewa ni narimasu', 'Merci d’avance. On le dit en rencontrant un voisin ou son propriétaire.'],
        ['引っ越してきました', 'hikkoshite kimashita', 'Je viens d’emménager ici.'],
        ['転入届を出したいです', 'tennyū todoke o dashitai desu', 'Je voudrais déclarer mon adresse. On le dit à la mairie.'],
        ['ゆっくり話してください', 'yukkuri hanashite kudasai', 'Parlez lentement, s’il vous plaît.']
      ]
    },
    plan: {
      h2: 'Les douze cours',
      items: [
        'Se présenter aux voisins et aux collègues',
        'Chercher un logement et parler à l’agence',
        'Électricité, eau, internet et téléphone',
        'La mairie et votre adresse',
        'Le compte en banque',
        'Courses, déchets et recyclage',
        'Médecin, symptômes et pharmacie',
        'Trains, abonnements et objets trouvés',
        'Le premier jour au travail ou en classe',
        'E-mails et appels',
        'Invitations, cadeaux et sorties',
        'Séismes, urgences et aide'
      ]
    },
    after: 'Aussi pour les personnes qui partent avec un visa Vacances-Travail, une bourse ou un contrat. Si votre entreprise paie, je prépare un devis.',
    link: 'Le japonais pour les entreprises'
  },
  names: {
    title: 'Votre prénom en japonais, en katakana | Mariko Furuya',
    desc: 'Écrivez votre prénom et voyez-le en katakana, avec la lecture de chaque signe. Avec une liste de prénoms courants et une image à enregistrer. Gratuit.',
    h1: 'Votre prénom en japonais',
    lead: 'Écrivez-le et vous le verrez en katakana, l’écriture qui sert au Japon pour les noms d’autres langues.',
    label: 'Votre prénom',
    go: 'Voir en japonais',
    me: 'Je suis {x}.',
    sample: 'Chloé',
    save: 'Enregistrer l’image',
    rule: '',
    none: 'Ce prénom n’est pas encore dans la liste. Écrivez-moi et je vous dirai comment il s’écrit.',
    ask: 'Demander par WhatsApp', askMail: 'Demander par e-mail',
    hello: 'Bonjour Mariko, comment s’écrit mon prénom en japonais ? Je m’appelle {x}.',
    next: 'Au premier cours, vous vous présentez avec votre prénom. Il dure {firstLessonMinutes} minutes et il est gratuit.',
    how: 'Comment ça marche',
    p: [
      'Le katakana note les sons. Chloé en a trois : ku, ro, e.',
      'En japonais, une voyelle suit presque toujours la consonne. Marc devient ma, ru, ku.',
      'Un trait allonge la voyelle, comme dans <span lang="ja">ルイーズ</span> (Louise).',
      'L et R partagent les mêmes signes. Léa (<span lang="ja">レア</span>) et Rémi (<span lang="ja">レミ</span>) commencent de la même façon.'
    ],
    list: 'Prénoms courants en katakana',
    note: 'C’est la forme la plus courante. Certains prénoms en ont plusieurs.'
  },
  book: {
    h1: 'Réservez votre cours offert', pick: 'Choisissez une heure', hint: 'Cochez jusqu’à trois heures. J’en confirme une par message.',
    zone: 'Heures à {x}', change: 'Changer de fuseau horaire', none: 'Aucune ne vous convient ? Écrivez dans le message quand vous êtes libre.', remove: 'Retirer',
    live: 'L’heure est réservée immédiatement.', loading: 'Recherche des heures libres…', go: 'Réserver le cours', done: 'Votre cours est réservé',
    doneP: 'Vous recevez un e-mail avec le lien de l’appel vidéo. Il permet aussi de changer ou d’annuler l’heure.', taken: 'Cette heure vient d’être prise. Choisissez-en une autre.'
  },
  pay: {
    title: 'Payer les cours | Mariko Furuya',
    desc: 'Page pour payer les cours de japonais avec Mariko Furuya.',
    h1: 'Payer les cours', lead: 'Choisissez ce que nous avons convenu.', first: ['Nous ne nous sommes pas encore parlé ?', 'Réservez le cours offert'],
    what: 'Ce que vous payez', other: 'Autre montant', amount: 'Montant en euros', badAmount: 'Écrivez le montant ainsi : 85 ou 85,50.', badLink: 'Je n’ai pas reconnu ce lien de paiement. Choisissez votre cours et vérifiez le total.', month: '{x} par mois', total: 'Total',
    card: 'Payer par carte', cardP: 'La page sécurisée de Stripe s’ouvre. Selon votre pays, vous pouvez aussi payer avec Apple Pay, Google Pay ou Bizum. Je ne vois pas les données de votre carte.',
    renew: 'La formule est prélevée chaque mois jusqu’à ce que vous l’arrêtiez.', once: 'Le montant est déjà indiqué. Rien ne se renouvelle automatiquement.', paypal: 'Payer avec PayPal', bizum: 'Bizum (Espagne) : {x}',
    plan: 'Formule hebdomadaire', by: { card: 'carte', transfer: 'virement', paypal: 'PayPal', bizum: 'Bizum (Espagne)' },
    askP: 'Vous pouvez payer par {byMessage}. Demandez-moi les coordonnées. Je vous les envoie par message.', askWa: 'Demander les coordonnées par WhatsApp', askMail: 'Demander les coordonnées par e-mail',
    hello: 'Bonjour Mariko, je voudrais payer : {x}. Pouvez-vous m’envoyer les coordonnées ?',
    stopH2: 'Arrêter la formule ou se rétracter', stopP: 'Vous pouvez arrêter la formule à la fin de chaque mois. Pendant les 14 premiers jours, vous pouvez vous rétracter. Vous payez alors un quart du prix mensuel pour chaque cours déjà donné.', stopEx: 'Après un cours de votre formule à {oneMonth}, vous payez {perLesson}. Je vous rembourse les {refund} restants.',
    withdrawH2: 'Se rétracter', withdrawP: 'Pendant les 14 premiers jours, vous pouvez vous rétracter. Vous payez alors seulement les cours déjà donnés.',
    stopWhat: 'Je voudrais', stops: ['arrêter la formule à la fin du mois', 'me rétracter du contrat'], stopHello: 'Bonjour Mariko, c’est {n}. Je voudrais {x}.',
    stopWa: 'Confirmer par WhatsApp', stopMail: 'Confirmer par e-mail', portal: 'Voir ou arrêter le paiement mensuel'
  }
};
