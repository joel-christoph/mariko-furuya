export default {
  code: 'fi', name: 'Suomi', og: 'fi_FI', compact: true,
  slugs: { home: '', mini: 'minitunti', kana: 'hiragana-katakana-taulukko', contact: 'yhteys', privacy: 'tietosuoja', pay: 'maksaminen' },
  ui: {
    skip: 'Siirry sisältöön', menu: 'Valikko', language: 'Kieli', newTab: 'avautuu uuteen välilehteen', more: 'Lisää sivuja', source: 'Lähde',
    place: 'Verkossa kaikkialla maailmassa, paikan päällä sopimuksen mukaan', here: 'Sivusto suomeksi', size: 'Tekstin koko', smaller: 'Pienempi teksti', larger: 'Suurempi teksti', dark: 'Tumma tila', light: 'Vaalea tila',
    nav: { 'home#prices': 'Hinnat', mini: 'Minitunti', 'home#me': 'Minusta', kana: 'Hiragana' },
    cta: 'Ilmainen ensitunti', ctaLong: 'Varaa {firstLessonMinutes} ilmaista minuuttia', tryMini: 'Kokeile minituntia (5 min)', speaks: 'Opetan englanniksi, espanjaksi, ranskaksi, saksaksi, hollanniksi ja japaniksi.',
    sheetGrip: 'Siirrä punaista kalvoa', sheetName: 'Punainen kalvo', sheetOn: 'Ratkaisut on peitetty', sheetOff: 'Ratkaisut näkyvät', sheetCover: 'Peitä punainen', sheetUncover: 'Poista kalvo',
    listen: 'Kuuntele', voice: 'Ääni on laitteesi automaattinen ääni.', noVoice: 'Laitteessasi ei ole japanilaista ääntä. Ensimmäisellä tunnilla kuulet minut.'
  },
  foot: { kana: 'Hiragana- ja katakanataulukko', mini: 'Minitunti', contact: 'Yhteys', privacy: 'Tietosuoja', pay: 'Tuntien maksaminen' },
  home: {
    title: 'Japanin tunnit verkossa japanilaisen opettajan kanssa | Mariko Furuya',
    desc: 'Japanin kielen tunteja verkossa. Olen japanilainen opettaja ja yksi Japan Foundationin kieliopin kirjoittajista. Ensimmäinen tunti on ilmainen.',
    h1: 'Puhu japania ensimmäisestä tunnista alkaen',
    lead: 'Olen Mariko, japanilainen opettaja, ja olen opettanut kieltäni yli 15 vuotta. Kerro, mitä haluaisit sanoa japaniksi, niin harjoittelemme sitä yhdessä. Selitän englanniksi, espanjaksi, ranskaksi, saksaksi tai hollanniksi.',
    after: 'Yksittäinen tunti maksaa {one}. Neljä tuntia kuussa maksaa {oneMonth}.', afterLink: 'Hinnat kahdelle ja ryhmille',
    proof: ['{rating}/5, {count} arviota oppilailta', 'Kirjoittajana teoksessa <cite>Marugoto Gramática B1-2</cite>, Japan Foundation, Madrid'],
    study: {
      q: 'Tunnet tämän sanan jo. Mitä siinä lukee?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'Japanissa monissa oppikirjoissa ratkaisut on painettu punaisella. Punaisen kalvon alla punainen katoaa. Näin kerrataan.',
      done: 'Emoji. Luit juuri ensimmäisen sanasi japaniksi.', doneCta: 'Jatka minituntiin'
    },
    goals: {
      h2: 'Miksi haluat oppia japania?',
      items: [
        ['tea', 590, 435, 'Puhumiseen ja lukemiseen', 'Aloitat nollasta tai palautat mieleen sen, mitä joskus osasit. Kerrot minulle viikostasi japaniksi, ja siitä syntyy kielioppi. Myöhemmin luemme novelleja.', 'Katso hinnat', 'home#prices'],
        ['torii', 610, 450, 'Japanin-matkaa varten', 'Ota matkasuunnitelmasi mukaan, niin harjoittelemme lipun ostamista, pöydän varaamista ja vastauksen ymmärtämistä.', 'Japani kuudella oppitunnilla', 'contact?goal=1'],
        ['brush', 570, 452, 'JLPT-kokeen läpäisemiseen', 'Teemme samanlaisia tehtäviä kuin kokeessa. Opit näkemään, mikä vihje sulkee vastauksen pois.', 'Valmistaudu kokeeseen', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Hei, olen Mariko',
      p: ['Opiskelin japanilaista kirjallisuutta Meiji-yliopistossa Tokiossa. Nykyään asun Espanjassa.',
        'Yliopistossa Münchenissä opiskelijani kirjoittivat japaniksi ravintoloista, jotka he tunsivat. ”Se oli herkullista” jää paremmin mieleen, kun näkee ruoan vielä silmissään.',
        'Tunneilla puhumme japania ensimmäisestä päivästä lähtien. Jos jokin jää epäselväksi, selitän sen englanniksi tai espanjaksi.'],
      list: [['Olen yksi <cite>Marugoto Gramática B1-2</cite> -kirjan kirjoittajista. Se on Japan Foundationin espanjankielinen kielioppi', 'marugoto'],
        ['Olen opettanut Münchenissä LMU-yliopistossa ja teknillisessä yliopistossa', null],
        ['Olen käynyt 420 tunnin koulutuksen japanin opettamisesta vieraana kielenä', null]]
    },
    reviews: {
      h2: 'Mitä oppilaat sanovat',
      quote: '”Hänen opetuksessaan edistystä ei tarvitse odottaa.”', by: 'Oppilaan arvio Tusclasesparticulares-sivustolla. Käännetty ranskasta.',
      p: 'He kiittävät myös kärsivällisyyttä, käytännönläheisiä tunteja ja sitä, että puhumme japania alusta asti.',
      line: '{rating}/5, {count} arviota'
    }
  },
  prices: {
    h2: 'Hinnat',
    head: ['Tunti', '1 henkilö', '2 henkilöä'], each: '{x} tunnilta', pp: '{x} hengeltä', both: '{x} henkilöä ja tuntia kohden',
    rows: [['Joka viikko, valitsemaasi aikaan', '4 kertaa 60 minuuttia kuussa', '{oneMonth}', '{twoMonth}'],
      ['Yksittäinen tunti', '60 minuuttia', '{one}', '{two}'],
      ['Japani kuudella oppitunnilla', '6 kertaa 60 minuuttia ennen matkaa', '{oneTrip}', '{twoTrip}'],
      ['Elämää Japanissa, kaksitoista oppituntia', '12 kertaa 60 minuuttia ennen muuttoa', '{oneLive}', '{twoLive}']],
    more: [['group', '3–6 hengen ryhmä.', '4 kertaa 60 minuuttia kuussa. Hinta henkilöltä.', '{groupMonth}', 'Jonotuslistalle', 'contact?wait=group'],
      ['club', 'Japaninkielinen lukupiiri, tasosta N2.', 'Kerran kuussa, 90 minuuttia, 4–8 henkilöä. Hinta henkilöltä.', '{readingClub}', 'Jonotuslistalle', 'contact?wait=club'],
      ['kids', 'Lapset ja nuoret.', '4 kertaa 45 minuuttia kuussa.', '{kidsMonth}', '', ''],
      ['languages', 'Espanja, ranska ja saksa.', '4 kertaa 60 minuuttia kuussa.', '{oneMonth}', 'Ilmainen ensitunti', 'contact?goal=10'],
      ['company', 'Yritykset ja koulut.', '60 minuuttia verkossa, enintään 6 henkilöä.', 'alkaen {companyFrom}', 'Kysy verkkokurssista', 'contact?goal=6'],
      ['workshop', 'Työpaja Valenciassa.', 'Puoli päivää yrityksille, kouluille ja yhdistyksille.', 'alkaen {workshopFrom}', 'Kysy työpajasta Valenciassa', 'contact?goal=6'],
      ['gift', 'Lahjakortti.', 'Yksi tunti, kuukausi tai kurssi. Voimassa kolme vuotta.', 'alkaen {one}', 'Tilaa lahjakortti', 'contact?goal=9']],
    next: 'Seuraava ryhmä: {level}, {date}, {time} (Espanjan aikaa). Paikkoja: {places}.', zero: 'nollasta',
    note: 'Hinnat uusille oppilaille vuonna {year}. Voit perua tunnin maksutta viimeistään 24 tuntia ennen ja lopettaa kuukausisopimuksen jokaisen kuun lopussa.',
    fx: 'Maksu tapahtuu euroissa. Summa omassa valuutassasi on suuntaa antava.'
  },
  terms: { fifthTwo: 'Kahdelle se maksaa {x}.', makeUp: 'Jos perut ajoissa, siirrämme tunnin toiseen päivään {x} päivän sisällä.' },
  faqs: {
    h2: 'Usein kysyttyä',
    items: [
      ['Voinko aloittaa, jos en osaa lukea japania?', 'Kyllä. Aloitamme yksinkertaisella esittelyllä. Ensimmäiset merkit tulevat niiden sanojen mukana, joita jo käytät.'],
      ['Millä kielellä tunnit pidetään?', 'Harjoittelemme japaniksi. Selitän englanniksi, espanjaksi, ranskaksi, saksaksi tai hollanniksi. En puhu suomea, mutta voit kirjoittaa minulle suomeksi.'],
      ['Voinko opiskella toisesta maasta käsin?', 'Kyllä, mistä maasta tahansa. Lomake muuntaa aikasi minulle Espanjan aikaan. Hinta on kaikkialla sama.'],
      ['Miten maksan tunnit?', 'Voit maksaa {by}. Kuukausihinta maksetaan kuun alussa. Ensimmäinen tunti on ilmainen.'],
      ['Entä jos kuussa on viisi viikkoa?', 'Kuukausihintaan kuuluu neljä tuntia. Viidennellä viikolla pidät taukoa tai otat lisätunnin hintaan {perLesson}.{fifthTwo}'],
      ['Mitä tarvitsen verkkotuntia varten?', 'Tietokoneen tai tabletin, jossa on kamera, sekä internetyhteyden ja vihkon.'],
      ['Onko ikärajaa?', 'Ei. Oppilaani ovat olleet 12–93-vuotiaita.'],
      ['Entä jos minun täytyy perua tunti?', 'Se on ilmaista viimeistään 24 tuntia ennen. Myöhemmin maksat puolet.{makeUp}'],
      ['Mitä kirjaa käytämme?', 'Se riippuu tasostasi ja tavoitteestasi. Tunnen <cite>Marugoto</cite>-oppikirjan hyvin, koska olen yksi sen espanjankielisen B1-2-tason kieliopin kirjoittajista.'],
      ['Meitä on kaksi, ja olemme eri tasolla. Voimmeko opiskella yhdessä?', 'Kyllä, jos ero on pieni. Se selviää ensimmäisellä tunnilla.']
    ]
  },
  steps: [['一', 'ichi', 'Kirjoitat minulle', 'Kerro, mitä haluat saavuttaa ja mitkä ajat sopivat sinulle.'],
    ['二', 'ni', 'Pidämme ensimmäisen tunnin', 'Se on verkossa, kestää {firstLessonMinutes} minuuttia ja on ilmainen.'],
    ['三', 'san', 'Saat suunnitelman', 'Ehdotan, mitä harjoittelemme ja milloin. Sinä päätät.']],
  talk: { h2: 'Mitä haluaisit sanoa japaniksi?', p: 'Kerro tavoitteestasi, vaikka suomeksi. Vastaan itse.' },
  mini: {
    title: 'Ilmainen japanin minitunti 5 minuutissa | Mariko Furuya',
    desc: 'Vähän japania viidessä minuutissa: lue sana, kerro, millaista ramen oli, ja nouse oikeaan junaan. Ilmainen, ilman rekisteröitymistä.',
    h1: 'Japanin minitunti',
    lead: 'Lue sana, kerro, millaista ramen oli, ja nouse oikeaan junaan. Se vie viisi minuuttia, ilman rekisteröitymistä.',
    read: { h2: 'Lue', p: 'Tunnet tämän ruoan. Katso merkkejä, mieti ja siirrä kalvo pois.', long: 'pitkä', note: 'Näiden merkkien nimi on katakana. Niillä kirjoitetaan muista kielistä tulleita sanoja.', done: 'Rāmen. Viiva pidentää edellistä vokaalia.' },
    taste: { h2: 'Kerro, millaista se oli', p: 'Eilen söit ramenia Tokiossa. Tänään joku kysyy, millaista se oli. Valitse lause ja katso, miten loppu muuttuu.' },
    say: [['Se oli herkullista', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> tarkoittaa ”herkullinen”. Kun puhutaan eilisestä, viimeinen <b lang="ja">い</b> muuttuu muotoon <b lang="ja">かった</b>.'],
      ['Se oli tulista', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> tarkoittaa ”tulinen”. Loppu muuttuu samalla tavalla.'],
      ['Se ei ollut tulista', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Kielteisessä muodossa viimeinen <b lang="ja">い</b> muuttuu muotoon <b lang="ja">くなかった</b>.'],
      ['Se ei ollut hyvää', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'Loppu on sama kuin lauseessa ”se ei ollut tulista”. Nyt osaat sanoa, mitä pidit ruoasta.']],
    train: { h2: 'Nouse junaan', p: 'Olet laiturilla. Kysyt, meneekö tämä juna Kiotoon.', you: 'Sinä', staff: 'Aseman työntekijä', q: 'Mitä teet?', opts: ['Nousen tähän junaan', 'Odotan seuraavaa'], right: 'Oikein. <b lang="ja">いいえ</b> tarkoittaa ”ei”. <b lang="ja">次の電車</b> tarkoittaa ”seuraava juna”.', wrong: 'Tämä juna ei mene Kiotoon. Vastaus alkaa sanalla <b lang="ja">いいえ</b>, joka tarkoittaa ”ei”. Yritä uudelleen.' },
    test: { h2: 'Tarkista', p: 'Kysymyksiä on neljä. Jos yksi menee väärin, vien sinut vaiheeseen, jossa se selitetään.' },
    start: 'Aloita',
    check: [['Miten tämä luetaan?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['”Se oli herkullista”', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['”Se ei ollut tulista”', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['Mitä tämä tarkoittaa?', '次の電車', ['seuraava juna', 'tämä juna', 'viimeinen juna', 'Kioton juna'], 3]],
    ok: 'Oikein!', no: 'Melkein. Vastaus on:', back: 'Takaisin vaiheeseen {n}', done: 'Luit sanan, kerroit mielipiteesi ja nousit junaan. Kaikki japaniksi.', doneP: 'Ensimmäisellä tunnilla sanomme sen ääneen. Se on ilmainen ja kestää {firstLessonMinutes} minuuttia.', again: 'Toista kysymykset', next: 'Seuraava'
  },
  test: { nojs: 'Tämä osa tarvitsee JavaScriptin. Voit tehdä sen myös kanssani ensimmäisellä tunnilla.' },
  contact: {
    heads: { company: 'Pyydä tarjous', gift: 'Anna lahjaksi japanin tunteja', wait: 'Ilmoittaudu jonotuslistalle' },
    title: 'Varaa ilmainen japanin ensitunti | Mariko Furuya',
    desc: 'Varaa ensimmäinen japanin tuntisi Mariko Furuyan kanssa: {firstLessonMinutes} minuuttia verkossa, ilmaiseksi. Kerro tavoitteesi, tasosi ja aikasi.',
    goal: 'Mikä sinua kiinnostaa?', goals: ['Japanin kieli nollasta', 'Japanin kieli matkaa varten', 'Japanin kieli JLPT-koetta varten', 'Keskustelu tai kertaus', 'Japanilaisen kirjallisuuden lukeminen', 'Japanin tunnit lapsilleni', 'Japanin tunnit yritykselleni tai koululleni', 'Jokin muu', 'Japanin kieli Japanissa asumista varten', 'Lahja jollekin', 'Toinen kieli: espanja, ranska tai saksa'],
    level: 'Taso', levels: ['ei mitään', 'luen kanaa', 'N5', 'N4', 'N3', 'N2 tai korkeampi', 'en tiedä'],
    people: 'Kuka opiskelee', peoples: ['yksi henkilö', 'kaksi henkilöä', 'ryhmä'], choose: 'Valitse',
    tz: 'Aikavyöhyke', explain: 'Selitysten kieli',
    when: 'Minulle sopii',
    name: 'Nimi', parent: 'Nimesi (vanhempi tai huoltaja)', email: 'Sähköposti', message: 'Viesti', optional: 'vapaaehtoinen', hint: 'Esimerkiksi: matkustan huhtikuussa siskoni kanssa.',
    any: 'Kirjoita millä kielellä haluat. Viestissä on myös japaninkielinen tiivistelmä minulle.',
    consent: 'Käytän näitä tietoja vain vastatakseni sinulle.', privacy: 'Tietosuoja',
    submit: 'Lähetä', byWa: 'Lähetä WhatsAppilla', byMail: 'Avaa sähköpostiluonnos', mailNote: ['Paina ”Lähetä” sähköpostiohjelmassasi.', 'Vahvistan ajan itse.'], required: 'Täytä tämä kenttä.', badEmail: 'Kirjoita koko osoite, esimerkiksi anna@mail.fi.',
    ready: 'Viestisi on valmis', readyP: 'Jos mitään ei avautunut, valitse tästä, miten lähetät sen.', mail: 'Sähköposti', copy: 'Kopioi viesti', copied: 'Kopioitu', edit: 'Muuta jotain',
    sent: 'Viesti lähetetty', sentP: 'Vastaan sähköpostilla.', failed: 'Viesti ei lähtenyt. Valitse tästä toinen tapa.',
    direct: 'Kirjoitatko mieluummin ilman lomaketta?', nojs: 'Lomake ei toimi tässä selaimessa. Kirjoita minulle tästä:',
    giftFields: ['Mitä haluat antaa lahjaksi', 'Kenelle (etunimi lahjakortissa)', 'Oltava perillä viimeistään', 'Keneltä (oma etunimesi)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Henkilömäärä', 'Mihin tarvitsette japania', 'Esimerkiksi: meille tulee vieraita Osakasta, ja kirjoitamme heille sähköposteja.', 'Mihin mennessä', 'Nimi ja yritys tai koulu'],
    badDate: 'Valitse tämä päivä tai myöhempi päivä.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Kirjoitat minulle', 'Kerro, kenelle lahja on ja mitä haluat antaa.'], ['Saat lahjakortin', 'Maksun jälkeen lähetän sen WhatsAppilla tai sähköpostilla. Voit tulostaa sen tai lähettää sen eteenpäin.'], ['Aloituspäivän voi valita', 'Lahjan saaja kirjoittaa minulle ja valitsee ajan. Lahjakortti on voimassa kolme vuotta.']],
      company: [['Kirjoitat minulle', 'Jos päivää ei ole vielä päätetty, jätä kenttä tyhjäksi.'], ['Saat tarjouksen', 'Ehdotan kurssia tai työpajaa ja kerron kokonaishinnan.'], ['Valitsemme ajat', 'Tunnit ovat verkossa. Valenciassa pidän työpajoja myös paikan päällä.']],
      wait: [['Kirjoitat minulle', 'Kerro, mikä tasosi on ja mitkä ajat sopivat sinulle.'], ['Ryhmä kootaan', 'Kun sinun tasollasi on tarpeeksi osallistujia, kirjoitan sinulle päivän ja ajan.'], ['Sinä päätät', 'Silloin vastaat kyllä tai ei. Jonotuslista on maksuton.']]
    },
    gifts: ['Yksi tunti', 'Kuukausi, 4 tuntia', 'Japani kuudella oppitunnilla', 'Japani kuudella oppitunnilla, kahdelle'],
    hello: 'Hei, Mariko. Haluaisin oppia japania.',
    wait: 'Jonotuslista', waitHint: 'Esimerkiksi: minulle sopivat tiistai- ja torstai-illat, maaliskuusta alkaen.',
    companyLead: 'Kerro, montako henkilöä on mukana, mitä heidän pitää osata tehdä japaniksi ja mihin mennessä. Vastaan ehdotuksella ja kokonaishinnalla.',
    giftLead: 'Kerro nimi ja mihin päivään mennessä tarvitset lahjakortin. Vastaan itse.',
    hellos: { gift: 'Hei, Mariko. Haluaisin antaa japanin tunteja lahjaksi.', companies: 'Hei, Mariko. Olen kiinnostunut japanin tunneista yritykselle.', kids: 'Hei, Mariko. Olen kiinnostunut lasten japanin tunneista.' },
    waits: { group: 'Haluaisin ryhmän jonotuslistalle.', club: 'Haluaisin lukupiirin jonotuslistalle.' },
    subject: 'Ensimmäinen japanin tunti', subjectCompany: 'Japania yritykselle', subjectCourse: 'Verkkokurssi yritykselle tai koululle',
    ask: ['Kysy verkkokurssista', 'Kysy työpajasta Valenciassa'], alone: 'Varaa mieluummin yksityistunti',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'Lukupiiri on tarkoitettu tasosta N2 alkaen. Haluatko sen sijaan ilmaisen ensitunnin?', group: 'Lapsia ja nuoria opetan erikseen, ryhmän ulkopuolella. Haluatko sen sijaan ilmaisen ensitunnin?' }
  },
  privacy: {
    title: 'Tietosuoja | Mariko Furuya', desc: 'Mitä tietoja tämä sivusto käyttää ja miksi.',
    h1: 'Tietosuoja', service: 'Lomake kulkee Googlen palvelun kautta, joka kääntää sen minulle japaniksi.',
    cal: 'Varaukset kulkevat Cal.com-palvelun kautta. Se merkitsee ajan kalenteriini ja lähettää sinulle vahvistuksen.',
    pay: 'Jos maksat kortilla tai PayPalilla, maksu kulkee Stripen tai PayPalin kautta. En näe korttisi tietoja.',
    firebase: 'Sivusto on Googlen palvelimilla (Firebase Hosting). Väärinkäytösten havaitsemiseksi Google säilyttää kävijöiden IP-osoitteen muutaman kuukauden ajan. Google voi käsitellä tietoja myös Yhdysvalloissa.',
    items: [['Vastuuhenkilö', 'Mariko Furuya, japaninopettaja, Espanja.'],
      ['Mitä tietoja', 'Vain se, mitä kirjoitat lomakkeeseen. Käytän sitä vastatakseni sinulle ja järjestääkseni tunnit. Jos valitset WhatsAppin tai Gmailin, viesti kulkee sen palvelun kautta. Luen viestin japaniksi Google Kääntäjän avulla. En anna tietojasi kenellekään muulle.'],
      ['Oikeusperuste', 'Pyyntösi ja, jos aloitamme, tunteja koskeva sopimus (GDPR:n 6 artiklan 1 kohdan b alakohta).'],
      ['Kuinka kauan', 'Niin kauan kuin keskustelu tai kurssi kestää. Sen jälkeen poistan ne, paitsi sen, mikä minun on lain mukaan säilytettävä.'],
      ['Evästeet', 'Tämä sivusto ei käytä evästeitä eikä mittaa käyntejäsi. Jos muutat kieltä, tekstin kokoa tai tummaa tilaa, selaimesi muistaa sen. Jos vaihdat kieltä kirjoittaessasi, selaimesi säilyttää tekstisi ja valitut ajat tässä välilehdessä ja täyttää lomakkeen kerran. Kymmenen minuutin kuluttua se ei enää käytä niitä. Kirjasimet ja kuvat tulevat sivustolta itseltään.'],
      ['Palvelin', 'Sivusto on GitHub Pagesissa. GitHub voi tallentaa kävijöiden IP-osoitteen turvallisuussyistä. GitHub ja Google voivat käsitellä tietoja myös Yhdysvalloissa.'],
      ['Oikeutesi', 'Voit pyytää minua näyttämään, korjaamaan tai poistamaan tietosi, lähettämään sinulle kopion tai rajoittamaan tietojen käyttöä. Voit myös vastustaa niiden käyttöä tai valittaa Espanjan tietosuojaviranomaiselle (AEPD).']]
  },
  kana: {
    title: 'Tulostettava hiragana- ja katakanataulukko | Mariko Furuya',
    desc: 'Hiragana- ja katakanataulukko ääntämisohjeineen, ilmainen tulostettava. Peitä ääntämys punaisella kalvolla, kuuntele merkit ja kertaa.',
    h1: 'Hiragana- ja katakanataulukko',
    lead: 'Tässä ovat kummankin tavukirjoituksen 46 perusmerkkiä, ääntämys punaisella. Voit tulostaa taulukon ilmaiseksi.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Peitä punainen kalvolla ja lausu jokainen merkki. Jos laitteessasi on japanilainen ääni, napauta merkkiä, niin kuulet sen.',
    print: 'Tulosta taulukko', link: 'Lue ensimmäinen sanasi',
    h2: 'Näin opit ne',
    p: ['Aloita yhdellä rivillä päivässä: a, i, u, e, o. Kirjoita jokainen merkki viisi kertaa ja sano äänne ääneen.',
      'Hiraganalla kirjoitetaan japanilaisia sanoja ja kielioppia, katakanalla muista kielistä tulleita sanoja, kuten <span lang="ja">ラーメン</span>.',
      'Kaksi pientä viivaa muuttaa äänteen: <span lang="ja">か</span> (ka) on silloin <span lang="ja">が</span> (ga). Pieni ympyrä tekee merkistä <span lang="ja">は</span> (ha) merkin <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Varaa ilmainen tunti', pick: 'Valitse aika', hint: 'Voit merkitä enintään kolme. Vahvistan niistä yhden viestillä.',
    zone: 'Ajat: {x}', change: 'Vaihda aikavyöhyke', none: 'Eikö mikään sovi? Kirjoita viestiin, milloin sinulle sopii.', remove: 'Poista',
    live: 'Aika varataan heti.', loading: 'Haetaan vapaita aikoja…', go: 'Varaa tunti', done: 'Tunti on varattu',
    doneP: 'Saat sähköpostin, jossa on videopuhelun linkki. Sen kautta voit myös vaihtaa tai perua ajan.', taken: 'Aika ehdittiin juuri varata. Valitse toinen.'
  },
  pay: {
    title: 'Tuntien maksaminen | Mariko Furuya',
    desc: 'Sivu Mariko Furuyan japanin tuntien maksamiseen.',
    h1: 'Tuntien maksaminen', lead: 'Valitse, mistä olemme sopineet.', first: ['Emmekö ole vielä jutelleet?', 'Varaa ilmainen tunti'],
    what: 'Mistä maksat', other: 'Muu summa', amount: 'Summa euroina', badAmount: 'Kirjoita summa näin: 85 tai 85,50.', badLink: 'En tunnistanut tätä maksulinkkiä. Valitse tuntisi ja tarkista loppusumma.', month: '{x} kuukaudessa', total: 'Yhteensä',
    card: 'Maksa kortilla', cardP: 'Stripen suojattu sivu avautuu. Maasta riippuen voit käyttää myös Apple Payta tai Google Payta. En näe korttisi tietoja.',
    renew: 'Kuukausisopimus veloitetaan joka kuukausi, kunnes lopetat sen.', once: 'Summa on valmiiksi täytetty. Mikään ei uusiudu automaattisesti.', paypal: 'Maksa PayPalilla', bizum: 'Bizum (Espanja): {x}',
    plan: 'Viikoittaiset tunnit', by: { card: 'kortilla', transfer: 'tilisiirrolla', paypal: 'PayPalilla', bizum: 'Bizumilla (Espanja)' },
    askP: 'Voit maksaa {byMessage}. Pyydä tiedot minulta. Lähetän ne viestillä.', askWa: 'Pyydä tiedot WhatsAppilla', askMail: 'Pyydä tiedot sähköpostilla',
    hello: 'Hei, Mariko. Haluan maksaa: {x}. Lähettäisitkö tiedot?',
    stopH2: 'Sopimuksen lopettaminen tai peruuttaminen', stopP: 'Voit lopettaa kuukausisopimuksen jokaisen kuun lopussa. Ensimmäisten 14 päivän aikana voit peruuttaa sopimuksen. Silloin maksat jokaisesta pidetystä tunnista neljäsosan kuukausihinnasta.', stopEx: 'Kun {oneMonth}:n sopimuksestasi on pidetty yksi tunti, maksat {perLesson}. Palautan sinulle loput {refund}.',
    withdrawH2: 'Sopimuksen peruuttaminen', withdrawP: 'Ensimmäisten 14 päivän aikana voit peruuttaa sopimuksen. Silloin maksat vain pidetyistä tunneista.',
    stopWhat: 'Haluan', stops: ['lopettaa sopimuksen kuun lopussa', 'peruuttaa sopimuksen'], stopHello: 'Hei, Mariko. Olen {n}. Haluan {x}.',
    stopWa: 'Vahvista WhatsAppilla', stopMail: 'Vahvista sähköpostilla', portal: 'Katso tai lopeta kuukausimaksu'
  }
};
