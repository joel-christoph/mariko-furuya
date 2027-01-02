export default {
  code: 'pl', name: 'Polski', og: 'pl_PL', compact: true,
  slugs: { home: '', mini: 'mini-lekcja', kana: 'tabela-hiragana-katakana', contact: 'kontakt', privacy: 'prywatnosc', pay: 'platnosc' },
  ui: {
    skip: 'Przejdź do treści', menu: 'Menu', language: 'Język', newTab: 'otwiera się w nowej karcie', more: 'Więcej stron', source: 'Źródło',
    place: 'Online na całym świecie, stacjonarnie po uzgodnieniu', here: 'Ta strona po polsku', size: 'Wielkość tekstu', smaller: 'Mniejszy tekst', larger: 'Większy tekst', dark: 'Tryb ciemny', light: 'Tryb jasny',
    nav: { 'home#prices': 'Ceny', mini: 'Minilekcja', 'home#me': 'O mnie', kana: 'Hiragana' },
    cta: 'Pierwsza lekcja gratis', ctaLong: 'Zarezerwuj {firstLessonMinutes} minut gratis', tryMini: 'Wypróbuj 5-minutową lekcję', speaks: 'Uczę po angielsku, hiszpańsku, francusku, niemiecku, niderlandzku i japońsku.',
    sheetGrip: 'Przesuń czerwoną folię', sheetName: 'Czerwona folia', sheetOn: 'Rozwiązania są zakryte', sheetOff: 'Rozwiązania są widoczne', sheetCover: 'Zakryj czerwone', sheetUncover: 'Zdejmij folię',
    listen: 'Posłuchaj', voice: 'To automatyczny głos twojego urządzenia.', noVoice: 'Twoje urządzenie nie ma japońskiego głosu. Na pierwszej lekcji usłyszysz mnie.'
  },
  foot: { kana: 'Tabela hiragany i katakany', mini: 'Minilekcja', contact: 'Kontakt', privacy: 'Prywatność', pay: 'Płatność za lekcje' },
  home: {
    title: 'Lekcje japońskiego online z rodowitą Japonką | Mariko Furuya',
    desc: 'Lekcje japońskiego online z Japonką, współautorką gramatyki wydanej przez Fundację Japońską w Madrycie. Dla jednej lub dwóch osób. Pierwsza lekcja gratis.',
    h1: 'Mów po japońsku od pierwszej lekcji',
    lead: 'Jestem Mariko, nauczycielka z Japonii z ponad 15-letnim doświadczeniem. Napisz mi, co chcesz powiedzieć po japońsku, a przećwiczymy to razem. Objaśniam po angielsku, hiszpańsku, francusku, niemiecku lub niderlandzku.',
    after: 'Jedna lekcja kosztuje {one}. Cztery lekcje w miesiącu kosztują {oneMonth}.', afterLink: 'Ceny dla dwóch osób i dla grup',
    proof: ['{rating} na 5 w {count} opiniach uczniów', 'Współautorka <cite>Marugoto Gramática B1-2</cite>, Fundacja Japońska, Madryt'],
    study: {
      q: 'Znasz już to słowo. Co tu jest napisane?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'W Japonii wiele podręczników ma rozwiązania wydrukowane na czerwono. Pod czerwoną folią czerwony kolor znika. Tak powtarza się materiał.',
      done: 'Emoji. To twoje pierwsze słowo przeczytane po japońsku.', doneCta: 'Przejdź do minilekcji'
    },
    goals: {
      h2: 'Dlaczego chcesz uczyć się japońskiego?',
      items: [
        ['tea', 590, 435, 'Żeby mówić i czytać', 'Zaczynasz od zera albo wracasz do tego, co kiedyś było ci znane. Opowiadasz mi po japońsku o swoim tygodniu i z tego wynika gramatyka. Później czytamy opowiadania.', 'Zobacz ceny', 'home#prices'],
        ['torii', 610, 450, 'Żeby pojechać do Japonii', 'Przynieś plan podróży, a przećwiczymy, jak kupić bilet, zarezerwować stolik i zrozumieć odpowiedź.', 'Japonia w sześciu lekcjach', 'contact?goal=1'],
        ['brush', 570, 452, 'Żeby zdać JLPT', 'Pracujemy z pytaniami takimi jak na egzaminie. Uczysz się dostrzegać, która wskazówka wyklucza daną odpowiedź.', 'Przygotuj się do egzaminu', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Cześć, jestem Mariko',
      p: ['Studiowałam literaturę japońską na Uniwersytecie Meiji w Tokio. Dziś mieszkam w Hiszpanii.',
        'Na uniwersytecie w Monachium moi studenci pisali po japońsku o restauracjach, które znali. Łatwiej zapamiętać, jak powiedzieć „było pyszne”, gdy ma się to danie przed oczami.',
        'Na lekcjach mówimy po japońsku od pierwszego dnia. Jeśli coś jest niejasne, wyjaśniam to po angielsku lub hiszpańsku.'],
      list: [['Jestem współautorką <cite>Marugoto Gramática B1-2</cite>, gramatyki Fundacji Japońskiej w języku hiszpańskim', 'marugoto'],
        ['Uczyłam na uniwersytecie LMU i na Uniwersytecie Technicznym w Monachium', null],
        ['Ukończyłam 420-godzinny kurs nauczania japońskiego jako języka obcego', null]]
    },
    reviews: {
      h2: 'Co mówią uczniowie',
      quote: '„Dzięki jej lekcjom na postępy nie trzeba długo czekać.”', by: 'Opinia w serwisie Tusclasesparticulares. Przetłumaczona z francuskiego.',
      p: 'Uczniowie chwalą też cierpliwość, praktyczne lekcje i mówienie po japońsku od samego początku.',
      line: '{rating} na 5 w {count} opiniach'
    }
  },
  prices: {
    h2: 'Ceny',
    head: ['Lekcja', '1 osoba', '2 osoby'], each: '{x} za lekcję', pp: '{x} za osobę', both: '{x} za osobę za lekcję',
    rows: [['Co tydzień, o wybranej godzinie', '4 lekcje po 60 minut w miesiącu', '{oneMonth}', '{twoMonth}'],
      ['Pojedyncza lekcja', '60 minut', '{one}', '{two}'],
      ['Japonia w sześciu lekcjach', '6 lekcji po 60 minut przed podróżą', '{oneTrip}', '{twoTrip}'],
      ['Życie w Japonii, dwanaście lekcji', '12 lekcji po 60 minut przed przeprowadzką', '{oneLive}', '{twoLive}']],
    more: [['group', 'Grupa od 3 do 6 osób.', '4 lekcje po 60 minut w miesiącu. Cena za osobę.', '{groupMonth}', 'Lista oczekujących', 'contact?wait=group'],
      ['club', 'Klub czytelniczy po japońsku, od N2.', 'Raz w miesiącu, 90 minut, od 4 do 8 osób. Cena za osobę.', '{readingClub}', 'Lista oczekujących', 'contact?wait=club'],
      ['kids', 'Dzieci i młodzież.', '4 lekcje po 45 minut w miesiącu.', '{kidsMonth}', '', ''],
      ['languages', 'Hiszpański, francuski i niemiecki.', '4 lekcje po 60 minut w miesiącu.', '{oneMonth}', 'Pierwsza lekcja gratis', 'contact?goal=10'],
      ['company', 'Firmy i szkoły.', '60 minut online, do 6 osób.', 'od {companyFrom}', 'Poproś o kurs online', 'contact?goal=6'],
      ['workshop', 'Warsztaty w Walencji.', 'Pół dnia dla firm, szkół i stowarzyszeń.', 'od {workshopFrom}', 'Poproś o warsztaty w Walencji', 'contact?goal=6'],
      ['gift', 'Karta podarunkowa.', 'Jedna lekcja, miesiąc albo kurs. Ważna trzy lata.', 'od {one}', 'Zamów kartę', 'contact?goal=9']],
    next: 'Następna grupa: {level}, {date}, {time} (czas hiszpański). Miejsca: {places}.', zero: 'od zera',
    note: 'Ceny na {year} rok dla nowych uczniów. Lekcję możesz odwołać bezpłatnie do 24 godzin wcześniej, a z planu zrezygnować na koniec każdego miesiąca.',
    fx: 'Płatność odbywa się w euro. Kwota w twojej walucie jest przybliżona.'
  },
  terms: { fifthTwo: 'Dla dwóch osób kosztuje {x}.', makeUp: 'Jeśli odwołasz lekcję na czas, przeniesiemy ją na inny dzień w ciągu {x} dni.' },
  faqs: {
    h2: 'Częste pytania',
    items: [
      ['Czy mogę zacząć, jeśli nie umiem czytać po japońsku?', 'Tak. Zaczynamy od prostego przedstawienia się. Pierwsze znaki pojawiają się razem ze słowami, których już używasz.'],
      ['W jakim języku są lekcje?', 'Ćwiczymy po japońsku. Objaśniam po angielsku, hiszpańsku, francusku, niemiecku lub niderlandzku. Nie mówię po polsku, ale możesz napisać do mnie po polsku.'],
      ['Czy mogę uczyć się z innego kraju?', 'Tak, z każdego kraju. Formularz pokazuje mi twoje godziny w czasie hiszpańskim. Cena jest wszędzie taka sama.'],
      ['Jak mogę zapłacić?', 'Możesz zapłacić {by}. Za plan płacisz na początku miesiąca. Pierwsza lekcja jest bezpłatna.'],
      ['A jeśli miesiąc ma pięć tygodni?', 'Plan obejmuje cztery lekcje. W piątym tygodniu robisz przerwę albo dodajesz lekcję za {perLesson}.{fifthTwo}'],
      ['Czego potrzebuję do lekcji online?', 'Komputera lub tabletu z kamerą, internetu i zeszytu.'],
      ['Czy jest granica wieku?', 'Nie. Moi uczniowie mieli od 12 do 93 lat.'],
      ['A jeśli muszę odwołać lekcję?', 'Do 24 godzin wcześniej jest to bezpłatne. Później płacisz połowę.{makeUp}'],
      ['Z jakiej książki korzystamy?', 'To zależy od twojego poziomu i celu. Dobrze znam podręcznik <cite>Marugoto</cite>, bo jestem współautorką jego gramatyki w języku hiszpańskim dla poziomu B1-2.'],
      ['Jest nas dwoje i mamy różny poziom. Czy możemy uczyć się razem?', 'Tak, jeśli różnica jest mała. Sprawdzimy to na pierwszej lekcji.']
    ]
  },
  steps: [['一', 'ichi', 'Piszesz do mnie', 'Napisz, co chcesz osiągnąć i jakie godziny ci odpowiadają.'],
    ['二', 'ni', 'Mamy pierwszą lekcję', 'Jest online, trwa {firstLessonMinutes} minut i nic nie kosztuje.'],
    ['三', 'san', 'Dostajesz plan', 'Proponuję, nad czym pracować i o której. Decyzja należy do ciebie.']],
  talk: { h2: 'Co chcesz powiedzieć po japońsku?', p: 'Napisz mi o swoim celu, także po polsku. Odpowiadam osobiście.' },
  mini: {
    title: 'Darmowa minilekcja japońskiego w 5 minut | Mariko Furuya',
    desc: 'Trochę japońskiego w pięć minut: przeczytaj słowo, powiedz, jaki był ramen, i wsiądź do właściwego pociągu. Za darmo i bez rejestracji.',
    h1: 'Minilekcja japońskiego',
    lead: 'Przeczytaj słowo, powiedz, jaki był ramen, i wsiądź do właściwego pociągu. To pięć minut, bez rejestracji.',
    read: { h2: 'Przeczytaj', p: 'To danie, które znasz. Spójrz na znaki, zastanów się i przesuń folię.', long: 'długo', note: 'Te znaki to katakana. Zapisuje się nimi słowa z innych języków.', done: 'Rāmen. Kreska wydłuża poprzednią samogłoskę.' },
    taste: { h2: 'Powiedz, jak smakował', p: 'Wczoraj w Tokio na kolację był ramen. Dziś ktoś pyta, jak smakował. Wybierz zdanie i zobacz, jak zmienia się końcówka.' },
    say: [['Był pyszny', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> znaczy „pyszny”. Gdy mówimy o wczoraj, ostatnie <b lang="ja">い</b> zmienia się w <b lang="ja">かった</b>.'],
      ['Był ostry', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> znaczy „ostry”. Końcówka zmienia się tak samo.'],
      ['Nie był ostry', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Aby powiedzieć „nie”, ostatnie <b lang="ja">い</b> zmieniamy w <b lang="ja">くなかった</b>.'],
      ['Nie był smaczny', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Końcówka jest taka sama jak w „nie był ostry”. Umiesz już powiedzieć, co myślisz o daniu.']],
    train: { h2: 'Wsiądź do pociągu', p: 'Stoisz na peronie. Pytasz, czy ten pociąg jedzie do Kioto.', you: 'Ty', staff: 'Pracownik stacji', q: 'Co robisz?', opts: ['Wsiadam do tego pociągu', 'Czekam na następny'], right: 'Dobrze. <b lang="ja">いいえ</b> to „nie”. <b lang="ja">次の電車</b> to „następny pociąg”.', wrong: 'Ten pociąg nie jedzie do Kioto. Odpowiedź zaczyna się od <b lang="ja">いいえ</b>, czyli „nie”. Spróbuj jeszcze raz.' },
    test: { h2: 'Sprawdź się', p: 'Są cztery pytania. Jeśli jedno się nie uda, wrócisz do kroku, który je wyjaśnia.' },
    start: 'Zacznij',
    check: [['Jak to się czyta?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['„Był pyszny”', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['„Nie był ostry”', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Co to znaczy?', '次の電車', ['następny pociąg', 'ten pociąg', 'ostatni pociąg', 'pociąg do Kioto'], 3]],
    ok: 'Dobrze!', no: 'Prawie. Odpowiedź to:', back: 'Wróć do kroku {n}', done: 'Słowo przeczytane, opinia wyrażona, właściwy pociąg wybrany. Wszystko po japońsku.', doneP: 'Na pierwszej lekcji powiemy to na głos. Jest bezpłatna i trwa {firstLessonMinutes} minut.', again: 'Powtórz pytania', next: 'Dalej'
  },
  test: { nojs: 'Ta część wymaga JavaScriptu. Możesz ją też zrobić ze mną na pierwszej lekcji.' },
  contact: {
    heads: { company: 'Poproś o wycenę', gift: 'Podaruj lekcje japońskiego', wait: 'Zapisz się na listę oczekujących' },
    title: 'Zarezerwuj darmową pierwszą lekcję japońskiego | Mariko Furuya',
    desc: 'Zarezerwuj pierwszą lekcję japońskiego z Mariko Furuyą: {firstLessonMinutes} minut online, za darmo. Napisz o swoim celu, poziomie i dogodnych godzinach.',
    goal: 'Co cię interesuje?', goals: ['Japoński od zera', 'Japoński na podróż', 'Japoński do JLPT', 'Rozmowy lub powrót do japońskiego', 'Czytanie literatury japońskiej', 'Japoński dla moich dzieci', 'Japoński dla mojej firmy lub szkoły', 'Coś innego', 'Japoński do życia w Japonii', 'Prezent dla kogoś', 'Inny język: hiszpański, francuski lub niemiecki'],
    level: 'Poziom', levels: ['żaden', 'czytam kanę', 'N5', 'N4', 'N3', 'N2 lub wyższy', 'nie wiem'],
    people: 'Kto się uczy', peoples: ['jedna osoba', 'dwie osoby', 'grupa'], choose: 'Wybierz',
    tz: 'Strefa czasowa', explain: 'Język objaśnień',
    when: 'Mam czas',
    name: 'Imię', parent: 'Twoje imię (rodzic lub opiekun)', email: 'E-mail', message: 'Wiadomość', optional: 'opcjonalnie', hint: 'Na przykład: jadę w kwietniu z siostrą.',
    any: 'Pisz w dowolnym języku. Wiadomość zawiera też streszczenie po japońsku dla mnie.',
    consent: 'Użyję tych danych tylko po to, by ci odpowiedzieć.', privacy: 'Prywatność',
    submit: 'Wyślij', byWa: 'Wyślij przez WhatsApp', byMail: 'Otwórz szkic e-maila', mailNote: ['Naciśnij „Wyślij” w swoim programie pocztowym.', 'Godzinę potwierdzam osobiście.'], required: 'Wypełnij to pole.', badEmail: 'Wpisz pełny adres, na przykład anna@mail.pl.',
    ready: 'Twoja wiadomość jest gotowa', readyP: 'Jeśli nic się nie otworzyło, wybierz tutaj sposób wysłania.', mail: 'E-mail', copy: 'Skopiuj wiadomość', copied: 'Skopiowano', edit: 'Zmień coś',
    sent: 'Wiadomość wysłana', sentP: 'Odpowiem e-mailem.', failed: 'Wiadomość nie została wysłana. Wybierz tutaj inny sposób.',
    direct: 'Wolisz napisać bez formularza?', nojs: 'Formularz nie działa w tej przeglądarce. Napisz do mnie tutaj:',
    giftFields: ['Co chcesz podarować', 'Dla (imię na karcie)', 'Musi dotrzeć najpóźniej', 'Od (twoje imię)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Liczba osób', 'Do czego potrzebujecie japońskiego', 'Na przykład: przyjmujemy gości z Osaki i piszemy do nich e-maile.', 'Na kiedy', 'Imię oraz firma lub szkoła'],
    badDate: 'Wybierz dzisiejszy lub późniejszy dzień.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Piszesz do mnie', 'Napisz, dla kogo jest prezent i co chcesz podarować.'], ['Dostajesz kartę', 'Po płatności wysyłam ją przez WhatsApp lub e-mailem. Możesz ją wydrukować albo przesłać dalej.'], ['Zacząć można w dowolnym momencie', 'Obdarowana osoba pisze do mnie i wybiera godzinę. Karta jest ważna trzy lata.']],
      company: [['Piszesz do mnie', 'Jeśli nie ma jeszcze terminu, zostaw to pole puste.'], ['Dostajesz wycenę', 'Proponuję kurs albo warsztaty i podaję łączną cenę.'], ['Wybieramy terminy', 'Lekcje są online. W Walencji prowadzę też warsztaty na miejscu.']],
      wait: [['Piszesz do mnie', 'Napisz, jaki masz poziom i jakie godziny ci odpowiadają.'], ['Zbiera się grupa', 'Gdy będzie dość osób na twoim poziomie, napiszę ci dzień i godzinę.'], ['Decyzja należy do ciebie', 'Wtedy mówisz tak albo nie. Lista oczekujących nic nie kosztuje.']]
    },
    gifts: ['Jedna lekcja', 'Miesiąc, 4 lekcje', 'Japonia w sześciu lekcjach', 'Japonia w sześciu lekcjach, dla dwóch osób'],
    hello: 'Dzień dobry, Mariko. Chcę uczyć się japońskiego.',
    wait: 'Lista oczekujących', waitHint: 'Na przykład: mogę we wtorki i czwartki wieczorem, od marca.',
    companyLead: 'Napisz, ilu osób to dotyczy, co mają umieć po japońsku i na kiedy. Odpowiem z propozycją i łączną ceną.',
    giftLead: 'Napisz imię i na kiedy potrzebujesz karty. Odpowiadam osobiście.',
    hellos: { gift: 'Dzień dobry, Mariko. Chcę podarować lekcje japońskiego.', companies: 'Dzień dobry, Mariko. Interesują mnie lekcje japońskiego dla firmy.', kids: 'Dzień dobry, Mariko. Interesują mnie lekcje japońskiego dla dzieci.' },
    waits: { group: 'Chcę zapisać się na listę oczekujących do grupy.', club: 'Chcę zapisać się na listę oczekujących do klubu czytelniczego.' },
    subject: 'Pierwsza lekcja japońskiego', subjectCompany: 'Japoński dla firmy', subjectCourse: 'Kurs online dla firmy lub szkoły',
    ask: ['Poproś o kurs online', 'Poproś o warsztaty w Walencji'], alone: 'Wolę zarezerwować lekcję prywatną',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Klub czytelniczy jest dla osób od poziomu N2. Może wolisz darmową pierwszą lekcję?', group: 'Dzieci i młodzież uczę osobno, poza grupą. Może wolisz darmową pierwszą lekcję?' }
  },
  privacy: {
    title: 'Prywatność | Mariko Furuya', desc: 'Jakich danych używa ta strona i po co.',
    h1: 'Prywatność', service: 'Formularz przechodzi przez usługę Google, która tłumaczy go dla mnie na japoński.',
    cal: 'Rezerwacje przechodzą przez Cal.com. Ten serwis wpisuje termin do mojego kalendarza i wysyła ci potwierdzenie.',
    pay: 'Jeśli płacisz kartą lub przez PayPal, płatność przechodzi przez Stripe lub PayPal. Nie widzę danych twojej karty.',
    firebase: 'Strona działa na serwerach firmy Google (Firebase Hosting). Aby wykrywać nadużycia, Google przechowuje adres IP odwiedzających przez kilka miesięcy. Google może przetwarzać dane także w Stanach Zjednoczonych.',
    items: [['Administratorka danych', 'Mariko Furuya, nauczycielka japońskiego, Hiszpania.'],
      ['Jakie dane', 'Tylko to, co wpiszesz w formularzu. Używam tego, by ci odpowiedzieć i zaplanować lekcje. Jeśli wybierzesz WhatsApp lub Gmail, wiadomość przechodzi przez tę usługę. Aby przeczytać ją po japońsku, korzystam z Tłumacza Google. Nikomu innemu nie przekazuję twoich danych.'],
      ['Podstawa prawna', 'Twoja prośba, a jeśli zaczniemy, umowa o lekcje (art. 6 ust. 1 lit. b RODO).'],
      ['Jak długo', 'Dopóki trwa rozmowa lub kurs. Potem je usuwam, z wyjątkiem tych, które muszę zachować zgodnie z prawem.'],
      ['Pliki cookie', 'Ta strona nie używa plików cookie i nie mierzy twoich wizyt. Jeśli zmienisz język, wielkość tekstu lub tryb ciemny, przeglądarka to zapamięta. Jeśli zmienisz język podczas pisania, przeglądarka zachowa twój tekst i wybrane godziny w tej karcie i raz wypełni nimi formularz. Po dziesięciu minutach już ich nie używa. Czcionki i obrazy pochodzą z tej samej strony.'],
      ['Hosting', 'Strona działa na GitHub Pages. GitHub może zapisywać adres IP odwiedzających ze względów bezpieczeństwa. GitHub i Google mogą przetwarzać dane także w Stanach Zjednoczonych.'],
      ['Twoje prawa', 'Możesz poprosić mnie o wgląd w swoje dane, ich poprawienie lub usunięcie, o kopię albo o ograniczenie ich użycia. Możesz też sprzeciwić się ich użyciu lub złożyć skargę do hiszpańskiego organu ochrony danych (AEPD).']]
  },
  kana: {
    title: 'Tabela hiragany i katakany do druku | Mariko Furuya',
    desc: 'Tabela hiragany i katakany z wymową, do wydrukowania za darmo. Zakryj wymowę czerwoną folią, posłuchaj każdego znaku i powtarzaj.',
    h1: 'Tabela hiragany i katakany',
    lead: 'To 46 podstawowych znaków każdego sylabariusza z wymową na czerwono. Tabelę możesz wydrukować za darmo.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Zakryj czerwone folią i powiedz, jak czyta się każdy znak. Jeśli twoje urządzenie ma japoński głos, dotknij znaku, aby go usłyszeć.',
    print: 'Wydrukuj tabelę', link: 'Przeczytaj pierwsze słowo',
    h2: 'Jak się ich uczyć',
    p: ['Zacznij od jednego rzędu dziennie: a, i, u, e, o. Napisz każdy znak pięć razy i powiedz go na głos.',
      'Hiragana służy do japońskich słów i gramatyki. Katakana służy do słów z innych języków, takich jak <span lang="ja">ラーメン</span>.',
      'Dwie kreseczki zmieniają dźwięk: <span lang="ja">か</span> (ka) staje się <span lang="ja">が</span> (ga). Kółeczko zmienia <span lang="ja">は</span> (ha) w <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Zarezerwuj darmową lekcję', pick: 'Wybierz godzinę', hint: 'Możesz zaznaczyć do trzech. Jedną potwierdzę w wiadomości.',
    zone: 'Godziny: {x}', change: 'Zmień strefę czasową', none: 'Żadna nie pasuje? Napisz w wiadomości, kiedy możesz.', remove: 'Usuń',
    live: 'Termin jest od razu zarezerwowany.', loading: 'Szukam wolnych godzin…', go: 'Zarezerwuj lekcję', done: 'Lekcja zarezerwowana',
    doneP: 'Dostaniesz e-mail z linkiem do rozmowy wideo. Możesz w nim też zmienić lub odwołać termin.', taken: 'Ta godzina została właśnie zajęta. Wybierz inną.'
  },
  pay: {
    title: 'Płatność za lekcje | Mariko Furuya',
    desc: 'Strona do opłacania lekcji japońskiego u Mariko Furuyi.',
    h1: 'Płatność za lekcje', lead: 'Wybierz to, co ustaliliśmy.', first: ['Jeszcze nie rozmawialiśmy?', 'Zarezerwuj darmową lekcję'],
    what: 'Za co płacisz', other: 'Inna kwota', amount: 'Kwota w euro', badAmount: 'Wpisz kwotę w ten sposób: 85 lub 85,50.', badLink: 'Nie rozpoznałam tego linku do płatności. Wybierz swoje lekcje i sprawdź łączną kwotę.', month: '{x} miesięcznie', total: 'Razem',
    card: 'Zapłać kartą', cardP: 'Otworzy się bezpieczna strona Stripe. Zależnie od kraju możesz też użyć Apple Pay lub Google Pay. Nie widzę danych twojej karty.',
    renew: 'Opłata za plan jest pobierana co miesiąc, dopóki z niego nie zrezygnujesz.', once: 'Kwota jest już wpisana. Nic nie odnawia się samo.', paypal: 'Zapłać przez PayPal', bizum: 'Bizum (Hiszpania): {x}',
    plan: 'Plan tygodniowy', by: { card: 'kartą', transfer: 'przelewem', paypal: 'przez PayPal', bizum: 'przez Bizum (Hiszpania)' },
    askP: 'Możesz zapłacić {byMessage}. Poproś mnie o dane. Wyślę je w wiadomości.', askWa: 'Poproś o dane przez WhatsApp', askMail: 'Poproś o dane e-mailem',
    hello: 'Dzień dobry, Mariko. Chcę zapłacić: {x}. Czy możesz mi wysłać dane do płatności?',
    stopH2: 'Rezygnacja z planu lub odstąpienie od umowy', stopP: 'Z planu możesz zrezygnować na koniec każdego miesiąca. W ciągu pierwszych 14 dni możesz odstąpić od umowy. Za każdą lekcję, która się odbyła, płacisz wtedy jedną czwartą ceny miesięcznej.', stopEx: 'Po jednej lekcji ze swojego planu za {oneMonth} płacisz {perLesson}. Pozostałe {refund} zwracam.',
    withdrawH2: 'Odstąpienie od umowy', withdrawP: 'W ciągu pierwszych 14 dni możesz odstąpić od umowy. Płacisz wtedy tylko za lekcje, które się odbyły.',
    stopWhat: 'Chcę', stops: ['zrezygnować z planu na koniec miesiąca', 'odstąpić od umowy'], stopHello: 'Dzień dobry, Mariko. Tu {n}. Chcę {x}.',
    stopWa: 'Potwierdź przez WhatsApp', stopMail: 'Potwierdź e-mailem', portal: 'Zobacz lub anuluj płatność miesięczną'
  }
};
