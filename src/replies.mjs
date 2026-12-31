/* Messages that Mariko sends to students. Her page "sensei" fills them in.
   {a|b}   a is the familiar form, b the polite one.
   {at}    the lesson in Spanish time, then in the student's time if that is different.
   {go}    the link for the video call, or the promise to send it.
   {ways}  how to pay Mariko, from her own device: payTo is used as soon as she has written it there, pay until then.
   A line with an empty place, such as {sheet}, is left out. */
export const REPLIES = {
  es: {
    hi: 'Hola, {n}:', at: '{when} (hora de España)', local: 'En {tu|su} zona: {x}', link: 'Enlace: {link}', nolink: '{Te|Le} mando el enlace antes de la clase.',
    confirm: '{Tu|Su} clase está reservada:\n{at}\n\nEs online y dura {min} minutos.\n{go}\n\nSi no {puedes|puede} venir, {avísame|avíseme}, por favor.',
    other: 'Gracias por escribirme. A esa hora no puedo. ¿{Te|Le} va bien una de estas?\n\n{list}\n\nSon horas de España.',
    plan: 'Gracias por la clase de hoy. {Te|Le} propongo empezar así:\n{when} y después cada semana a la misma hora.\n\nSon cuatro clases de 60 minutos al mes por {price}. {Puedes|Puede} dejarlo al final de cada mes.\n\n¿{Te|Le} guardo la hora?',
    pay: 'Aquí {puedes|puede} pagar: {what}, {price}.\n{url}\n\nGracias.',
    payTo: 'Estos son los datos para pagar: {what}, {price}.\n\n{ways}\n\nGracias.', bank: 'Transferencia',
    remind: '{Te|Le} recuerdo nuestra clase:\n{at}\n\n{go}',
    price: '{Te|Le} aviso con tiempo de un pequeño cambio de precio.\n\nHasta el {d0} {pagas|paga} {old}, como hasta ahora.\nA partir del {d1}, la clase de 60 minutos cuesta {p1}.\n\nGracias por aprender conmigo.',
    same: 'En la web están los precios para alumnos nuevos. Para {ti|usted} no cambia nada.\n{Sigues|Sigue} pagando {old} por clase.\n\nSi algún día cambia {tu|su} precio, {te|le} aviso con tiempo.',
    review: '¿Me {escribes|escribe} dos o tres frases sobre nuestras clases? Ayudan a quien busca profesora.\n\nLo más útil es contar con qué nivel {empezaste|empezó} y qué {puedes|puede} hacer ahora.\n\n{url}',
    gift: 'Si {buscas|busca} un regalo, tengo tarjetas para clases de japonés. Una clase cuesta {one} y un mes, {oneMonth}. Son los precios para alumnos nuevos. {Te|Le} mando la tarjeta en PDF, con el nombre de la persona en japonés.\n\n{url}',
    group: 'Empieza un grupo de {tu|su} nivel:\n{at}\n\nDespués nos vemos cada semana a la misma hora. Son cuatro clases online de 60 minutos al mes, por {price} por persona. {Puedes|Puede} dejarlo al final de cada mes.\n\n¿{Te|Le} apunto?',
    quote: 'Gracias por {tu|su} consulta. {Te|Le} propongo {count} clases online de 60 minutos, para un máximo de 6 personas.\n\nCada clase cuesta {each}. En total son {price}.\n\nPreparo las clases según lo que {necesitáis|necesitan}. Las fechas las elegimos juntos.\n\nTodo en una página: {sheet}\n\n¿{Os|Les} va bien así?'
  },
  ca: {
    hi: 'Hola, {n}:', at: '{when} (hora d’Espanya)', local: 'En la {teua|seua} zona: {x}', link: 'Enllaç: {link}', nolink: '{T’envie|Li envie} l’enllaç abans de la classe.',
    confirm: 'La {teua|seua} classe està reservada:\n{at}\n\nÉs en línia i dura {min} minuts.\n{go}\n\nSi no {pots|pot} vindre, {avisa’m|avise’m}, per favor.',
    other: 'Gràcies per escriure’m. A eixa hora no puc. {Et|Li} va bé alguna d’estes?\n\n{list}\n\nSón hores d’Espanya.',
    plan: 'Gràcies per la classe de hui. {Et|Li} propose començar així:\n{when} i després cada setmana a la mateixa hora.\n\nSón quatre classes de 60 minuts al mes per {price}. {Pots|Pot} deixar-ho al final de cada mes.\n\n{Et|Li} guarde l’hora?',
    pay: 'Ací {pots|pot} pagar: {what}, {price}.\n{url}\n\nGràcies.',
    payTo: 'Estes són les dades per a pagar: {what}, {price}.\n\n{ways}\n\nGràcies.', bank: 'Transferència',
    remind: '{Et|Li} recorde la nostra classe:\n{at}\n\n{go}',
    price: '{T’avise|L’avise} amb temps d’un xicotet canvi de preu.\n\nFins al {d0} {pagues|paga} {old}, com fins ara.\nA partir del {d1}, la classe de 60 minuts costa {p1}.\n\nGràcies per aprendre amb mi.',
    same: 'En la web estan els preus per a alumnes nous. Per a {tu|vosté} no canvia res.\n{Continues|Continua} pagant {old} per classe.\n\nSi algun dia canvia el {teu|seu} preu, {t’avisaré|l’avisaré} amb temps.',
    review: '{M’escrius|M’escriu} dos o tres frases sobre les nostres classes? Ajuden a qui busca professora.\n\nEl més útil és dir amb quin nivell {vas|va} començar i què {pots|pot} fer ara.\n\n{url}',
    gift: 'Si {busques|busca} un regal, tinc targetes per a classes de japonès. Una classe costa {one} i un mes, {oneMonth}. Són els preus per a alumnes nous. {T’envie|Li envie} la targeta en PDF, amb el nom de la persona en japonès.\n\n{url}',
    group: 'Comença un grup del {teu|seu} nivell:\n{at}\n\nDesprés ens veiem cada setmana a la mateixa hora. Són quatre classes en línia de 60 minuts al mes, per {price} per persona. {Pots|Pot} deixar-ho al final de cada mes.\n\n{T’apunte|L’apunte}?',
    quote: 'Gràcies per la {teua|seua} consulta. {Et|Li} propose {count} classes en línia de 60 minuts, per a un màxim de 6 persones.\n\nCada classe costa {each}. En total són {price}.\n\nPrepare les classes segons el que {necessiteu|necessiten}. Les dates les triem junts.\n\nTot en una pàgina: {sheet}\n\n{Us|Els} va bé així?'
  },
  en: {
    hi: 'Hello {n},', at: '{when} (time in Spain)', local: 'In your time zone: {x}', link: 'Link: {link}', nolink: 'I will send you the link before the lesson.',
    confirm: 'Your lesson is booked:\n{at}\n\nIt is online and lasts {min} minutes.\n{go}\n\nIf you cannot come, please let me know.',
    other: 'Thank you for writing. I am not free at that time. Would one of these suit you?\n\n{list}\n\nThese are times in Spain.',
    plan: 'Thank you for today’s lesson. I suggest that we start like this:\n{when}, then every week at the same time.\n\nThat is four 60-minute lessons a month for {price}. You can stop at the end of any month.\n\nShall I keep this time for you?',
    pay: 'You can pay here: {what}, {price}.\n{url}\n\nThank you.',
    payTo: 'Here are the payment details for: {what}, {price}.\n\n{ways}\n\nThank you.', bank: 'Bank transfer',
    remind: 'A reminder of our lesson:\n{at}\n\n{go}',
    price: 'I would like to tell you in good time about a small change in the price.\n\nUntil {d0} you pay {old}, as before.\nFrom {d1}, a 60-minute lesson costs {p1}.\n\nThank you for learning with me.',
    same: 'The website shows the prices for new students. Nothing changes for you.\nYou still pay {old} per lesson.\n\nIf your price changes one day, I will tell you in good time.',
    review: 'Could you write two or three sentences about our lessons? They help people who are looking for a teacher.\n\nIt helps most to say what level you started at and what you can do now.\n\n{url}',
    gift: 'If you are looking for a present, I have gift cards for Japanese lessons. One lesson costs {one}, one month {oneMonth}. These are the prices for new students. I send the card as a PDF, with the person’s name in Japanese.\n\n{url}',
    group: 'A group at your level is starting:\n{at}\n\nAfter that, we meet every week at the same time. That is four 60-minute online lessons a month for {price} per person. You can stop at the end of any month.\n\nWould you like to join?',
    quote: 'Thank you for your enquiry. I suggest {count} online lessons of 60 minutes, for up to 6 people.\n\nOne lesson costs {each}. The total is {price}.\n\nI prepare the lessons around what you need. We choose the dates together.\n\nEverything on one page: {sheet}\n\nDoes this work for you?'
  },
  de: {
    hi: '{Hallo|Guten Tag} {n},', at: '{when} (spanische Zeit)', local: 'In {deiner|Ihrer} Zeitzone: {x}', link: 'Link: {link}', nolink: 'Den Link schicke ich {dir|Ihnen} vor der Stunde.',
    confirm: '{deine|Ihre} Stunde ist gebucht:\n{at}\n\nSie findet online statt und dauert {min} Minuten.\n{go}\n\nWenn {du nicht kannst, sag|Sie nicht können, sagen Sie} mir bitte Bescheid.',
    other: 'danke für {deine|Ihre} Nachricht. Zu dieser Zeit kann ich leider nicht. Passt {dir|Ihnen} einer dieser Termine?\n\n{list}\n\nDas sind spanische Uhrzeiten.',
    plan: 'danke für die Stunde heute. Mein Vorschlag für den Anfang:\n{when}, danach jede Woche zur selben Zeit.\n\nDas sind vier Termine mit 60 Minuten im Monat für {price}. {Du kannst|Sie können} zu jedem Monatsende aufhören.\n\nSoll ich {dir|Ihnen} die Zeit freihalten?',
    pay: 'hier {kannst du|können Sie} bezahlen: {what}, {price}.\n{url}\n\nVielen Dank!',
    payTo: 'hier sind die Zahlungsdaten: {what}, {price}.\n\n{ways}\n\nVielen Dank!', bank: 'Überweisung',
    remind: 'eine kurze Erinnerung an unsere Stunde:\n{at}\n\n{go}',
    price: 'ich möchte {dir|Ihnen} rechtzeitig sagen, dass sich der Preis ein wenig ändert.\n\nBis zum {d0} {zahlst du|zahlen Sie} wie bisher {old}.\nAb dem {d1} kostet eine Stunde mit 60 Minuten {p1}.\n\nDanke, dass {du bei mir lernst|Sie bei mir lernen}.',
    same: 'auf der Website stehen die Preise für neue Schülerinnen und Schüler. Für {dich|Sie} ändert sich nichts.\n{Du zahlst|Sie zahlen} weiterhin {old} pro Stunde.\n\nWenn sich {dein|Ihr} Preis einmal ändert, sage ich {dir|Ihnen} rechtzeitig Bescheid.',
    review: '{schreibst du|schreiben Sie} mir zwei oder drei Sätze über unseren Unterricht? Sie helfen Menschen, die eine Lehrerin suchen.\n\nAm meisten hilft es, wenn {du schreibst, auf welchem Niveau du angefangen hast und was du jetzt kannst|Sie schreiben, auf welchem Niveau Sie angefangen haben und was Sie jetzt können}.\n\n{url}',
    gift: 'falls {du|Sie} ein Geschenk {suchst|suchen}: Ich habe Gutscheine für Japanischunterricht. Eine Stunde kostet {one}, ein Monat {oneMonth}. Das sind die Preise für neue Schülerinnen und Schüler. Den Gutschein schicke ich als PDF, mit dem Namen der Person auf Japanisch.\n\n{url}',
    group: 'es gibt jetzt eine Gruppe auf {deinem|Ihrem} Niveau. Sie beginnt so:\n{at}\n\nDanach treffen wir uns jede Woche zur selben Zeit. Das sind vier Online-Termine mit 60 Minuten im Monat für {price} pro Person. {Du kannst|Sie können} zu jedem Monatsende aufhören.\n\n{Möchtest du|Möchten Sie} mitmachen?',
    quote: 'vielen Dank für {deine|Ihre} Anfrage. Ich schlage {count} Online-Termine mit je 60 Minuten vor, für bis zu 6 Personen.\n\nEin Termin kostet {each}. Zusammen sind das {price}.\n\nDen Inhalt richte ich nach {eurem|Ihrem} Bedarf. Die Termine wählen wir gemeinsam.\n\nAlles auf einer Seite: {sheet}\n\nPasst das für {euch|Sie}?'
  },
  fr: {
    hi: 'Bonjour {n},', at: '{when} (heure d’Espagne)', local: 'Dans {ton|votre} fuseau horaire : {x}', link: 'Lien : {link}', nolink: 'Je {t’envoie|vous envoie} le lien avant le cours.',
    confirm: '{Ton|Votre} cours est réservé :\n{at}\n\nIl a lieu en ligne et dure {min} minutes.\n{go}\n\nSi {tu ne peux pas venir, préviens-moi, s’il te plaît|vous ne pouvez pas venir, prévenez-moi, s’il vous plaît}.',
    other: 'Merci pour {ton|votre} message. Je ne suis pas libre à cette heure-là. Est-ce que l’une de ces heures {te|vous} convient ?\n\n{list}\n\nCe sont des heures d’Espagne.',
    plan: 'Merci pour le cours d’aujourd’hui. Je {te|vous} propose de commencer ainsi :\n{when}, puis chaque semaine à la même heure.\n\nCe sont quatre cours de 60 minutes par mois pour {price}. {Tu peux|Vous pouvez} arrêter à la fin de chaque mois.\n\nEst-ce que je {te|vous} garde cette heure ?',
    pay: '{Tu peux|Vous pouvez} payer ici : {what}, {price}.\n{url}\n\nMerci.',
    payTo: 'Voici les coordonnées pour le paiement : {what}, {price}.\n\n{ways}\n\nMerci.', bank: 'Virement',
    remind: 'Un rappel pour notre cours :\n{at}\n\n{go}',
    price: 'Je {te|vous} préviens à l’avance d’un petit changement de prix.\n\nJusqu’au {d0}, {tu paies|vous payez} {old}, comme avant.\nÀ partir du {d1}, le cours de 60 minutes coûte {p1}.\n\nMerci d’apprendre avec moi.',
    same: 'Le site indique les tarifs pour les nouveaux élèves. Pour {toi|vous}, rien ne change.\n{Tu paies|Vous payez} toujours {old} par cours.\n\nSi {ton|votre} tarif change un jour, je {te|vous} préviendrai à l’avance.',
    review: '{Peux-tu|Pouvez-vous} m’écrire deux ou trois phrases sur nos cours ? Elles aident les personnes qui cherchent une professeure.\n\nLe plus utile est de dire à quel niveau {tu as|vous avez} commencé et ce que {tu sais|vous savez} faire maintenant.\n\n{url}',
    gift: 'Si {tu cherches|vous cherchez} un cadeau, j’ai des cartes pour des cours de japonais. Un cours coûte {one}, un mois {oneMonth}. Ce sont les tarifs pour les nouveaux élèves. J’envoie la carte en PDF, avec le prénom de la personne en japonais.\n\n{url}',
    group: 'Un groupe de {ton|votre} niveau commence :\n{at}\n\nEnsuite, nous nous retrouvons chaque semaine à la même heure. Ce sont quatre cours en ligne de 60 minutes par mois pour {price} par personne. {Tu peux|Vous pouvez} arrêter à la fin de chaque mois.\n\n{Est-ce que tu veux|Souhaitez-vous} participer ?',
    quote: 'Merci pour {ta|votre} demande. Je {te|vous} propose {count} cours en ligne de 60 minutes, pour 6 personnes au maximum.\n\nUn cours coûte {each}. Le total est de {price}.\n\nJe prépare les cours selon vos besoins. Nous choisissons les dates ensemble.\n\nTout sur une page : {sheet}\n\nEst-ce que cela vous convient ?'
  },
  nl: {
    hi: '{Hallo|Beste} {n},', at: '{when} (tijd in Spanje)', local: 'In {jouw|uw} tijdzone: {x}', link: 'Link: {link}', nolink: 'De link stuur ik {je|u} voor de les.',
    confirm: '{Je|Uw} les is geboekt:\n{at}\n\nDe les is online en duurt {min} minuten.\n{go}\n\nLaat het me even weten als {je niet kunt|u niet kunt}.',
    other: 'Bedankt voor {je|uw} bericht. Op dat tijdstip kan ik niet. Past een van deze tijden?\n\n{list}\n\nDit zijn tijden in Spanje.',
    plan: 'Bedankt voor de les van vandaag. Mijn voorstel om te beginnen:\n{when}, daarna elke week op hetzelfde tijdstip.\n\nDat zijn vier lessen van 60 minuten per maand voor {price}. {Je|U} kunt aan het eind van elke maand stoppen.\n\nZal ik deze tijd voor {je|u} vrijhouden?',
    pay: 'Hier {kun je|kunt u} betalen: {what}, {price}.\n{url}\n\nDank {je|u} wel.',
    payTo: 'Hier zijn de betaalgegevens: {what}, {price}.\n\n{ways}\n\nDank {je|u} wel.', bank: 'Overschrijving',
    remind: 'Een herinnering aan onze les:\n{at}\n\n{go}',
    price: 'Ik laat {je|u} op tijd weten dat de prijs een klein beetje verandert.\n\nTot en met {d0} {betaal je|betaalt u} {old}, zoals nu.\nVanaf {d1} kost een les van 60 minuten {p1}.\n\nBedankt dat {je|u} bij mij leert.',
    same: 'Op de website staan de prijzen voor nieuwe leerlingen. Voor {jou|u} verandert er niets.\n{Je|U} betaalt nog steeds {old} per les.\n\nAls {je|uw} prijs ooit verandert, laat ik het {je|u} op tijd weten.',
    review: '{Wil je|Wilt u} twee of drie zinnen over onze lessen schrijven? Dat helpt mensen die een docent zoeken.\n\nHet nuttigst is om te vertellen op welk niveau {je|u} begon en wat {je|u} nu kunt.\n\n{url}',
    gift: '{Zoek je|Zoekt u} nog een cadeau? Ik heb cadeaubonnen voor Japanse les. Een les kost {one}, een maand {oneMonth}. Dat zijn de prijzen voor nieuwe leerlingen. Ik stuur de bon als pdf, met de naam in het Japans.\n\n{url}',
    group: 'Er begint een groep op {jouw|uw} niveau:\n{at}\n\nDaarna zien we elkaar elke week op hetzelfde tijdstip. Dat zijn vier online lessen van 60 minuten per maand voor {price} per persoon. {Je|U} kunt aan het eind van elke maand stoppen.\n\n{Wil je|Wilt u} meedoen?',
    quote: 'Bedankt voor {je|uw} aanvraag. Ik stel {count} online lessen van 60 minuten voor, voor maximaal 6 personen.\n\nEén les kost {each}. In totaal is dat {price}.\n\nIk stem de lessen af op wat {jullie nodig hebben|u nodig hebt}. De data kiezen we samen.\n\nAlles op één pagina: {sheet}\n\nIs dat goed zo?'
  },
  ja: {
    hi: '{n}様', at: '{when}（スペイン時間）', local: 'お住まいの地域の時刻：{x}', link: 'リンク：{link}', nolink: 'リンクはレッスンの前にお送りします。', bye: '古屋まり子',
    confirm: 'レッスンのご予約が確定しました。\n{at}\n\nオンラインで{min}分です。\n{go}\n\nご都合が悪くなった場合は、お知らせください。',
    other: 'ご連絡ありがとうございます。その時間は都合がつきません。次のいずれかはいかがでしょうか。\n\n{list}\n\nスペイン時間です。',
    plan: '今日はありがとうございました。次のように始めてはいかがでしょうか。\n{when}、その後は毎週同じ時間です。\n\n60分のレッスンが月4回で{price}です。月末でおやめになれます。\n\nこの時間を取っておきましょうか。',
    pay: 'こちらからお支払いいただけます。{what}、{price}です。\n{url}\n\nよろしくお願いいたします。',
    payTo: 'お支払い先をお知らせします。{what}、{price}です。\n\n{ways}\n\nよろしくお願いいたします。', bank: '銀行振込',
    remind: '次のレッスンのお知らせです。\n{at}\n\n{go}',
    price: 'レッスン料を少しだけ上げることにいたしました。早めにお知らせします。\n\n{d0}までは、今までどおり1回{old}です。\n{d1}から、60分のレッスンは{p1}になります。\n\nいつもありがとうございます。',
    same: 'サイトの料金は、新しく始める方の料金です。今の料金は変わりません。\n今までどおり、1回{old}です。\n\n料金を変えるときは、早めにお知らせします。',
    review: 'レッスンの感想を2、3文書いていただけませんか。先生を探している方の参考になります。\n\n始めたときのレベルと、今できるようになったことを書いていただけると助かります。\n\n{url}',
    gift: '贈り物をお探しでしたら、レッスンのギフト券があります。1回{one}、1か月{oneMonth}です。新しく始める方の料金です。お名前を日本語で入れて、PDFでお送りします。\n\n{url}',
    group: '同じくらいのレベルのグループを始めます。初回は次の日時です。\n{at}\n\nその後は毎週同じ時間です。オンラインで月4回、1回60分、料金はお一人月{price}です。月末でおやめになれます。\n\n参加をご希望でしょうか。',
    quote: 'お問い合わせありがとうございます。次の内容をご提案します。\nオンライン研修、1回60分、全{count}回、6名まで\n\n1回{each}、合計{price}です。\n\n内容はご要望に合わせて準備します。日程はご相談のうえ決めます。\n\n1枚にまとめた資料です。{sheet}\n\nいかがでしょうか。'
  },
  it: {
    hi: 'Ciao {n},', at: '{when} (ora della Spagna)', local: 'Nel tuo fuso orario: {x}', link: 'Link: {link}', nolink: 'Ti mando il link prima della lezione.',
    confirm: 'la tua lezione è prenotata:\n{at}\n\nÈ online e dura {min} minuti.\n{go}\n\nSe non puoi venire, avvisami, per favore.',
    other: 'grazie per il messaggio. A quell’ora non posso. Ti va bene uno di questi orari?\n\n{list}\n\nSono orari della Spagna.',
    plan: 'grazie per la lezione di oggi. Ti propongo di cominciare così:\n{when}, poi ogni settimana alla stessa ora.\n\nSono quattro lezioni di 60 minuti al mese per {price}. Puoi smettere alla fine di ogni mese.\n\nTi tengo l’orario?',
    pay: 'qui puoi pagare: {what}, {price}.\n{url}\n\nGrazie.',
    payTo: 'ecco i dati per il pagamento: {what}, {price}.\n\n{ways}\n\nGrazie.', bank: 'Bonifico', remind: 'ti ricordo la nostra lezione:\n{at}\n\n{go}',
    group: 'sta per iniziare un gruppo del tuo livello:\n{at}\n\nPoi ci vediamo ogni settimana alla stessa ora. Sono quattro lezioni online di 60 minuti al mese per {price} a persona. Puoi smettere alla fine di ogni mese.\n\nVuoi partecipare?'
  },
  pt: {
    hi: 'Olá, {n},', at: '{when} (hora de Espanha)', local: 'No seu fuso horário: {x}', link: 'Ligação: {link}', nolink: 'Envio-lhe a ligação antes da aula.',
    confirm: 'A sua aula está marcada:\n{at}\n\nÉ online e dura {min} minutos.\n{go}\n\nSe não puder vir, avise-me, por favor.',
    other: 'Obrigada pela mensagem. A essa hora não posso. Convém-lhe alguma destas?\n\n{list}\n\nSão horas de Espanha.',
    plan: 'Obrigada pela aula de hoje. Proponho começar assim:\n{when} e depois todas as semanas à mesma hora.\n\nSão quatro aulas de 60 minutos por mês, por {price}. Pode parar no fim de cada mês.\n\nGuardo-lhe a hora?',
    pay: 'Pode pagar aqui: {what}, {price}.\n{url}\n\nObrigada.',
    payTo: 'Aqui estão os dados para o pagamento: {what}, {price}.\n\n{ways}\n\nObrigada.', bank: 'Transferência', remind: 'Um lembrete da nossa aula:\n{at}\n\n{go}',
    group: 'Vai começar um grupo do seu nível:\n{at}\n\nDepois encontramo-nos todas as semanas à mesma hora. São quatro aulas online de 60 minutos por mês, por {price} por pessoa. Pode parar no fim de cada mês.\n\nQuer participar?'
  },
  pl: {
    hi: 'Dzień dobry, {n}!', at: '{when} (czas hiszpański)', local: 'W twojej strefie czasowej: {x}', link: 'Link: {link}', nolink: 'Link wyślę przed lekcją.',
    confirm: 'Twoja lekcja jest zarezerwowana:\n{at}\n\nOdbędzie się online i potrwa {min} minut.\n{go}\n\nJeśli nie możesz przyjść, daj mi znać.',
    other: 'Dziękuję za wiadomość. O tej godzinie nie mogę. Czy pasuje ci któryś z tych terminów?\n\n{list}\n\nTo czas hiszpański.',
    plan: 'Dziękuję za dzisiejszą lekcję. Proponuję zacząć tak:\n{when}, a potem co tydzień o tej samej godzinie.\n\nTo cztery lekcje po 60 minut w miesiącu za {price}. Możesz zrezygnować na koniec każdego miesiąca.\n\nZarezerwować ci tę godzinę?',
    pay: 'Tutaj możesz zapłacić: {what}, {price}.\n{url}\n\nDziękuję!',
    payTo: 'Oto dane do płatności: {what}, {price}.\n\n{ways}\n\nDziękuję!', bank: 'Przelew', remind: 'Przypominam o naszej lekcji:\n{at}\n\n{go}',
    group: 'Zaczyna się grupa na twoim poziomie:\n{at}\n\nPotem spotykamy się co tydzień o tej samej godzinie. To cztery lekcje online po 60 minut w miesiącu za {price} od osoby. Możesz zrezygnować na koniec każdego miesiąca.\n\nChcesz dołączyć?'
  },
  ro: {
    hi: 'Bună, {n}!', at: '{when} (ora Spaniei)', local: 'În fusul tău orar: {x}', link: 'Link: {link}', nolink: 'Îți trimit linkul înainte de lecție.',
    confirm: 'Lecția ta este rezervată:\n{at}\n\nEste online și durează {min} de minute.\n{go}\n\nDacă nu poți veni, anunță-mă, te rog.',
    other: 'Mulțumesc pentru mesaj. La ora aceea nu pot. Ți se potrivește una dintre acestea?\n\n{list}\n\nSunt ore din Spania.',
    plan: 'Mulțumesc pentru lecția de azi. Îți propun să începem așa:\n{when}, apoi în fiecare săptămână la aceeași oră.\n\nSunt patru lecții de 60 de minute pe lună, la {price}. Poți renunța la sfârșitul fiecărei luni.\n\nÎți păstrez ora?',
    pay: 'Poți plăti aici: {what}, {price}.\n{url}\n\nMulțumesc!',
    payTo: 'Iată datele pentru plată: {what}, {price}.\n\n{ways}\n\nMulțumesc!', bank: 'Transfer bancar', remind: 'Îți amintesc de lecția noastră:\n{at}\n\n{go}',
    group: 'Începe un grup de nivelul tău:\n{at}\n\nApoi ne vedem în fiecare săptămână la aceeași oră. Sunt patru lecții online de 60 de minute pe lună, la {price} de persoană. Poți renunța la sfârșitul fiecărei luni.\n\nVrei să participi?'
  },
  cs: {
    hi: 'Dobrý den, {n},', at: '{when} (španělský čas)', local: 'Ve vašem časovém pásmu: {x}', link: 'Odkaz: {link}', nolink: 'Odkaz vám pošlu před lekcí.',
    confirm: 'vaše lekce je rezervovaná:\n{at}\n\nKoná se online a trvá {min} minut.\n{go}\n\nPokud nemůžete, dejte mi prosím vědět.',
    other: 'děkuji za zprávu. V tu dobu nemohu. Vyhovuje vám některý z těchto časů?\n\n{list}\n\nJde o španělský čas.',
    plan: 'děkuji za dnešní lekci. Navrhuji začít takto:\n{when}, potom každý týden ve stejnou dobu.\n\nJsou to čtyři lekce po 60 minutách měsíčně za {price}. Skončit můžete na konci každého měsíce.\n\nMám vám ten čas rezervovat?',
    pay: 'zaplatit můžete zde: {what}, {price}.\n{url}\n\nDěkuji.',
    payTo: 'zde jsou údaje k platbě: {what}, {price}.\n\n{ways}\n\nDěkuji.', bank: 'Převod', remind: 'připomínám naši lekci:\n{at}\n\n{go}',
    group: 'začíná skupina na vaší úrovni:\n{at}\n\nPotom se vidíme každý týden ve stejnou dobu. Jsou to čtyři online lekce po 60 minutách měsíčně za {price} na osobu. Skončit můžete na konci každého měsíce.\n\nChcete se přidat?'
  },
  hu: {
    hi: 'Szia, {n}!', at: '{when} (spanyolországi idő)', local: 'A te időzónádban: {x}', link: 'Link: {link}', nolink: 'A linket az óra előtt elküldöm.',
    confirm: 'Az órád le van foglalva:\n{at}\n\nOnline lesz, és {min} percig tart.\n{go}\n\nHa nem tudsz jönni, kérlek, szólj.',
    other: 'Köszönöm az üzenetet. Akkor sajnos nem érek rá. Jó neked valamelyik ezek közül?\n\n{list}\n\nEzek spanyolországi időpontok.',
    plan: 'Köszönöm a mai órát. Azt javaslom, kezdjük így:\n{when}, utána minden héten ugyanebben az időben.\n\nEz havi négy 60 perces óra, az ára {price}. Minden hónap végén abbahagyhatod.\n\nFenntartsam neked ezt az időpontot?',
    pay: 'Itt tudsz fizetni: {what}, {price}.\n{url}\n\nKöszönöm!',
    payTo: 'Itt vannak a fizetési adatok: {what}, {price}.\n\n{ways}\n\nKöszönöm!', bank: 'Átutalás', remind: 'Emlékeztető a következő óránkra:\n{at}\n\n{go}',
    group: 'Indul egy csoport a te szinteden:\n{at}\n\nUtána minden héten ugyanebben az időben találkozunk. Ez havi négy 60 perces online óra, az ára fejenként {price}. Minden hónap végén abbahagyhatod.\n\nSzeretnél csatlakozni?'
  },
  sv: {
    hi: 'Hej {n}!', at: '{when} (spansk tid)', local: 'I din tidszon: {x}', link: 'Länk: {link}', nolink: 'Jag skickar länken före lektionen.',
    confirm: 'Din lektion är bokad:\n{at}\n\nDen är online och tar {min} minuter.\n{go}\n\nHör av dig om du inte kan komma.',
    other: 'Tack för ditt meddelande. Jag kan tyvärr inte då. Passar någon av de här tiderna?\n\n{list}\n\nTiderna är i spansk tid.',
    plan: 'Tack för lektionen i dag. Jag föreslår att vi börjar så här:\n{when}, sedan varje vecka vid samma tid.\n\nDet blir fyra lektioner på 60 minuter i månaden för {price}. Du kan sluta i slutet av varje månad.\n\nSka jag spara tiden åt dig?',
    pay: 'Här kan du betala: {what}, {price}.\n{url}\n\nTack!',
    payTo: 'Här är betalningsuppgifterna: {what}, {price}.\n\n{ways}\n\nTack!', bank: 'Banköverföring', remind: 'En påminnelse om vår lektion:\n{at}\n\n{go}',
    group: 'Nu börjar en grupp på din nivå:\n{at}\n\nSedan ses vi varje vecka vid samma tid. Det blir fyra onlinelektioner på 60 minuter i månaden för {price} per person. Du kan sluta i slutet av varje månad.\n\nVill du vara med?'
  },
  da: {
    hi: 'Hej {n}', at: '{when} (spansk tid)', local: 'I din tidszone: {x}', link: 'Link: {link}', nolink: 'Jeg sender linket før lektionen.',
    confirm: 'Din lektion er booket:\n{at}\n\nDen er online og varer {min} minutter.\n{go}\n\nGiv mig besked, hvis du ikke kan.',
    other: 'Tak for din besked. På det tidspunkt kan jeg desværre ikke. Passer et af disse?\n\n{list}\n\nDet er spansk tid.',
    plan: 'Tak for lektionen i dag. Jeg foreslår, at vi begynder sådan:\n{when}, derefter hver uge på samme tid.\n\nDet er fire lektioner på 60 minutter om måneden for {price}. Du kan stoppe ved udgangen af hver måned.\n\nSkal jeg holde tiden til dig?',
    pay: 'Her kan du betale: {what}, {price}.\n{url}\n\nTak!',
    payTo: 'Her er betalingsoplysningerne: {what}, {price}.\n\n{ways}\n\nTak!', bank: 'Bankoverførsel', remind: 'En påmindelse om vores lektion:\n{at}\n\n{go}',
    group: 'Nu begynder et hold på dit niveau:\n{at}\n\nDerefter mødes vi hver uge på samme tid. Det er fire onlinelektioner på 60 minutter om måneden for {price} pr. person. Du kan stoppe ved udgangen af hver måned.\n\nVil du være med?'
  },
  nb: {
    hi: 'Hei, {n}!', at: '{when} (spansk tid)', local: 'I din tidssone: {x}', link: 'Lenke: {link}', nolink: 'Jeg sender lenken før timen.',
    confirm: 'Timen din er bestilt:\n{at}\n\nDen er på nett og varer i {min} minutter.\n{go}\n\nGi meg beskjed hvis du ikke kan.',
    other: 'Takk for meldingen. Da kan jeg dessverre ikke. Passer et av disse tidspunktene?\n\n{list}\n\nDet er spansk tid.',
    plan: 'Takk for timen i dag. Jeg foreslår at vi begynner slik:\n{when}, deretter hver uke til samme tid.\n\nDet er fire timer på 60 minutter i måneden for {price}. Du kan slutte ved slutten av hver måned.\n\nSkal jeg holde av tiden til deg?',
    pay: 'Her kan du betale: {what}, {price}.\n{url}\n\nTakk!',
    payTo: 'Her er betalingsopplysningene: {what}, {price}.\n\n{ways}\n\nTakk!', bank: 'Bankoverføring', remind: 'En påminnelse om timen vår:\n{at}\n\n{go}',
    group: 'Nå begynner en gruppe på ditt nivå:\n{at}\n\nDeretter møtes vi hver uke til samme tid. Det er fire timer på nett på 60 minutter i måneden for {price} per person. Du kan slutte ved slutten av hver måned.\n\nVil du være med?'
  },
  fi: {
    hi: 'Hei {n}!', at: '{when} (Espanjan aikaa)', local: 'Omassa aikavyöhykkeessäsi: {x}', link: 'Linkki: {link}', nolink: 'Lähetän linkin ennen tuntia.',
    confirm: 'Tuntisi on varattu:\n{at}\n\nTunti pidetään verkossa ja kestää {min} minuuttia.\n{go}\n\nIlmoitathan, jos et pääse.',
    other: 'Kiitos viestistäsi. Silloin en valitettavasti pääse. Sopisiko jokin näistä?\n\n{list}\n\nAjat ovat Espanjan aikaa.',
    plan: 'Kiitos tämänpäiväisestä tunnista. Ehdotan, että aloitamme näin:\n{when}, sen jälkeen joka viikko samaan aikaan.\n\nSe on neljä 60 minuutin tuntia kuukaudessa, hinta {price}. Voit lopettaa jokaisen kuun lopussa.\n\nVaraanko ajan sinulle?',
    pay: 'Voit maksaa tässä: {what}, {price}.\n{url}\n\nKiitos!',
    payTo: 'Tässä ovat maksutiedot: {what}, {price}.\n\n{ways}\n\nKiitos!', bank: 'Tilisiirto', remind: 'Muistutus tunnistamme:\n{at}\n\n{go}',
    group: 'Sinun tasosi ryhmä alkaa:\n{at}\n\nSen jälkeen tapaamme joka viikko samaan aikaan. Se on neljä 60 minuutin verkkotuntia kuukaudessa, hinta {price} henkilöltä. Voit lopettaa jokaisen kuun lopussa.\n\nHaluatko mukaan?'
  },
  el: {
    hi: 'Γεια σας, {n},', at: '{when} (ώρα Ισπανίας)', local: 'Στη δική σας ζώνη ώρας: {x}', link: 'Σύνδεσμος: {link}', nolink: 'Θα σας στείλω τον σύνδεσμο πριν από το μάθημα.',
    confirm: 'Το μάθημά σας έκλεισε:\n{at}\n\nΓίνεται online και διαρκεί {min} λεπτά.\n{go}\n\nΑν δεν μπορείτε, ενημερώστε με, παρακαλώ.',
    other: 'Ευχαριστώ για το μήνυμα. Εκείνη την ώρα δεν μπορώ. Σας βολεύει κάποια από αυτές;\n\n{list}\n\nΕίναι ώρες Ισπανίας.',
    plan: 'Ευχαριστώ για το σημερινό μάθημα. Προτείνω να ξεκινήσουμε έτσι:\n{when} και μετά κάθε εβδομάδα την ίδια ώρα.\n\nΕίναι τέσσερα μαθήματα των 60 λεπτών τον μήνα για {price}. Μπορείτε να σταματήσετε στο τέλος κάθε μήνα.\n\nΝα σας κρατήσω την ώρα;',
    pay: 'Εδώ μπορείτε να πληρώσετε: {what}, {price}.\n{url}\n\nΕυχαριστώ.',
    payTo: 'Αυτά είναι τα στοιχεία για την πληρωμή: {what}, {price}.\n\n{ways}\n\nΕυχαριστώ.', bank: 'Τραπεζικό έμβασμα', remind: 'Μια υπενθύμιση για το μάθημά μας:\n{at}\n\n{go}',
    group: 'Ξεκινά μια ομάδα στο επίπεδό σας:\n{at}\n\nΜετά βρισκόμαστε κάθε εβδομάδα την ίδια ώρα. Είναι τέσσερα online μαθήματα των 60 λεπτών τον μήνα για {price} ανά άτομο. Μπορείτε να σταματήσετε στο τέλος κάθε μήνα.\n\nΘέλετε να συμμετάσχετε;'
  },
  uk: {
    hi: 'Вітаю, {n}!', at: '{when} (час Іспанії)', local: 'У вашому часовому поясі: {x}', link: 'Посилання: {link}', nolink: 'Посилання я надішлю перед уроком.',
    confirm: 'Ваш урок заброньовано:\n{at}\n\nВін онлайн і триває {min} хвилин.\n{go}\n\nЯкщо не зможете прийти, напишіть мені, будь ласка.',
    other: 'Дякую за повідомлення. У цей час я не можу. Чи підійде вам один із цих варіантів?\n\n{list}\n\nЦе час Іспанії.',
    plan: 'Дякую за сьогоднішній урок. Пропоную почати так:\n{when}, а потім щотижня в той самий час.\n\nЦе чотири уроки по 60 хвилин на місяць за {price}. Можна зупинитися наприкінці будь-якого місяця.\n\nЗалишити цей час за вами?',
    pay: 'Тут можна оплатити: {what}, {price}.\n{url}\n\nДякую!',
    payTo: 'Ось реквізити для оплати: {what}, {price}.\n\n{ways}\n\nДякую!', bank: 'Банківський переказ', remind: 'Нагадую про наш урок:\n{at}\n\n{go}',
    group: 'Починається група вашого рівня:\n{at}\n\nПотім ми зустрічаємося щотижня в той самий час. Це чотири онлайн-уроки по 60 хвилин на місяць за {price} з особи. Можна зупинитися наприкінці будь-якого місяця.\n\nХочете приєднатися?'
  },
  ru: {
    hi: 'Здравствуйте, {n}!', at: '{when} (время Испании)', local: 'В вашем часовом поясе: {x}', link: 'Ссылка: {link}', nolink: 'Ссылку я пришлю перед уроком.',
    confirm: 'Ваш урок забронирован:\n{at}\n\nОн проходит онлайн и длится {min} минут.\n{go}\n\nЕсли не сможете прийти, напишите мне, пожалуйста.',
    other: 'Спасибо за сообщение. В это время я не могу. Подойдёт ли вам один из этих вариантов?\n\n{list}\n\nЭто время Испании.',
    plan: 'Спасибо за сегодняшний урок. Предлагаю начать так:\n{when}, а потом каждую неделю в то же время.\n\nЭто четыре урока по 60 минут в месяц за {price}. Можно остановиться в конце любого месяца.\n\nОставить это время за вами?',
    pay: 'Здесь можно оплатить: {what}, {price}.\n{url}\n\nСпасибо!',
    payTo: 'Вот реквизиты для оплаты: {what}, {price}.\n\n{ways}\n\nСпасибо!', bank: 'Банковский перевод', remind: 'Напоминаю о нашем уроке:\n{at}\n\n{go}',
    group: 'Начинается группа вашего уровня:\n{at}\n\nПотом мы встречаемся каждую неделю в то же время. Это четыре онлайн-урока по 60 минут в месяц за {price} с человека. Можно остановиться в конце любого месяца.\n\nХотите присоединиться?'
  }
};
