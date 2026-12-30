/* Messages that Mariko sends to students. Her page "sensei" fills them in.
   {a|b}   a is the familiar form, b the polite one.
   {at}    the lesson in Spanish time, then in the student's time if that is different.
   {go}    the link for the video call, or the promise to send it.
   A line with an empty place, such as {d2}, is left out. */
export const REPLIES = {
  es: {
    hi: 'Hola, {n}:', at: '{when} (hora de España)', local: 'En {tu|su} zona: {x}', link: 'Enlace: {link}', nolink: '{Te|Le} mando el enlace antes de la clase.',
    confirm: '{Tu|Su} clase de japonés está reservada:\n{at}\n\nEs online y dura {min} minutos.\n{go}\n\nSi no {puedes|puede} venir, {avísame|avíseme}, por favor.',
    other: 'Gracias por escribirme. A esa hora no puedo. ¿{Te|Le} va bien una de estas?\n\n{list}\n\nSon horas de España.',
    plan: 'Gracias por la clase de hoy. {Te|Le} propongo empezar así:\n{when} y después cada semana a la misma hora.\n\nSon cuatro clases de 60 minutos al mes por {price}. {Puedes|Puede} dejarlo al final de cada mes.\n\n¿{Te|Le} guardo la hora?',
    pay: 'Aquí {puedes|puede} pagar: {what}, {price}.\n{url}\n\nGracias.',
    remind: '{Te|Le} recuerdo nuestra clase:\n{at}\n\n{go}',
    price: 'Hace años que no cambio el precio de {tus|sus} clases. Ahora tengo que subirlo y quiero {avisarte|avisarle} con tiempo.\n\nHasta el {d0} {pagas|paga} {old}, como hasta ahora.\nA partir del {d1}, la clase de 60 minutos cuesta {p1}.\nA partir del {d2} cuesta {p2}, como para los alumnos nuevos.\n\nSi no {te|le} salen las cuentas, {escríbeme|escríbame}. En pareja o en grupo se paga menos.\n\nGracias por aprender conmigo.',
    review: '¿Me {escribes|escribe} dos o tres frases sobre nuestras clases? Ayudan a quien busca profesora.\n\nLo más útil es contar con qué nivel {empezaste|empezó} y qué {puedes|puede} hacer ahora.\n\n{url}',
    gift: 'Si {buscas|busca} un regalo, tengo tarjetas para clases de japonés. Una clase cuesta {one} y un mes, {oneMonth}. {Te|Le} mando la tarjeta en PDF, con el nombre de la persona en japonés.\n\n{url}'
  },
  ca: {
    hi: 'Hola, {n}:', at: '{when} (hora d’Espanya)', local: 'En la {teua|seua} zona: {x}', link: 'Enllaç: {link}', nolink: '{T’envie|Li envie} l’enllaç abans de la classe.',
    confirm: 'La {teua|seua} classe de japonès està reservada:\n{at}\n\nÉs en línia i dura {min} minuts.\n{go}\n\nSi no {pots|pot} vindre, {avisa’m|avise’m}, per favor.',
    other: 'Gràcies per escriure’m. A eixa hora no puc. {Et|Li} va bé alguna d’estes?\n\n{list}\n\nSón hores d’Espanya.',
    plan: 'Gràcies per la classe de hui. {Et|Li} propose començar així:\n{when} i després cada setmana a la mateixa hora.\n\nSón quatre classes de 60 minuts al mes per {price}. {Pots|Pot} deixar-ho al final de cada mes.\n\n{Et|Li} guarde l’hora?',
    pay: 'Ací {pots|pot} pagar: {what}, {price}.\n{url}\n\nGràcies.',
    remind: '{Et|Li} recorde la nostra classe:\n{at}\n\n{go}',
    price: 'Fa anys que no canvie el preu de les {teues|seues} classes. Ara l’he d’apujar i {et|li} vull avisar amb temps.\n\nFins al {d0} {pagues|paga} {old}, com fins ara.\nA partir del {d1}, la classe de 60 minuts costa {p1}.\nA partir del {d2} costa {p2}, com per als alumnes nous.\n\nSi no {et|li} va bé, {escriu-me|escriga’m}. En parella o en grup es paga menys.\n\nGràcies per aprendre amb mi.',
    review: '{M’escrius|M’escriu} dos o tres frases sobre les nostres classes? Ajuden a qui busca professora.\n\nEl més útil és dir amb quin nivell {vas|va} començar i què {pots|pot} fer ara.\n\n{url}',
    gift: 'Si {busques|busca} un regal, tinc targetes per a classes de japonès. Una classe costa {one} i un mes, {oneMonth}. {T’envie|Li envie} la targeta en PDF, amb el nom de la persona en japonès.\n\n{url}'
  },
  en: {
    hi: 'Hello {n},', at: '{when} (time in Spain)', local: 'In your time zone: {x}', link: 'Link: {link}', nolink: 'I will send you the link before the lesson.',
    confirm: 'Your Japanese lesson is booked:\n{at}\n\nIt is online and lasts {min} minutes.\n{go}\n\nIf you cannot come, please let me know.',
    other: 'Thank you for writing. I am not free at that time. Would one of these suit you?\n\n{list}\n\nThese are times in Spain.',
    plan: 'Thank you for today’s lesson. I suggest that we start like this:\n{when}, then every week at the same time.\n\nThat is four 60-minute lessons a month for {price}. You can stop at the end of any month.\n\nShall I keep this time for you?',
    pay: 'You can pay here: {what}, {price}.\n{url}\n\nThank you.',
    remind: 'A reminder of our lesson:\n{at}\n\n{go}',
    price: 'I have not changed the price of your lessons for years. Now I have to raise it, and I want to tell you in good time.\n\nUntil {d0} you pay {old}, as before.\nFrom {d1}, a 60-minute lesson costs {p1}.\nFrom {d2} it costs {p2}, the same as for new students.\n\nIf this is difficult for you, please write to me. Lessons for two or in a group cost less per person.\n\nThank you for learning with me.',
    review: 'Could you write two or three sentences about our lessons? They help people who are looking for a teacher.\n\nIt helps most to say what level you started at and what you can do now.\n\n{url}',
    gift: 'If you are looking for a present, I have gift cards for Japanese lessons. One lesson costs {one}, one month {oneMonth}. I send the card as a PDF, with the person’s name in Japanese.\n\n{url}'
  },
  de: {
    hi: '{Hallo|Guten Tag} {n},', at: '{when} (spanische Zeit)', local: 'In {deiner|Ihrer} Zeitzone: {x}', link: 'Link: {link}', nolink: 'Den Link schicke ich {dir|Ihnen} vor der Stunde.',
    confirm: '{deine|Ihre} Japanischstunde ist gebucht:\n{at}\n\nSie findet online statt und dauert {min} Minuten.\n{go}\n\nWenn {du nicht kannst, sag|Sie nicht können, sagen Sie} mir bitte Bescheid.',
    other: 'danke für {deine|Ihre} Nachricht. Zu dieser Zeit kann ich leider nicht. Passt {dir|Ihnen} einer dieser Termine?\n\n{list}\n\nDas sind spanische Uhrzeiten.',
    plan: 'danke für die Stunde heute. Mein Vorschlag für den Anfang:\n{when}, danach jede Woche zur selben Zeit.\n\nDas sind vier Termine mit 60 Minuten im Monat für {price}. {Du kannst|Sie können} zu jedem Monatsende aufhören.\n\nSoll ich {dir|Ihnen} die Zeit freihalten?',
    pay: 'hier {kannst du|können Sie} bezahlen: {what}, {price}.\n{url}\n\nVielen Dank!',
    remind: 'eine kurze Erinnerung an unsere Stunde:\n{at}\n\n{go}',
    price: 'seit Jahren habe ich den Preis {deiner|Ihrer} Stunden nicht geändert. Jetzt muss ich ihn erhöhen und möchte {dir|Ihnen} das rechtzeitig sagen.\n\nBis zum {d0} {zahlst du|zahlen Sie} wie bisher {old}.\nAb dem {d1} kostet eine Stunde mit 60 Minuten {p1}.\nAb dem {d2} kostet sie {p2}, wie für neue Schülerinnen und Schüler.\n\nWenn das schwierig für {dich ist, schreib|Sie ist, schreiben Sie} mir bitte. Zu zweit oder in einer Gruppe wird es günstiger.\n\nDanke, dass {du bei mir lernst|Sie bei mir lernen}.',
    review: '{schreibst du|schreiben Sie} mir zwei oder drei Sätze über unseren Unterricht? Sie helfen Menschen, die eine Lehrerin suchen.\n\nAm meisten hilft es, wenn {du schreibst, auf welchem Niveau du angefangen hast und was du jetzt kannst|Sie schreiben, auf welchem Niveau Sie angefangen haben und was Sie jetzt können}.\n\n{url}',
    gift: 'falls {du|Sie} ein Geschenk {suchst|suchen}: Ich habe Gutscheine für Japanischunterricht. Eine Stunde kostet {one}, ein Monat {oneMonth}. Den Gutschein schicke ich als PDF, mit dem Namen der Person auf Japanisch.\n\n{url}'
  },
  fr: {
    hi: 'Bonjour {n},', at: '{when} (heure d’Espagne)', local: 'Dans {ton|votre} fuseau horaire : {x}', link: 'Lien : {link}', nolink: 'Je {t’envoie|vous envoie} le lien avant le cours.',
    confirm: '{Ton|Votre} cours de japonais est réservé :\n{at}\n\nIl a lieu en ligne et dure {min} minutes.\n{go}\n\nSi {tu ne peux pas venir, préviens-moi, s’il te plaît|vous ne pouvez pas venir, prévenez-moi, s’il vous plaît}.',
    other: 'Merci pour {ton|votre} message. Je ne suis pas libre à cette heure-là. Est-ce que l’une de ces heures {te|vous} convient ?\n\n{list}\n\nCe sont des heures d’Espagne.',
    plan: 'Merci pour le cours d’aujourd’hui. Je {te|vous} propose de commencer ainsi :\n{when}, puis chaque semaine à la même heure.\n\nCe sont quatre cours de 60 minutes par mois pour {price}. {Tu peux|Vous pouvez} arrêter à la fin de chaque mois.\n\nEst-ce que je {te|vous} garde cette heure ?',
    pay: '{Tu peux|Vous pouvez} payer ici : {what}, {price}.\n{url}\n\nMerci.',
    remind: 'Un rappel pour notre cours :\n{at}\n\n{go}',
    price: 'Je n’ai pas changé le prix de {tes|vos} cours depuis des années. Je dois maintenant l’augmenter et je préfère {te|vous} prévenir à l’avance.\n\nJusqu’au {d0}, {tu paies|vous payez} {old}, comme avant.\nÀ partir du {d1}, le cours de 60 minutes coûte {p1}.\nÀ partir du {d2}, il coûte {p2}, comme pour les nouveaux élèves.\n\nSi c’est difficile pour {toi, écris-moi|vous, écrivez-moi}. À deux ou en groupe, on paie moins.\n\nMerci d’apprendre avec moi.',
    review: '{Peux-tu|Pouvez-vous} m’écrire deux ou trois phrases sur nos cours ? Elles aident les personnes qui cherchent une professeure.\n\nLe plus utile est de dire à quel niveau {tu as|vous avez} commencé et ce que {tu sais|vous savez} faire maintenant.\n\n{url}',
    gift: 'Si {tu cherches|vous cherchez} un cadeau, j’ai des cartes pour des cours de japonais. Un cours coûte {one}, un mois {oneMonth}. J’envoie la carte en PDF, avec le prénom de la personne en japonais.\n\n{url}'
  },
  nl: {
    hi: '{Hallo|Beste} {n},', at: '{when} (tijd in Spanje)', local: 'In {jouw|uw} tijdzone: {x}', link: 'Link: {link}', nolink: 'De link stuur ik {je|u} voor de les.',
    confirm: '{Je|Uw} Japanse les is geboekt:\n{at}\n\nDe les is online en duurt {min} minuten.\n{go}\n\nLaat het me even weten als {je niet kunt|u niet kunt}.',
    other: 'Bedankt voor {je|uw} bericht. Op dat tijdstip kan ik niet. Past een van deze tijden?\n\n{list}\n\nDit zijn tijden in Spanje.',
    plan: 'Bedankt voor de les van vandaag. Mijn voorstel om te beginnen:\n{when}, daarna elke week op hetzelfde tijdstip.\n\nDat zijn vier lessen van 60 minuten per maand voor {price}. {Je|U} kunt aan het eind van elke maand stoppen.\n\nZal ik deze tijd voor {je|u} vrijhouden?',
    pay: 'Hier {kun je|kunt u} betalen: {what}, {price}.\n{url}\n\nDank {je|u} wel.',
    remind: 'Een herinnering aan onze les:\n{at}\n\n{go}',
    price: 'De prijs van {je|uw} lessen is al jaren hetzelfde. Nu moet ik hem verhogen en dat wil ik {je|u} op tijd laten weten.\n\nTot en met {d0} {betaal je|betaalt u} {old}, zoals nu.\nVanaf {d1} kost een les van 60 minuten {p1}.\nVanaf {d2} kost een les {p2}, net als voor nieuwe leerlingen.\n\nIs dat lastig? Schrijf me dan. Met z’n tweeën of in een groep is het goedkoper.\n\nBedankt dat {je|u} bij mij leert.',
    review: '{Wil je|Wilt u} twee of drie zinnen over onze lessen schrijven? Dat helpt mensen die een docent zoeken.\n\nHet nuttigst is om te vertellen op welk niveau {je|u} begon en wat {je|u} nu kunt.\n\n{url}',
    gift: '{Zoek je|Zoekt u} nog een cadeau? Ik heb cadeaubonnen voor Japanse les. Een les kost {one}, een maand {oneMonth}. Ik stuur de bon als pdf, met de naam in het Japans.\n\n{url}'
  },
  ja: {
    hi: '{n}様', at: '{when}（スペイン時間）', local: 'お住まいの地域の時刻：{x}', link: 'リンク：{link}', nolink: 'リンクはレッスンの前にお送りします。', bye: '古屋まり子',
    confirm: 'レッスンのご予約が確定しました。\n{at}\n\nオンラインで{min}分です。\n{go}\n\nご都合が悪くなった場合は、お知らせください。',
    other: 'ご連絡ありがとうございます。その時間は都合がつきません。次のいずれかはいかがでしょうか。\n\n{list}\n\nスペイン時間です。',
    plan: '今日はありがとうございました。次のように始めてはいかがでしょうか。\n{when}、その後は毎週同じ時間です。\n\n60分のレッスンが月4回で{price}です。月末でおやめになれます。\n\nこの時間を取っておきましょうか。',
    pay: 'こちらからお支払いいただけます。{what}、{price}です。\n{url}\n\nよろしくお願いいたします。',
    remind: '次のレッスンのお知らせです。\n{at}\n\n{go}',
    price: '何年もレッスン料を変えずにきましたが、このたび上げることにいたしました。早めにお知らせします。\n\n{d0}までは、今までどおり1回{old}です。\n{d1}から、60分のレッスンは{p1}になります。\n{d2}からは{p2}になります。新しい生徒さんと同じ料金です。\n\nご負担が大きい場合は、ご相談ください。2名やグループなら、1名あたりの料金は下がります。\n\nいつもありがとうございます。',
    review: 'レッスンの感想を2、3文書いていただけませんか。先生を探している方の参考になります。\n\n始めたときのレベルと、今できるようになったことを書いていただけると助かります。\n\n{url}',
    gift: '贈り物をお探しでしたら、レッスンのギフト券があります。1回{one}、1か月{oneMonth}です。お名前を日本語で入れて、PDFでお送りします。\n\n{url}'
  },
  it: {
    hi: 'Ciao {n},', at: '{when} (ora della Spagna)', local: 'Nel tuo fuso orario: {x}', link: 'Link: {link}', nolink: 'Ti mando il link prima della lezione.',
    confirm: 'la tua lezione di giapponese è prenotata:\n{at}\n\nÈ online e dura {min} minuti.\n{go}\n\nSe non puoi venire, avvisami, per favore.',
    other: 'grazie per il messaggio. A quell’ora non posso. Ti va bene uno di questi orari?\n\n{list}\n\nSono orari della Spagna.',
    plan: 'grazie per la lezione di oggi. Ti propongo di cominciare così:\n{when}, poi ogni settimana alla stessa ora.\n\nSono quattro lezioni di 60 minuti al mese per {price}. Puoi smettere alla fine di ogni mese.\n\nTi tengo l’orario?',
    pay: 'qui puoi pagare: {what}, {price}.\n{url}\n\nGrazie.', remind: 'ti ricordo la nostra lezione:\n{at}\n\n{go}'
  },
  pt: {
    hi: 'Olá, {n},', at: '{when} (hora de Espanha)', local: 'No seu fuso horário: {x}', link: 'Ligação: {link}', nolink: 'Envio-lhe a ligação antes da aula.',
    confirm: 'A sua aula de japonês está marcada:\n{at}\n\nÉ online e dura {min} minutos.\n{go}\n\nSe não puder vir, avise-me, por favor.',
    other: 'Obrigada pela mensagem. A essa hora não posso. Convém-lhe alguma destas?\n\n{list}\n\nSão horas de Espanha.',
    plan: 'Obrigada pela aula de hoje. Proponho começar assim:\n{when} e depois todas as semanas à mesma hora.\n\nSão quatro aulas de 60 minutos por mês, por {price}. Pode parar no fim de cada mês.\n\nGuardo-lhe a hora?',
    pay: 'Pode pagar aqui: {what}, {price}.\n{url}\n\nObrigada.', remind: 'Um lembrete da nossa aula:\n{at}\n\n{go}'
  },
  pl: {
    hi: 'Dzień dobry, {n}!', at: '{when} (czas hiszpański)', local: 'W twojej strefie czasowej: {x}', link: 'Link: {link}', nolink: 'Link wyślę przed lekcją.',
    confirm: 'Twoja lekcja japońskiego jest zarezerwowana:\n{at}\n\nOdbędzie się online i potrwa {min} minut.\n{go}\n\nJeśli nie możesz przyjść, daj mi znać.',
    other: 'Dziękuję za wiadomość. O tej godzinie nie mogę. Czy pasuje ci któryś z tych terminów?\n\n{list}\n\nTo czas hiszpański.',
    plan: 'Dziękuję za dzisiejszą lekcję. Proponuję zacząć tak:\n{when}, a potem co tydzień o tej samej godzinie.\n\nTo cztery lekcje po 60 minut w miesiącu za {price}. Możesz zrezygnować na koniec każdego miesiąca.\n\nZarezerwować ci tę godzinę?',
    pay: 'Tutaj możesz zapłacić: {what}, {price}.\n{url}\n\nDziękuję!', remind: 'Przypominam o naszej lekcji:\n{at}\n\n{go}'
  },
  ro: {
    hi: 'Bună, {n}!', at: '{when} (ora Spaniei)', local: 'În fusul tău orar: {x}', link: 'Link: {link}', nolink: 'Îți trimit linkul înainte de lecție.',
    confirm: 'Lecția ta de japoneză este rezervată:\n{at}\n\nEste online și durează {min} de minute.\n{go}\n\nDacă nu poți veni, anunță-mă, te rog.',
    other: 'Mulțumesc pentru mesaj. La ora aceea nu pot. Ți se potrivește una dintre acestea?\n\n{list}\n\nSunt ore din Spania.',
    plan: 'Mulțumesc pentru lecția de azi. Îți propun să începem așa:\n{when}, apoi în fiecare săptămână la aceeași oră.\n\nSunt patru lecții de 60 de minute pe lună, la {price}. Poți renunța la sfârșitul fiecărei luni.\n\nÎți păstrez ora?',
    pay: 'Poți plăti aici: {what}, {price}.\n{url}\n\nMulțumesc!', remind: 'Îți amintesc de lecția noastră:\n{at}\n\n{go}'
  },
  cs: {
    hi: 'Dobrý den, {n},', at: '{when} (španělský čas)', local: 'Ve vašem časovém pásmu: {x}', link: 'Odkaz: {link}', nolink: 'Odkaz vám pošlu před lekcí.',
    confirm: 'vaše lekce japonštiny je rezervovaná:\n{at}\n\nKoná se online a trvá {min} minut.\n{go}\n\nPokud nemůžete, dejte mi prosím vědět.',
    other: 'děkuji za zprávu. V tu dobu nemohu. Vyhovuje vám některý z těchto časů?\n\n{list}\n\nJde o španělský čas.',
    plan: 'děkuji za dnešní lekci. Navrhuji začít takto:\n{when}, potom každý týden ve stejnou dobu.\n\nJsou to čtyři lekce po 60 minutách měsíčně za {price}. Skončit můžete na konci každého měsíce.\n\nMám vám ten čas rezervovat?',
    pay: 'zaplatit můžete zde: {what}, {price}.\n{url}\n\nDěkuji.', remind: 'připomínám naši lekci:\n{at}\n\n{go}'
  },
  hu: {
    hi: 'Szia, {n}!', at: '{when} (spanyolországi idő)', local: 'A te időzónádban: {x}', link: 'Link: {link}', nolink: 'A linket az óra előtt elküldöm.',
    confirm: 'A japánórád le van foglalva:\n{at}\n\nOnline lesz, és {min} percig tart.\n{go}\n\nHa nem tudsz jönni, kérlek, szólj.',
    other: 'Köszönöm az üzenetet. Akkor sajnos nem érek rá. Jó neked valamelyik ezek közül?\n\n{list}\n\nEzek spanyolországi időpontok.',
    plan: 'Köszönöm a mai órát. Azt javaslom, kezdjük így:\n{when}, utána minden héten ugyanebben az időben.\n\nEz havi négy 60 perces óra, az ára {price}. Minden hónap végén abbahagyhatod.\n\nFenntartsam neked ezt az időpontot?',
    pay: 'Itt tudsz fizetni: {what}, {price}.\n{url}\n\nKöszönöm!', remind: 'Emlékeztető a következő óránkra:\n{at}\n\n{go}'
  },
  sv: {
    hi: 'Hej {n}!', at: '{when} (spansk tid)', local: 'I din tidszon: {x}', link: 'Länk: {link}', nolink: 'Jag skickar länken före lektionen.',
    confirm: 'Din lektion i japanska är bokad:\n{at}\n\nDen är online och tar {min} minuter.\n{go}\n\nHör av dig om du inte kan komma.',
    other: 'Tack för ditt meddelande. Jag kan tyvärr inte då. Passar någon av de här tiderna?\n\n{list}\n\nTiderna är i spansk tid.',
    plan: 'Tack för lektionen i dag. Jag föreslår att vi börjar så här:\n{when}, sedan varje vecka vid samma tid.\n\nDet blir fyra lektioner på 60 minuter i månaden för {price}. Du kan sluta i slutet av varje månad.\n\nSka jag spara tiden åt dig?',
    pay: 'Här kan du betala: {what}, {price}.\n{url}\n\nTack!', remind: 'En påminnelse om vår lektion:\n{at}\n\n{go}'
  },
  da: {
    hi: 'Hej {n}', at: '{when} (spansk tid)', local: 'I din tidszone: {x}', link: 'Link: {link}', nolink: 'Jeg sender linket før lektionen.',
    confirm: 'Din lektion i japansk er booket:\n{at}\n\nDen er online og varer {min} minutter.\n{go}\n\nGiv mig besked, hvis du ikke kan.',
    other: 'Tak for din besked. På det tidspunkt kan jeg desværre ikke. Passer et af disse?\n\n{list}\n\nDet er spansk tid.',
    plan: 'Tak for lektionen i dag. Jeg foreslår, at vi begynder sådan:\n{when}, derefter hver uge på samme tid.\n\nDet er fire lektioner på 60 minutter om måneden for {price}. Du kan stoppe ved udgangen af hver måned.\n\nSkal jeg holde tiden til dig?',
    pay: 'Her kan du betale: {what}, {price}.\n{url}\n\nTak!', remind: 'En påmindelse om vores lektion:\n{at}\n\n{go}'
  },
  nb: {
    hi: 'Hei, {n}!', at: '{when} (spansk tid)', local: 'I din tidssone: {x}', link: 'Lenke: {link}', nolink: 'Jeg sender lenken før timen.',
    confirm: 'Japansktimen din er bestilt:\n{at}\n\nDen er på nett og varer i {min} minutter.\n{go}\n\nGi meg beskjed hvis du ikke kan.',
    other: 'Takk for meldingen. Da kan jeg dessverre ikke. Passer et av disse tidspunktene?\n\n{list}\n\nDet er spansk tid.',
    plan: 'Takk for timen i dag. Jeg foreslår at vi begynner slik:\n{when}, deretter hver uke til samme tid.\n\nDet er fire timer på 60 minutter i måneden for {price}. Du kan slutte ved slutten av hver måned.\n\nSkal jeg holde av tiden til deg?',
    pay: 'Her kan du betale: {what}, {price}.\n{url}\n\nTakk!', remind: 'En påminnelse om timen vår:\n{at}\n\n{go}'
  },
  fi: {
    hi: 'Hei {n}!', at: '{when} (Espanjan aikaa)', local: 'Omassa aikavyöhykkeessäsi: {x}', link: 'Linkki: {link}', nolink: 'Lähetän linkin ennen tuntia.',
    confirm: 'Japanin tuntisi on varattu:\n{at}\n\nTunti pidetään verkossa ja kestää {min} minuuttia.\n{go}\n\nIlmoitathan, jos et pääse.',
    other: 'Kiitos viestistäsi. Silloin en valitettavasti pääse. Sopisiko jokin näistä?\n\n{list}\n\nAjat ovat Espanjan aikaa.',
    plan: 'Kiitos tämänpäiväisestä tunnista. Ehdotan, että aloitamme näin:\n{when}, sen jälkeen joka viikko samaan aikaan.\n\nSe on neljä 60 minuutin tuntia kuukaudessa, hinta {price}. Voit lopettaa jokaisen kuun lopussa.\n\nVaraanko ajan sinulle?',
    pay: 'Voit maksaa tässä: {what}, {price}.\n{url}\n\nKiitos!', remind: 'Muistutus tunnistamme:\n{at}\n\n{go}'
  },
  el: {
    hi: 'Γεια σας, {n},', at: '{when} (ώρα Ισπανίας)', local: 'Στη δική σας ζώνη ώρας: {x}', link: 'Σύνδεσμος: {link}', nolink: 'Θα σας στείλω τον σύνδεσμο πριν από το μάθημα.',
    confirm: 'Το μάθημα ιαπωνικών έκλεισε:\n{at}\n\nΓίνεται online και διαρκεί {min} λεπτά.\n{go}\n\nΑν δεν μπορείτε, ενημερώστε με, παρακαλώ.',
    other: 'Ευχαριστώ για το μήνυμα. Εκείνη την ώρα δεν μπορώ. Σας βολεύει κάποια από αυτές;\n\n{list}\n\nΕίναι ώρες Ισπανίας.',
    plan: 'Ευχαριστώ για το σημερινό μάθημα. Προτείνω να ξεκινήσουμε έτσι:\n{when} και μετά κάθε εβδομάδα την ίδια ώρα.\n\nΕίναι τέσσερα μαθήματα των 60 λεπτών τον μήνα για {price}. Μπορείτε να σταματήσετε στο τέλος κάθε μήνα.\n\nΝα σας κρατήσω την ώρα;',
    pay: 'Εδώ μπορείτε να πληρώσετε: {what}, {price}.\n{url}\n\nΕυχαριστώ.', remind: 'Μια υπενθύμιση για το μάθημά μας:\n{at}\n\n{go}'
  },
  uk: {
    hi: 'Вітаю, {n}!', at: '{when} (час Іспанії)', local: 'У вашому часовому поясі: {x}', link: 'Посилання: {link}', nolink: 'Посилання я надішлю перед уроком.',
    confirm: 'Ваш урок японської заброньовано:\n{at}\n\nВін онлайн і триває {min} хвилин.\n{go}\n\nЯкщо не зможете прийти, напишіть мені, будь ласка.',
    other: 'Дякую за повідомлення. У цей час я не можу. Чи підійде вам один із цих варіантів?\n\n{list}\n\nЦе час Іспанії.',
    plan: 'Дякую за сьогоднішній урок. Пропоную почати так:\n{when}, а потім щотижня в той самий час.\n\nЦе чотири уроки по 60 хвилин на місяць за {price}. Можна зупинитися наприкінці будь-якого місяця.\n\nЗалишити цей час за вами?',
    pay: 'Тут можна оплатити: {what}, {price}.\n{url}\n\nДякую!', remind: 'Нагадую про наш урок:\n{at}\n\n{go}'
  },
  ru: {
    hi: 'Здравствуйте, {n}!', at: '{when} (время Испании)', local: 'В вашем часовом поясе: {x}', link: 'Ссылка: {link}', nolink: 'Ссылку я пришлю перед уроком.',
    confirm: 'Ваш урок японского забронирован:\n{at}\n\nОн проходит онлайн и длится {min} минут.\n{go}\n\nЕсли не сможете прийти, напишите мне, пожалуйста.',
    other: 'Спасибо за сообщение. В это время я не могу. Подойдёт ли вам один из этих вариантов?\n\n{list}\n\nЭто время Испании.',
    plan: 'Спасибо за сегодняшний урок. Предлагаю начать так:\n{when}, а потом каждую неделю в то же время.\n\nЭто четыре урока по 60 минут в месяц за {price}. Можно остановиться в конце любого месяца.\n\nОставить это время за вами?',
    pay: 'Здесь можно оплатить: {what}, {price}.\n{url}\n\nСпасибо!', remind: 'Напоминаю о нашем уроке:\n{at}\n\n{go}'
  }
};
