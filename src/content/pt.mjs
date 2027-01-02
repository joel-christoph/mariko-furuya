export default {
  code: 'pt', name: 'Português', og: 'pt_PT', compact: true,
  slugs: { home: '', mini: 'mini-aula', kana: 'tabela-hiragana-katakana', contact: 'contacto', privacy: 'privacidade', pay: 'pagar' },
  ui: {
    skip: 'Ir para o conteúdo', menu: 'Menu', language: 'Idioma', newTab: 'abre num novo separador', more: 'Mais páginas', source: 'Fonte',
    place: 'Online em todo o mundo, presencial a pedido', here: 'Este site em português', size: 'Tamanho da letra', smaller: 'Letra mais pequena', larger: 'Letra maior', dark: 'Modo escuro', light: 'Modo claro',
    nav: { 'home#prices': 'Preços', mini: 'Miniaula', 'home#me': 'Sobre mim', kana: 'Hiragana' },
    cta: 'Primeira aula grátis', ctaLong: 'Marque {firstLessonMinutes} minutos grátis', tryMini: 'Faça uma aula de 5 minutos', speaks: 'Dou aulas em inglês, espanhol, francês, alemão, neerlandês e japonês.',
    sheetGrip: 'Deslize a folha vermelha', sheetName: 'Folha vermelha', sheetOn: 'As soluções estão tapadas', sheetOff: 'As soluções estão visíveis', sheetCover: 'Tapar o vermelho', sheetUncover: 'Retirar a folha',
    listen: 'Ouvir', voice: 'A voz é a voz automática do seu dispositivo.', noVoice: 'O seu dispositivo não tem voz japonesa. Na primeira aula, vai ouvir-me a mim.'
  },
  foot: { kana: 'Tabela de hiragana e katakana', mini: 'Miniaula', contact: 'Contacto', privacy: 'Privacidade', pay: 'Pagar as aulas' },
  home: {
    title: 'Aulas de japonês online com professora nativa | Mariko Furuya',
    desc: 'Aulas de japonês online com professora nativa, coautora de uma gramática da Fundação Japão em Madrid. Para uma ou duas pessoas. Primeira aula grátis.',
    h1: 'Fale japonês desde a primeira aula',
    lead: 'Sou a Mariko, professora japonesa com mais de 15 anos de experiência. Diga-me uma frase que gostaria de dizer e praticamo-la na aula. Explico em inglês, espanhol, francês, alemão ou neerlandês.',
    after: 'Uma aula avulsa custa {one}. Quatro aulas por mês custam {oneMonth}.', afterLink: 'Preços para dois e para grupos',
    proof: ['{rating} de 5 em {count} opiniões de alunos', 'Coautora de <cite>Marugoto Gramática B1-2</cite>, Fundação Japão, Madrid'],
    study: {
      q: 'Já conhece esta palavra. O que diz?',
      cells: [['え', 'e'], ['も', 'mo'], ['じ', 'ji']], pic: 'emoji', word: 'emoji',
      note: 'No Japão, muitos livros de estudo trazem as soluções a vermelho. Debaixo de uma folha vermelha, o vermelho desaparece. É assim que se revê a matéria.',
      done: 'Emoji. Acabou de ler a sua primeira palavra em japonês.', doneCta: 'Continuar com a miniaula'
    },
    goals: {
      h2: 'Para que quer aprender japonês?',
      items: [
        ['tea', 590, 435, 'Para falar e ler', 'Começa do zero ou retoma o que já sabia. Conta-me a sua semana em japonês e daí nasce a gramática. Mais tarde, lemos contos.', 'Ver os preços', 'home#prices'],
        ['torii', 610, 450, 'Para viajar ao Japão', 'Traga o seu itinerário e ensaiamos como comprar um bilhete, reservar uma mesa e perceber a resposta.', 'O Japão em seis aulas', 'contact?goal=1'],
        ['brush', 570, 452, 'Para passar no JLPT', 'Trabalhamos com perguntas como as do exame. Aprende a ver que pista elimina cada resposta.', 'Preparar o exame', 'contact?goal=2']
      ]
    },
    me: {
      h2: 'Olá, sou a Mariko',
      p: ['Estudei Literatura Japonesa na Universidade Meiji, em Tóquio. Hoje vivo em Espanha.',
        'Na universidade, em Munique, os meus alunos escreviam em japonês sobre restaurantes que conheciam. Lembramo-nos melhor de como se diz «estava delicioso» quando ainda vemos o prato.',
        'Nas aulas falamos japonês desde o primeiro dia. Se algo não ficar claro, explico em inglês ou em espanhol.'],
      list: [['Sou coautora de <cite>Marugoto Gramática B1-2</cite>, a gramática em espanhol da Fundação Japão', 'marugoto'],
        ['Dei aulas na LMU e na Universidade Técnica de Munique', null],
        ['Concluí uma formação de 420 horas para ensinar japonês a estrangeiros', null]]
    },
    reviews: {
      h2: 'O que dizem os meus alunos',
      quote: '«Com as aulas dela, os progressos não se fazem esperar.»', by: 'Um aluno no Tusclasesparticulares. Traduzido do francês.',
      p: 'Elogiam também a paciência, as aulas práticas e o facto de falarmos japonês desde o início.',
      line: '{rating} de 5 em {count} opiniões'
    }
  },
  prices: {
    h2: 'Preços',
    head: ['Aula', '1 pessoa', '2 pessoas'], each: '{x} por aula', pp: '{x} por pessoa', both: '{x} por pessoa e por aula',
    rows: [['Todas as semanas, à hora que escolher', '4 aulas de 60 minutos por mês', '{oneMonth}', '{twoMonth}'],
      ['Uma aula avulsa', '60 minutos', '{one}', '{two}'],
      ['O Japão em seis aulas', '6 aulas de 60 minutos antes da viagem', '{oneTrip}', '{twoTrip}'],
      ['Viver no Japão, doze aulas', '12 aulas de 60 minutos antes da mudança', '{oneLive}', '{twoLive}']],
    more: [['group', 'Grupo de 3 a 6.', '4 aulas de 60 minutos por mês. Preço por pessoa.', '{groupMonth}', 'Lista de espera', 'contact?wait=group'],
      ['club', 'Clube de leitura em japonês, a partir do N2.', 'Uma vez por mês, 90 minutos, de 4 a 8 pessoas. Preço por pessoa.', '{readingClub}', 'Lista de espera', 'contact?wait=club'],
      ['kids', 'Crianças e adolescentes.', '4 aulas de 45 minutos por mês.', '{kidsMonth}', '', ''],
      ['languages', 'Espanhol, francês e alemão.', '4 aulas de 60 minutos por mês.', '{oneMonth}', 'Primeira aula grátis', 'contact?goal=10'],
      ['company', 'Empresas e escolas.', '60 minutos online, até 6 pessoas.', 'desde {companyFrom}', 'Pedir um curso online', 'contact?goal=6'],
      ['workshop', 'Workshop em Valência.', 'Meio dia para empresas, escolas e associações.', 'desde {workshopFrom}', 'Pedir um workshop em Valência', 'contact?goal=6'],
      ['gift', 'Cartão-presente.', 'Uma aula, um mês ou um curso. Válido por três anos.', 'desde {one}', 'Pedir um cartão', 'contact?goal=9']],
    next: 'Próximo grupo: {level}, {date}, {time} (hora de Espanha). Vagas: {places}.', zero: 'do zero',
    note: 'Preços de {year} para novos alunos. Pode cancelar uma aula sem custos até 24 horas antes e deixar o plano no fim de cada mês.',
    fx: 'O pagamento é em euros. O valor na sua moeda é aproximado.'
  },
  terms: { fifthTwo: 'Para duas pessoas custa {x}.', makeUp: 'Se cancelar a tempo, passamos a aula para outro dia nos {x} dias seguintes.' },
  faqs: {
    h2: 'Perguntas frequentes',
    items: [
      ['Posso começar sem saber ler japonês?', 'Sim. Começamos com uma apresentação simples. Os primeiros carateres chegam com as palavras que já usa.'],
      ['Em que língua são as aulas?', 'Praticamos em japonês. Explico em inglês, espanhol, francês, alemão ou neerlandês. Não falo português, mas pode escrever-me em português.'],
      ['Posso ter aulas a partir de outro país?', 'Sim, a partir de qualquer país. O formulário mostra-me os seus horários na hora de Espanha. O preço é igual em todo o lado.'],
      ['Como se paga?', 'Por {by}. O plano paga-se no início do mês. A primeira aula é grátis.'],
      ['E se o mês tiver cinco semanas?', 'O plano inclui quatro aulas. Na quinta semana descansa ou acrescenta uma aula por {perLesson}.{fifthTwo}'],
      ['O que preciso para uma aula online?', 'Um computador ou tablet com câmara, ligação à internet e um caderno.'],
      ['Há limite de idade?', 'Não. Os meus alunos tinham entre 12 e 93 anos.'],
      ['E se tiver de cancelar uma aula?', 'É grátis até 24 horas antes. Se avisar mais tarde, paga metade.{makeUp}'],
      ['Com que livro trabalhamos?', 'Depende do seu nível e do seu objetivo. Conheço bem o método <cite>Marugoto</cite>, porque sou coautora da sua gramática em espanhol para o nível B1-2.'],
      ['Somos dois e não temos o mesmo nível. Podemos ter aulas juntos?', 'Sim, se a diferença for pequena. Vemos isso na primeira aula.']
    ]
  },
  steps: [['一', 'ichi', 'Escreve-me', 'Diga-me o que quer conseguir e que horas lhe convêm.'],
    ['二', 'ni', 'Temos a primeira aula', 'É online, dura {firstLessonMinutes} minutos e é grátis.'],
    ['三', 'san', 'Recebe um plano', 'Proponho o que trabalhar e a que horas. A decisão é sua.']],
  talk: { h2: 'O que gostaria de dizer em japonês?', p: 'Conte-me o seu objetivo, também em português. Respondo eu mesma.' },
  mini: {
    title: 'Miniaula de japonês grátis, em 5 minutos | Mariko Furuya',
    desc: 'Um pouco de japonês em cinco minutos: leia uma palavra, diga como estava o ramen e apanhe o comboio certo. Grátis e sem registo.',
    h1: 'Uma miniaula de japonês',
    lead: 'Leia uma palavra, diga como estava o ramen e apanhe o comboio certo. São cinco minutos, sem registo.',
    read: { h2: 'Ler', p: 'É um prato que conhece. Olhe para os carateres, pense e deslize a folha.', long: 'alonga', note: 'Estes carateres chamam-se katakana. Servem para palavras que vêm de outras línguas.', done: 'Rāmen. O traço alonga a vogal anterior.' },
    taste: { h2: 'Dizer como estava', p: 'Ontem comeu ramen em Tóquio. Hoje perguntam-lhe como estava. Escolha uma frase e veja como muda o final.' },
    say: [['Estava delicioso', 'おいし', 'かった', 'Rāmen wa oishikatta desu.', '<b lang="ja">おいしい</b> significa «delicioso». Para falar de ontem, o último <b lang="ja">い</b> passa a <b lang="ja">かった</b>.'],
      ['Estava picante', 'から', 'かった', 'Rāmen wa karakatta desu.', '<b lang="ja">からい</b> significa «picante». O final muda da mesma maneira.'],
      ['Não estava picante', 'から', 'くなかった', 'Rāmen wa karaku nakatta desu.', 'Para dizer que não, o último <b lang="ja">い</b> passa a <b lang="ja">くなかった</b>.'],
      ['Não estava bom', 'おいし', 'くなかった', 'Rāmen wa oishiku nakatta desu.', 'O final é o mesmo que em «não estava picante». Já sabe dizer o que achou de um prato.']],
    train: { h2: 'Apanhar o comboio', p: 'Está na plataforma. Pergunta se este comboio vai para Quioto.', you: 'Eu', staff: 'Funcionário', q: 'O que faz?', opts: ['Entro neste comboio', 'Espero pelo próximo'], right: 'Certo. <b lang="ja">いいえ</b> é «não». <b lang="ja">次の電車</b> é «o próximo comboio».', wrong: 'Esse comboio não vai para Quioto. A resposta começa com <b lang="ja">いいえ</b>, que significa «não». Tente outra vez.' },
    test: { h2: 'Verificar', p: 'São quatro perguntas. Se falhar uma, volta ao passo que a explica.' },
    start: 'Começar',
    check: [['Como se lê?', 'ラーメン', ['rāmen', 'tāmen', 'rāson', 'nāmen'], 1], ['«Estava delicioso»', '', ['おいしかったです', 'おいしくなかったです', 'からかったです', 'おいしいです'], 2], ['«Não estava picante»', '', ['からくなかったです', 'からかったです', 'おいしくなかったです', 'からいです'], 2], ['O que significa?', '次の電車', ['o próximo comboio', 'este comboio', 'o último comboio', 'o comboio para Quioto'], 3]],
    ok: 'Certo!', no: 'Quase. A resposta é:', back: 'Voltar ao passo {n}', done: 'Leu uma palavra, deu a sua opinião e apanhou o comboio em japonês.', doneP: 'Na primeira aula dizemos tudo em voz alta. É grátis e dura {firstLessonMinutes} minutos.', again: 'Repetir as perguntas', next: 'Seguinte'
  },
  test: { nojs: 'Esta parte precisa de JavaScript. Também a pode fazer comigo na primeira aula.' },
  contact: {
    heads: { company: 'Peça um orçamento', gift: 'Ofereça aulas de japonês', wait: 'Inscreva-se na lista de espera' },
    title: 'Marque a primeira aula de japonês grátis | Mariko Furuya',
    desc: 'Marque a primeira aula de japonês com Mariko Furuya: {firstLessonMinutes} minutos online, grátis. Diga-me o seu objetivo, o seu nível e os seus horários.',
    goal: 'O que lhe interessa?', goals: ['Japonês do zero', 'Japonês para uma viagem', 'Japonês para o JLPT', 'Conversar ou retomar o japonês', 'Ler literatura japonesa', 'Japonês para os meus filhos', 'Japonês para a minha empresa ou escola', 'Outro assunto', 'Japonês para viver no Japão', 'Um presente para alguém', 'Outra língua: espanhol, francês ou alemão'],
    level: 'Nível', levels: ['nenhum', 'leio kana', 'N5', 'N4', 'N3', 'N2 ou superior', 'não sei'],
    people: 'Quem aprende', peoples: ['uma pessoa', 'duas pessoas', 'um grupo'], choose: 'Escolha',
    tz: 'Fuso horário', explain: 'Língua das explicações',
    when: 'Tenho tempo',
    name: 'Nome', parent: 'O seu nome (mãe, pai ou tutor)', email: 'E-mail', message: 'Mensagem', optional: 'opcional', hint: 'Por exemplo: viajo em abril com a minha irmã.',
    any: 'Escreva na língua que quiser. A mensagem leva também um resumo em japonês para mim.',
    consent: 'Uso estes dados apenas para lhe responder.', privacy: 'Privacidade',
    submit: 'Enviar', byWa: 'Enviar por WhatsApp', byMail: 'Abrir o rascunho do e-mail', mailNote: ['Carregue em «Enviar» no seu programa de e-mail.', 'Confirmo a hora eu mesma.'], required: 'Preencha este campo.', badEmail: 'Escreva um endereço completo, por exemplo ana@mail.pt.',
    ready: 'A sua mensagem está pronta', readyP: 'Se nada se abriu, escolha aqui como a enviar.', mail: 'E-mail', copy: 'Copiar a mensagem', copied: 'Copiado', edit: 'Alterar algo',
    sent: 'Mensagem enviada', sentP: 'Respondo por e-mail.', failed: 'A mensagem não seguiu. Escolha aqui outra forma de a enviar.',
    direct: 'Prefere escrever sem formulário?', nojs: 'O formulário não funciona neste navegador. Escreva-me por aqui:',
    giftFields: ['O que quer oferecer', 'Para (nome no cartão)', 'Tem de chegar até', 'De (o seu nome)'],
    /* For companies: how many, what for, an example, by when, who writes */
    companyFields: ['Número de pessoas', 'Para que precisam do japonês', 'Por exemplo: recebemos visitas de Osaka e escrevemos e-mails aos colegas.', 'Para quando', 'Nome e empresa ou escola'],
    badDate: 'Escolha hoje ou um dia posterior.',
    /* What happens after the message, when it is a gift, for a company or for a waiting list */
    next: {
      gift: [['Escreve-me', 'Diga-me para quem é e o que quer oferecer.'], ['Recebe o cartão', 'Depois do pagamento, envio-o por WhatsApp ou por e-mail. Pode imprimi-lo ou reencaminhá-lo.'], ['A data de início é livre', 'Quem o recebe escreve-me e escolhe a hora. O cartão é válido por três anos.']],
      company: [['Escreve-me', 'Se ainda não houver data, deixe esse campo vazio.'], ['Recebe um orçamento', 'Proponho um curso ou um workshop e digo-lhe o preço total.'], ['Escolhemos as datas', 'As aulas são online. Em Valência também dou workshops presenciais.']],
      wait: [['Escreve-me', 'Diga-me que nível tem e que horas lhe convêm.'], ['O grupo forma-se', 'Quando houver pessoas suficientes do seu nível, escrevo-lhe com o dia e a hora.'], ['A decisão é sua', 'Nessa altura diz-me sim ou não. A lista de espera é gratuita.']]
    },
    gifts: ['Uma aula', 'Um mês, 4 aulas', 'O Japão em seis aulas', 'O Japão em seis aulas, para dois'],
    hello: 'Olá, Mariko. Gostaria de aprender japonês.',
    wait: 'Lista de espera', waitHint: 'Por exemplo: posso às terças e quintas à noite, a partir de março.',
    companyLead: 'Diga-me quantas pessoas são, o que precisam de fazer em japonês e para quando. Respondo com uma proposta e um preço total.',
    giftLead: 'Diga-me o nome e para que dia precisa do cartão. Respondo eu mesma.',
    hellos: { gift: 'Olá, Mariko. Gostaria de oferecer aulas de japonês.', companies: 'Olá, Mariko. Tenho interesse em aulas de japonês para uma empresa.', kids: 'Olá, Mariko. Tenho interesse em aulas de japonês para crianças.' },
    waits: { group: 'Gostaria de entrar na lista de espera para um grupo.', club: 'Gostaria de entrar na lista de espera do clube de leitura.' },
    subject: 'Primeira aula de japonês', subjectCompany: 'Japonês para uma empresa', subjectCourse: 'Curso online para uma empresa ou escola',
    ask: ['Pedir um curso online', 'Pedir um workshop em Valência'], alone: 'Prefiro marcar uma aula particular',
    /* A line in the place of a waiting list that does not go with the goal or the level */
    instead: { club: 'O clube de leitura é para pessoas a partir do N2. Prefere uma primeira aula grátis?', group: 'Dou aulas a crianças e adolescentes à parte, fora do grupo. Prefere uma primeira aula grátis?' }
  },
  privacy: {
    title: 'Privacidade | Mariko Furuya', desc: 'Que dados este site usa e para quê.',
    h1: 'Privacidade', service: 'O formulário passa por um serviço da Google que o traduz para japonês.',
    cal: 'As marcações passam pelo Cal.com, que regista a hora no meu calendário e lhe envia a confirmação.',
    pay: 'Se pagar com cartão ou PayPal, o pagamento passa pelo Stripe ou pelo PayPal. Eu não vejo os dados do seu cartão.',
    firebase: 'O site está nos servidores da Google (Firebase Hosting). Para detetar abusos, a Google guarda o endereço IP dos visitantes durante alguns meses. A Google pode tratar dados também nos Estados Unidos.',
    items: [['Responsável', 'Mariko Furuya, professora de japonês, Espanha.'],
      ['Dados usados', 'Só os que escreve no formulário. Servem para lhe responder e organizar as aulas. Se escolher WhatsApp ou Gmail, a mensagem passa por esse serviço. Para a ler em japonês, uso o Google Tradutor. Não dou os seus dados a mais ninguém.'],
      ['Base legal', 'O seu pedido e, se começarmos, o contrato das aulas (artigo 6.º, n.º 1, alínea b) do RGPD).'],
      ['Durante quanto tempo', 'Enquanto durar a conversa ou o curso. Depois apago-os, salvo os que a lei obrigue a guardar.'],
      ['Cookies', 'Este site não usa cookies nem mede as suas visitas. Se mudar o idioma, o tamanho da letra ou o modo escuro, o seu navegador lembra-se disso. Se mudar de idioma enquanto escreve, o seu navegador guarda o seu texto e as horas escolhidas neste separador e preenche o formulário uma vez. Depois de dez minutos, já não os usa. As letras e as imagens vêm do próprio site.'],
      ['Alojamento', 'O site está no GitHub Pages. O GitHub pode registar o endereço IP dos visitantes por segurança. O GitHub e a Google podem tratar dados também nos Estados Unidos.'],
      ['Os seus direitos', 'Pode pedir-me para ver, corrigir ou apagar os seus dados, para receber uma cópia ou para limitar o seu uso. Também pode opor-se a esse uso ou reclamar junto da autoridade espanhola de proteção de dados (AEPD).']]
  },
  kana: {
    title: 'Tabela de hiragana e katakana para imprimir | Mariko Furuya',
    desc: 'Tabela de hiragana e katakana com pronúncia, para imprimir grátis. Tape as leituras com a folha vermelha, ouça cada caráter e reveja.',
    h1: 'Tabela de hiragana e katakana',
    lead: 'São os 46 carateres básicos de cada silabário, com a leitura a vermelho. Pode imprimir a tabela grátis.',
    hira: 'Hiragana', kata: 'Katakana', how: 'Tape o vermelho com a folha e diga cada leitura. Se o seu dispositivo tiver voz japonesa, toque num caráter para o ouvir.',
    print: 'Imprimir a tabela', link: 'Ler a sua primeira palavra',
    h2: 'Como aprendê-los',
    p: ['Comece com uma linha por dia: a, i, u, e, o. Escreva cada caráter cinco vezes e diga o som em voz alta.',
      'O hiragana serve para as palavras japonesas e a gramática. O katakana serve para palavras de outras línguas, como <span lang="ja">ラーメン</span>.',
      'Dois tracinhos mudam o som: <span lang="ja">か</span> (ka) passa a <span lang="ja">が</span> (ga). Um pequeno círculo transforma <span lang="ja">は</span> (ha) em <span lang="ja">ぱ</span> (pa).']
  },
  book: {
    h1: 'Marque a sua aula grátis', pick: 'Escolha uma hora', hint: 'Pode marcar até três. Confirmo uma por mensagem.',
    zone: 'Horas em {x}', change: 'Mudar o fuso horário', none: 'Nenhuma lhe convém? Escreva na mensagem quando pode.', remove: 'Retirar',
    live: 'A hora fica logo marcada.', loading: 'A procurar horas livres…', go: 'Marcar a aula', done: 'Aula marcada',
    doneP: 'Recebe um e-mail com a ligação para a videochamada. A partir daí também pode mudar ou cancelar a hora.', taken: 'Essa hora acabou de ser ocupada. Escolha outra.'
  },
  pay: {
    title: 'Pagar as aulas | Mariko Furuya',
    desc: 'Página para pagar as aulas de japonês com Mariko Furuya.',
    h1: 'Pagar as aulas', lead: 'Escolha o que combinámos.', first: ['Ainda não falámos?', 'Marque a aula grátis'],
    what: 'O que paga', other: 'Outro valor', amount: 'Valor em euros', badAmount: 'Escreva o valor assim: 85 ou 85,50.', badLink: 'Não reconheci esta ligação de pagamento. Escolha a sua aula e confirme o total.', month: '{x} por mês', total: 'Total',
    card: 'Pagar com cartão', cardP: 'Abre-se a página segura do Stripe. Conforme o país, também pode pagar com Apple Pay ou Google Pay. Eu não vejo os dados do seu cartão.',
    renew: 'O plano é cobrado todos os meses até o terminar.', once: 'O valor já está preenchido. Nada se renova automaticamente.', paypal: 'Pagar com PayPal', bizum: 'Bizum (Espanha): {x}',
    plan: 'Plano semanal', by: { card: 'cartão', transfer: 'transferência', paypal: 'PayPal', bizum: 'Bizum (Espanha)' },
    askP: 'Pode pagar por {byMessage}. Peça-me os dados e envio-os por mensagem.', askWa: 'Pedir os dados por WhatsApp', askMail: 'Pedir os dados por e-mail',
    hello: 'Olá, Mariko. Quero pagar: {x}. Pode enviar-me os dados?',
    stopH2: 'Terminar o plano ou desistir do contrato', stopP: 'Pode terminar o plano no fim de cada mês. Nos primeiros 14 dias pode desistir do contrato. Nesse caso, paga um quarto do preço mensal por cada aula que já tivemos.', stopEx: 'Depois de uma aula do seu plano de {oneMonth}, paga {perLesson}. Devolvo-lhe os outros {refund}.',
    withdrawH2: 'Desistir do contrato', withdrawP: 'Nos primeiros 14 dias pode desistir do contrato. Nesse caso, paga apenas as aulas que já tivemos.',
    stopWhat: 'Quero', stops: ['terminar o plano no fim do mês', 'desistir do contrato'], stopHello: 'Olá, Mariko. Sou {n}. Quero {x}.',
    stopWa: 'Confirmar por WhatsApp', stopMail: 'Confirmar por e-mail', portal: 'Ver ou cancelar o pagamento mensal'
  }
};
