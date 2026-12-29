export default {
  code: 'fr', name: 'Français', og: 'fr_FR',
  slugs: { home: '', lessons: 'cours', trip: 'japonais-pour-voyager', exam: 'jlpt', companies: 'entreprises', about: 'a-propos', test: 'test-de-niveau', contact: 'contact', privacy: 'confidentialite' },
  ui: {
    skip: 'Aller au contenu', menu: 'Menu', language: 'Langue', perPerson: 'par personne', newTab: 's’ouvre dans un nouvel onglet',
    nav: { lessons: 'Cours et tarifs', companies: 'Entreprises', about: 'À propos', test: 'Test de niveau' },
    cta: 'Premier cours offert', prices: 'Voir les tarifs',
    sheetGrip: 'Glissez la feuille rouge', sheetName: 'Feuille rouge', sheetOn: 'Les solutions sont cachées', sheetOff: 'Les solutions sont visibles', sheetCover: 'Cacher le rouge', sheetUncover: 'Retirer la feuille',
    source: 'Source', footerPlace: 'Cours en ligne et à Alcossebre, en Espagne', footerMore: 'Autres pages'
  },
  home: {
    title: 'Cours de japonais en ligne avec une professeure native | Mariko Furuya',
    desc: 'Cours de japonais en ligne avec une professeure native, coautrice d’une grammaire de la Fondation du Japon à Madrid. Premier cours offert.',
    h1: 'Cours de japonais avec Mariko Furuya',
    lead: 'Elle est japonaise et coautrice de la grammaire <cite>Marugoto</cite> B1-2, publiée par la Fondation du Japon à Madrid. Elle a enseigné neuf ans dans trois universités de Munich. Les cours ont lieu en ligne.',
    study: {
      q: 'Vous connaissez déjà ce mot. Que lisez-vous ?',
      cells: [['か', 'ka'], ['き', 'ki']], pic: 'kaki', word: 'kaki',
      note: 'Dans beaucoup de manuels japonais, les solutions sont imprimées en rouge. Sous une feuille rouge, le rouge disparaît. C’est ainsi que l’on révise.',
      done: 'Kaki. Vous venez de lire votre premier mot en japonais.', doneCta: 'Le suivant, au premier cours'
    },
    goals: {
      h2: 'Pourquoi voulez-vous apprendre le japonais ?',
      items: [
        ['Pour un voyage au Japon', '6 cours en groupe', '{trip6}', 'trip'],
        ['Pour partir de zéro', 'cours particulier de 60 minutes', '{private}', 'lessons'],
        ['Pour réussir le JLPT', '12 cours en groupe', '{exam12}', 'exam'],
        ['Pour pratiquer à plusieurs', 'groupe de 3 à 6, prix par cours', '{groupPerClass}', 'lessons#group'],
        ['Pour mes enfants, qui ont des racines japonaises', 'groupe chaque semaine, prix par mois', '{kidsMonth}', 'lessons#kids'],
        ['Pour mon travail ou mon entreprise', 'jusqu’à 6 personnes, prix par heure', 'dès {companyFrom}', 'companies']
      ]
    },
    who: {
      h2: 'Votre professeure',
      p: ['Mariko est diplômée en littérature japonaise de l’université Meiji, à Tokyo. À Munich, elle a enseigné le japonais classique à la LMU et le japonais moderne à l’université technique. Elle a aussi donné des cours à l’Office européen des brevets.',
        'En cours, elle parle japonais dès le premier jour. Si un point reste obscur, elle l’explique en français.'],
      link: 'Parcours et publications'
    },
    words: {
      h2: 'Des mots qui ont déjà fait le voyage',
      p: 'Le français et le japonais s’empruntent des mots depuis longtemps. Cachez le rouge avec la feuille, puis comptez ceux que vous reconnaissez.',
      a: 'Du japonais au français', b: 'Du français au japonais',
      rowsA: [['坊主', 'bōzu', 'bonze'], ['津波', 'tsunami', '« vague de port »'], ['絵文字', 'emoji', 'emoji, de « image » et « caractère »']],
      rowsB: [['アンケート', 'ankēto', 'enquête'], ['アトリエ', 'atorie', 'atelier'], ['シュークリーム', 'shūkurīmu', 'chou à la crème']]
    },
    start: {
      h2: 'Comment commencer',
      steps: [['一', 'ichi', 'Vous écrivez à Mariko', 'Indiquez votre objectif, votre niveau et vos horaires.'],
        ['二', 'ni', 'Vous suivez le premier cours', 'Il est en ligne, dure {firstLessonMinutes} minutes et ne coûte rien.'],
        ['三', 'san', 'Vous choisissez la suite', 'Mariko propose un plan. Vous décidez du format.']]
    },
    reviews: { h2: 'Avis d’élèves', p: 'Ils sont publiés sur deux sites de cours particuliers.', line: '{rating} sur 5, {count} avis', link: 'Les lire sur {site}' },
    end: { h2: 'Écrivez à Mariko en français', p: 'Elle parle six langues. Prenez celle que vous préférez.' }
  },
  lessons: {
    title: 'Cours de japonais en ligne : tarifs et formats | Mariko Furuya',
    desc: 'Tarifs des cours de japonais avec Mariko Furuya : particulier, à deux, petit groupe, voyage, JLPT et enfants. Premier cours en ligne offert.',
    h1: 'Cours et tarifs',
    lead: 'Tous les cours peuvent avoir lieu en ligne. Le prix est le même dans toute l’Europe.',
    head: ['Format', 'Ce qui est compris', 'Prix'],
    rows: [
      ['first', 'Premier cours', '{firstLessonMinutes} minutes en ligne pour se rencontrer et situer votre niveau.', 'offert', '', 'contact'],
      ['private', 'Cours particulier', '60 minutes pour vous, en ligne ou à Alcossebre.', '{private}', '10 cours, {pack10}', ''],
      ['pair', 'Cours à deux', '60 minutes avec votre partenaire ou un ami.', '{pair}', 'par personne', ''],
      ['group', 'Petit groupe', '10 cours de 60 minutes. De 3 à 6 personnes du même niveau.', '{group10}', 'par personne', ''],
      ['trip', 'Japonais pour voyager', '6 cours de 60 minutes en petit groupe.', '{trip6}', 'par personne', 'trip'],
      ['exam', 'JLPT', '12 cours de 60 minutes avec des personnes de votre niveau.', '{exam12}', 'par personne', 'exam'],
      ['kids', 'Enfants aux racines japonaises', 'Un cours de 45 minutes par semaine, en petit groupe. Pour les familles qui veulent garder le japonais à la maison.', '{kidsMonth}', 'par mois', ''],
      ['companies', 'Entreprises et écoles', '60 minutes, jusqu’à 6 personnes.', 'dès {companyFrom}', 'par cours', 'companies']
    ],
    method: {
      h2: 'Comment se passe un cours',
      p: ['Vous parlez japonais dès le premier jour. Au besoin, Mariko explique en français.',
        'Elle corrige vos exercices et vos textes. Elle travaille votre prononciation. Pour les jours sans cours, elle conseille des lectures et des applications.',
        'Elle crée ses propres supports et enseigne aussi par le jeu.']
    },
    rules: { h2: 'Changements et annulations', p: ['L’annulation est gratuite jusqu’à 24 heures avant. Après ce délai, vous payez la moitié du cours.'] },
    faq: {
      h2: 'Questions fréquentes',
      items: [
        ['Faut-il savoir lire le japonais avant de commencer ?', 'Non. On part de zéro, y compris pour l’écriture.'],
        ['Que faut-il pour un cours en ligne ?', 'Un ordinateur ou une tablette avec caméra, une connexion internet et un cahier.'],
        ['Avec quel livre travaille-t-on ?', 'Cela dépend de votre niveau et de votre objectif. Mariko connaît la méthode <cite>Marugoto</cite> de l’intérieur. Elle est coautrice de la grammaire japonaise en espagnol qui accompagne le niveau B1-2.'],
        ['Y a-t-il un âge limite ?', 'Non. Ses élèves ont eu entre 12 et 93 ans.']
      ]
    }
  },
  trip: {
    title: 'Japonais pour voyager : cours en ligne en 6 séances | Mariko Furuya',
    desc: 'Cours de japonais en ligne pour votre voyage au Japon : 6 séances en petit groupe avec une professeure native. Commander, demander, lire les panneaux.',
    h1: 'Le japonais pour votre voyage',
    lead: 'Six cours en ligne, en petit groupe. À la fin, vous savez commander au restaurant, demander votre quai et lire les panneaux les plus courants.',
    price: '{trip6} par personne, 6 cours de 60 minutes', alt: 'Possible aussi en cours particulier, à vos dates.',
    phrases: {
      h2: 'Huit phrases qui vous serviront', p: 'Lisez-les une fois. Cachez ensuite le rouge avec la feuille et essayez de les dire.',
      rows: [['すみません', 'sumimasen', 'Excusez-moi. Pour appeler quelqu’un ou demander le passage.'],
        ['これをください', 'kore o kudasai', 'Ceci, s’il vous plaît.'],
        ['おすすめはなんですか', 'osusume wa nan desu ka', 'Que me conseillez-vous ?'],
        ['トイレはどこですか', 'toire wa doko desu ka', 'Où sont les toilettes ?'],
        ['カードはつかえますか', 'kādo wa tsukaemasu ka', 'Peut-on payer par carte ?'],
        ['だいじょうぶです', 'daijōbu desu', 'Ça va, merci. Ce n’est pas la peine.'],
        ['もういちどおねがいします', 'mō ichido onegai shimasu', 'Encore une fois, s’il vous plaît.'],
        ['ごちそうさまでした', 'gochisōsama deshita', 'Merci pour le repas. On le dit en partant.']]
    },
    plan: {
      h2: 'Les six cours',
      items: ['Saluer, se présenter, remercier', 'Lire la carte et commander', 'Trains, quais et directions', 'Magasins, tailles et prix', 'Hôtel, ryokan et sources chaudes', 'Pharmacie, objets trouvés et aide']
    }
  },
  exam: {
    title: 'Préparation au JLPT en ligne, du N5 au N1 | Mariko Furuya',
    desc: 'Préparation au JLPT en ligne avec une professeure native : grammaire, kanji, lecture et écoute. 12 cours en groupe de votre niveau ou cours particuliers.',
    h1: 'Préparer le JLPT',
    lead: 'Le Japanese-Language Proficiency Test est l’examen officiel de japonais le plus connu. Il compte cinq niveaux. Selon la ville, il a lieu en juillet, en décembre ou aux deux dates.',
    price: '{exam12} par personne, 12 cours de 60 minutes', alt: 'La préparation existe aussi en cours particulier.',
    levels: {
      h2: 'Ce que demande chaque niveau', head: ['Niveau', 'Ce que vous comprenez'],
      rows: [['N5', 'Des phrases de base et des textes très courts.'], ['N4', 'Des conversations lentes et des textes simples de la vie quotidienne.'], ['N3', 'Des situations courantes à vitesse presque normale et des titres de presse.'], ['N2', 'Des articles écrits clairement, des conversations et des informations.'], ['N1', 'Des textes complexes, des conférences et des informations à vitesse normale.']],
      after: 'Vous ne connaissez pas le vôtre ?', link: 'Faire le test de niveau'
    },
    work: {
      h2: 'Comment se préparer',
      p: ['L’examen a trois parties : vocabulaire et grammaire, lecture, écoute. Chaque cours travaille les trois avec des exercices du même type.',
        'L’examen n’évalue ni l’oral ni l’écrit. En cours, vous parlez quand même, car vous en aurez besoin après.'],
      link: 'Site officiel du JLPT'
    }
  },
  companies: {
    title: 'Japonais pour les entreprises, en ligne | Mariko Furuya',
    desc: 'Cours de japonais pour entreprises, universités et écoles. Groupes de 6 personnes au plus, en ligne. Expérience à l’Office européen des brevets.',
    h1: 'Le japonais en entreprise',
    lead: 'Des cours pour les équipes qui travaillent avec le Japon. Groupes de six personnes au plus, en ligne, avec des explications en français.',
    price: 'À partir de {companyFrom} par cours de 60 minutes, jusqu’à 6 personnes', cta: 'Demander un devis',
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
    proof: { h2: 'Expérience', p: ['Mariko a enseigné à l’Office européen des brevets et à l’université technique de Munich. Elle explique en français, anglais, allemand ou espagnol.'] },
    schools: { h2: 'Écoles, bibliothèques et associations', p: ['Elle prépare aussi des ateliers d’une séance sur l’écriture et la langue japonaises. Indiquez-lui l’âge du groupe et la date.'] }
  },
  about: {
    title: 'Mariko Furuya, professeure de japonais : parcours et publications',
    desc: 'Mariko Furuya (古屋まり子) : diplômée de l’université Meiji, 15 ans d’expérience, coautrice de Marugoto Gramática B1-2, Fondation du Japon, Madrid.',
    h1: 'Mariko Furuya',
    p: ['Mariko Furuya est japonaise et enseigne sa langue maternelle. Elle est diplômée en littérature japonaise de l’université Meiji, à Tokyo. Elle a ensuite suivi une formation de 420 heures à l’enseignement du japonais aux étrangers.',
      'Elle a 15 ans d’expérience aux Pays-Bas, en Allemagne et en Espagne. À Munich, elle a enseigné neuf ans dans trois universités. C’était le japonais classique à la LMU et le japonais moderne à l’université technique.',
      'Elle parle japonais, espagnol, anglais, français, allemand et néerlandais. Elle connaît le chemin de ses élèves, car elle a appris elle aussi des langues très éloignées de la sienne.',
      'Elle crée ses propres supports et enseigne aussi par le jeu.'],
    works: {
      h2: 'Publications et formation d’enseignants',
      rows: [['2020', 'Codirectrice des actes du 5<sup>e</sup> symposium de l’Association des professeurs de japonais en Espagne (APJE).', 'uab'],
        ['2018', 'Coautrice de <cite>Marugoto Gramática B1-2</cite>, Fondation du Japon, Madrid. En espagnol, à télécharger gratuitement.', 'marugoto'],
        ['2017', 'Autrice de quatre comptes rendus de rencontres de l’APJE, en japonais.', 'apje'],
        ['2014', 'Intervenante au séminaire d’enseignants de la Fondation du Japon à Cologne : critiques de restaurants avec la plateforme Moodle.', 'koeln']]
    },
    taught: { h2: 'Où elle a enseigné', items: ['LMU de Munich', 'Université technique de Munich', 'Volkshochschule de Munich', 'Office européen des brevets', 'International School of Amsterdam', 'British School de La Haye'] }
  },
  test: {
    title: 'Test de niveau de japonais gratuit en 3 minutes | Mariko Furuya',
    desc: 'Test de niveau de japonais en ligne et gratuit : jusqu’à 12 questions, des kana au N2. Sans inscription.',
    h1: 'Quel est votre niveau de japonais ?',
    lead: 'Douze questions au plus, trois minutes. Sans inscription. Le test s’arrête dès qu’il a trouvé votre niveau.',
    start: 'Commencer', q: 'Question {n}', read: 'Comment cela se lit-il ?', gap: 'Que manque-t-il ?', dunno: 'Je ne sais pas', again: 'Refaire le test', send: 'Envoyer le résultat à Mariko', nojs: 'Ce test a besoin de JavaScript. Vous pouvez aussi le faire avec Mariko au premier cours.',
    results: [['Vous partez de zéro', 'Commencez par les sons et les deux syllabaires.', 'lessons'], ['Vous lisez les kana', 'La suite, ce sont les phrases. Le niveau N5 est proche.', 'lessons'], ['Vous êtes autour du N5', 'Un groupe de débutants vous convient.', 'lessons#group'], ['Vous êtes autour du N4', 'Vous pouvez préparer le N4 ou commencer le N3.', 'exam'], ['Vous êtes autour du N3', 'Vous vous débrouillez au quotidien. L’étape suivante est le N2.', 'exam'], ['Vous êtes au N2 ou au-dessus', 'Parler, lire et faire corriger vos textes vous aidera le plus.', 'lessons#private']],
    see: 'Voir le cours', note: 'C’est une première estimation. Le test ne mesure pas l’oral. Mariko le vérifie au premier cours.'
  },
  contact: {
    title: 'Réservez votre premier cours de japonais offert | Mariko Furuya',
    desc: 'Réservez votre premier cours de japonais avec Mariko Furuya : {firstLessonMinutes} minutes en ligne, offertes. Indiquez votre objectif, votre niveau et vos horaires.',
    h1: 'Premier cours offert',
    lead: 'Il dure {firstLessonMinutes} minutes et a lieu en ligne. Dites à Mariko ce que vous cherchez, dans la langue de votre choix.',
    goal: 'Je veux apprendre le japonais', goals: ['pour un voyage', 'à partir de zéro', 'pour le JLPT', 'pour converser', 'pour mes enfants', 'pour mon travail ou mon entreprise', 'pour une autre raison'],
    level: 'Mon niveau', levels: ['aucun', 'je lis les kana', 'N5', 'N4', 'N3', 'N2 ou plus', 'je ne sais pas'],
    when: 'Je suis libre', whens: ['le matin', 'l’après-midi', 'le soir', 'le week-end'],
    name: 'Nom', email: 'E-mail', message: 'Message', optional: 'facultatif',
    consent: 'Mariko utilise ces informations seulement pour vous répondre.', privacy: 'Confidentialité',
    submit: 'Envoyer à Mariko', prepare: 'Préparer le message', required: 'Remplissez ce champ.', badEmail: 'Écrivez une adresse complète, par exemple ana@mail.fr.',
    ready: 'Votre message est prêt', readyP: 'Copiez-le, puis envoyez-le à Mariko depuis son profil Superprof. Elle y répond en une heure en moyenne.', copy: 'Copier le message', copied: 'Copié', open: 'Ouvrir Superprof',
    sent: 'Message envoyé', sentP: 'Mariko vous répondra par e-mail.', failed: 'Le message n’est pas parti. Copiez-le et envoyez-le par e-mail.',
    whatsapp: 'Écrire sur WhatsApp', mail: 'Écrire un e-mail', subject: 'Premier cours de japonais', subjectCompany: 'Japonais en entreprise'
  },
  privacy: {
    title: 'Confidentialité | Mariko Furuya', desc: 'Les données utilisées par ce site.',
    h1: 'Confidentialité',
    items: [['Responsable', 'Mariko Furuya, professeure de japonais, Alcossebre (Castellón, Espagne).'],
      ['Données utilisées', 'Seulement ce que vous écrivez dans le formulaire : nom, e-mail, objectif, niveau, horaires et message. Elles servent à vous répondre et à organiser les cours. Mariko ne les transmet à personne.'],
      ['Durée', 'Le temps de l’échange ou des cours. Elles sont ensuite supprimées, sauf si la loi impose de les garder.'],
      ['Cookies', 'Ce site n’utilise pas de cookies et ne mesure pas vos visites. Les polices et les images viennent du site lui-même.'],
      ['Hébergement', 'Le site est hébergé par GitHub Pages. GitHub peut enregistrer l’adresse IP des visiteurs pour des raisons de sécurité.'],
      ['Vos droits', 'Vous pouvez demander à Mariko de consulter, corriger ou supprimer vos données. Vous pouvez aussi saisir l’autorité espagnole de protection des données (AEPD).']]
  },
  notFound: { title: 'Page introuvable', h1: 'Cette page n’existe pas', kana: 'ありません', romaji: 'arimasen', meaning: 'il n’y en a pas', link: 'Aller à l’accueil' }
};
