/**
 * Todas as strings visíveis ao usuário no site, em inglês.
 *
 * Este arquivo é a fonte de verdade para os textos do site. Os dicionários
 * em russo e espanhol na mesma pasta têm a mesma estrutura, e o tipo
 * deste objeto é o tipo contra o qual eles são verificados, de modo que uma chave
 * ausente ou renomeada faz o build falhar em vez de publicar uma página parcialmente traduzida.
 *
 * As strings que pertencem aos próprios guias não estão aqui. Elas ficam
 * nos arquivos MDX em `src/content/guides/<locale>/`, porque um guia é
 * um artigo e um artigo tem seu próprio arquivo.
  */

export const pt = {
  /** O nome deste idioma, neste idioma.  */
  localeName: 'Português',

  /** Descrição curta do site, usada em dados estruturados e meta tags.  */
  tagline: 'Calculadoras financeiras que mostram seus cálculos',
  description:
    'Calculadoras financeiras gratuitas para pagamentos de hipotecas, alugar versus comprar, juros compostos, salário líquido, impostos federais e quitação de dívidas. Todas as fórmulas são exibidas.',

  author: {
    role: 'Autor',
    bio: 'Trabalha com infraestrutura de TI — nuvem, CI/CD, infraestrutura como código — onde uma mudança que não pode ser verificada não é implementada. Manter ambientes de nuvem enxutos e pipelines de entrega rápidos é o trabalho diário; o mesmo padrão é aplicado neste site. A aritmética reside em um só lugar, as fórmulas são cobertas por testes unitários que as verificam em relação a números de empréstimos publicados, e cada número que vem de fora traz sua fonte e a data em que foi lido. Escreve os guias e mantém o motor de cálculo.',
  },

  reviewer: {
    role: 'Revisor financeiro',
    bio: 'Lê o conteúdo financeiro de um guia antes de ser publicado: os números, as premissas por trás deles e as fontes de onde vêm. O autor constrói o motor de cálculo; o revisor lê o resultado do outro lado, o lado de alguém que lida com dinheiro em vez de código. Seu nome aparece apenas nos guias que revisou.',
  },

  nav: {
    tools: 'Ferramentas',
    guides: 'Guias',
    sources: 'Fontes',
    about: 'Sobre',
  },

  footer: {
    taglineNote:
      'Cada fórmula é apresentada, cada premissa é sua.',
    calculatorsHeading: 'Calculadoras',
    siteHeading: 'Site',
    calculators: {
      'mortgage-payment': 'Pagamento de hipoteca',
      'amortization-calculator': 'Tabela de amortização',
      'rent-vs-buy': 'Alugar ou comprar',
      'compound-interest': 'Juros compostos',
      'net-pay': 'Salário líquido',
      'income-tax': 'Imposto de renda federal',
      'debt-payoff': 'Quitação de dívidas',
      'debt-snowball': 'Bola de neve',
      'debt-avalanche': 'Avalanche',
    },
    links: {
      guides: 'Guias',
      sources: 'Fontes',
      'editorial-team': 'Equipe editorial',
      about: 'Sobre',
      contact: 'Contato',
      privacy: 'Privacidade',
      terms: 'Termos',
    },
    cookieSettings: 'Configurações de cookies',
    note:
      '{name} publica cálculos e explicações, não conselhos financeiros. As ferramentas mostram a aritmética por trás de um número e as premissas por trás da aritmética. Elas não avaliam sua situação e não recomendam um curso de ação. Cada valor que uma ferramenta produz depende dos dados que você fornece — leia as premissas antes de confiar em qualquer resultado. © {founded}–{year} {name}.',
  },

  /** Strings que aparecem em mais de uma página.  */
  ui: {
    skipToContent: 'Ir para o conteúdo',
    home: 'Início',
    breadcrumb: 'Navegação estrutural',
    primaryNav: 'Principal',
    lastChecked: 'Última verificação',
    by: 'Por',
    whereNumbersComeFrom: 'De onde vêm os números',
    minRead: '{n} min de leitura',
    guidesCount: (n: number) => `${n} ${n === 1 ? 'guia' : 'guias'}`,
    calculate: 'Calcular',
    open: 'Abrir',
    allGuides: 'Todos os guias →',
    readTheGuide: 'Ler o guia',
    guidesThatGoDeeper: 'Guias que aprofundam o tema',
    commonQuestions: 'Perguntas frequentes',
    howThisIsCalculated: 'Como isso é calculado',
    whatThisCalculatorDoesNotDo: 'O que esta calculadora não faz',
    sources: 'Fontes',
    sourcesNote: 'Estas são as fontes primárias por trás dos números e do método neste guia.',
    calculatorsBehindThisGuide: 'Calculadoras relacionadas a este guia',
    relatedGuides: 'Mais guias sobre o tema',
    relatedCalculators: 'Outras calculadoras',
    published: 'Publicado',
    lastReviewed: 'Última revisão',
    reviewedBy: 'Revisado por',
    language: 'Idioma',
    languageSuggest: 'Esta página também está disponível em português.',
    languageSuggestSwitch: 'Ver em português',
    languageSuggestDismiss: 'Fechar',
    switchTheme: 'Alternar tema',
    switchToLight: 'Mudar para o tema claro',
    switchToDark: 'Mudar para o tema escuro',
    /*
      Shown under a field the site filled in from the region the request came
      from. The state is a default, not a fact about the reader, and the
      sentence says so.
    */
    detectedFromIp:
      'O estado é detectado pelo seu endereço IP e é aproximado: uma VPN, um proxy ou uma rede móvel podem apontar para o estado incorreto. O campo permanece editável.',
  },

  newsletter: {
    emailAddress: 'Endereço de e-mail',
    note: 'Cancele a inscrição com um clique em qualquer edição. O endereço é usado só para esta carta.',
    placeholder: 'you@example.com',
    subscribe: 'Inscrever-se',
  },

  home: {
    title: 'Calccents — calculadoras financeiras com fórmulas',
    description:
      'Calculadoras financeiras grátis: hipoteca, alugar ou comprar, juros compostos, salário líquido, imposto federal e dívidas. Todas as fórmulas à vista.',
    socialDescription:
      'Calculadoras grátis de hipoteca, aluguel, juros, salário, impostos e dívidas. Todas as fórmulas à vista.',
    eyebrow: 'Calculadoras financeiras',
    heading: 'Saiba o número antes de decidir',
    lede: 'O Calccents reúne nove calculadoras financeiras gratuitas — pagamento da hipoteca, tabela de amortização, alugar ou comprar, juros compostos, salário líquido, imposto de renda federal, quitação de dívidas, bola de neve e avalanche — e guias que explicam a aritmética por trás delas. Cada fórmula é escrita, cada premissa pertence a você e nenhuma página diz o que fazer com o resultado.',
    cta: 'Navegar pelas calculadoras',
    calculatorsEyebrow: 'As calculadoras',
    calculatorsHeading: 'Quais calculadoras o site oferece?',
    workHeading: 'Como cada valor mostra o seu cálculo?',
    workPoints: [
      'A fórmula fica ao lado da resposta, em linguagem simples e em símbolos.',
      'Cada número que vem de algum lugar traz sua fonte e sua data.',
      'Cada ferramenta declara o que não faz, com as mesmas palavras, logo abaixo do resultado.',
    ],
    workLink: 'Como o site é construído →',
    sampleMonthlyPayment: 'Pagamento mensal',
    samplePrincipalAndInterest: 'Principal e juros',
    samplePropertyTax: 'Imposto predial',
    sampleTotalInterest: 'Juros totais',
    calcTitle: 'Experimente: um pagamento mensal de hipoteca',
    calcHomePrice: 'Preço do imóvel',
    calcDown: 'Entrada',
    calcRate: 'Taxa de juros',
    calcTerm: 'Prazo',
    calcYears: '{n} anos',
    calcMonthly: 'Principal e juros mensais',
    calcLoan: 'Valor do empréstimo',
    calcTotalInterest: 'Juros totais',
    calcOpen: 'Abrir a calculadora completa',
    calcNote: 'Apenas principal e juros. Imposto predial, seguro e taxa de condomínio estão na calculadora completa.',
    statCalculators: 'calculadoras',
    statGuides: 'guias com os cálculos detalhados',
    statLanguages: 'idiomas',
    statSignups: 'cadastros para usar qualquer uma delas',
    guidesEyebrow: 'Guias',
    guidesHeading: 'O que os guias explicam?',
    newsletterHeading: 'Quer receber os cálculos na sua caixa de entrada?',
    newsletterLede:
      'Uma carta curta quando uma nova calculadora for lançada ou uma existente for revisada.',
    tldrLabel: 'Em resumo:',
    faqHeading: 'O que os leitores mais perguntam?',
    faq: [
      {
        q: 'O que é o Calccents?',
        a: 'O Calccents é um site gratuito com nove calculadoras financeiras (pagamento da hipoteca, tabela de amortização, alugar ou comprar, juros compostos, salário líquido, imposto de renda federal, quitação de dívidas, bola de neve e avalanche) e guias que explicam a aritmética por trás delas. Cada ferramenta mostra a fórmula, as premissas e as fontes.',
      },
      {
        q: 'As calculadoras são pagas ou exigem conta?',
        a: 'Não. Todas as calculadoras e guias são gratuitos, sem cadastro e sem conta. O site é financiado por anúncios, e os números que você digita em uma calculadora ficam no seu navegador.',
      },
      {
        q: 'O Calccents dá aconselhamento financeiro?',
        a: 'Não. O site publica cálculos e explicações, não recomendações. Uma ferramenta mostra a aritmética por trás de um número e as premissas por trás da aritmética; ela não avalia a sua situação nem diz qual opção escolher.',
      },
      {
        q: 'De onde vêm os números?',
        a: 'Cada fórmula aparece escrita ao lado do resultado, e cada valor que vem de fora do site, como uma faixa de imposto ou uma taxa de juros, traz a fonte primária e a data em que foi verificado. A página de fontes reúne todos.',
      },
      {
        q: 'Quem escreve e revisa os guias?',
        a: 'Cada guia informa o autor, a data de publicação e a data da última revisão; quando o guia passou por uma revisão financeira, o nome de quem revisou também aparece. A página da equipe editorial explica quem verifica o quê.',
      },
    ],
  },

  /*
   * The key visual in the hero and the illustration on each calculator card.
   *
   * The illustrations are drawn as inline SVG from the design tokens, so
   * they follow the light and the dark theme and carry no image request.
   * The alt text is here because the illustration is a picture of a chart,
   * and a screen reader needs to be told what the chart is about.
   */
  illustration: {
    mortgagePayment: 'Um saldo de hipoteca diminuindo ao longo do tempo, com os juros pagos paralelamente',
    rentVsBuy: 'Duas linhas se cruzando: o custo do aluguel versus o custo da compra',
    compoundInterest: 'Um saldo aumentando cada vez mais rápido conforme os juros compostos incidem',
    netPay: 'Uma barra de salário bruto dividida em salário líquido e os descontos aplicados a ele',
    incomeTax: 'Uma pilha de faixas de imposto, cada uma mais larga que a de cima',
    debtPayoff: 'Dois conjuntos de barras, um para cada ordem em que as dívidas podem ser quitadas',
    amortizationSchedule: 'Um saldo de empréstimo caindo ao longo do tempo, com os juros e o principal ao lado',
    debtSnowball: 'Quatro saldos em fila, com o menor destacado primeiro',
    debtAvalanche: 'Quatro saldos em fila, com o mais caro destacado primeiro',
  },

  heroVisual: {
    label: 'Pagamento mensal',
    caption: 'Um exemplo resolvido, desenhado da mesma forma que a calculadora o desenha.',
  },

  /*
   * The labels around a result chart.
   *
   * The chart itself is drawn as inline SVG from the numbers the calculator
   * has already worked out, so nothing is re-computed for the picture and
   * the picture cannot disagree with the figures above it.
   */
  chart: {
    months: 'Meses',
    years: 'Anos',
    start: 'Agora',
    end: 'Fim',
    empty: 'O gráfico é preenchido assim que há um valor para desenhar.',
  },

  toolsIndex: {
    title: 'Calculadoras Financeiras Gratuitas',
    description:
      'Nove calculadoras gratuitas: hipoteca, amortização, alugar ou comprar, juros compostos, salário líquido, impostos e dívidas. Cada uma mostra sua fórmula.',
    heading: 'Calculadoras financeiras gratuitas',
    lede: 'Cada calculadora mostra a fórmula que utiliza, lista as premissas por trás do resultado e declara claramente o que não faz. Nenhum resultado pede endereço de e-mail ou cadastro.',
    whatTheseAre: 'O que são estas ferramentas',
    whatTheseAreBody: [
      'Estas são ferramentas aritméticas. Elas pegam os números que você fornece, aplicam uma fórmula publicada e devolvem o resultado com o cálculo detalhado. Uma calculadora de hipoteca aqui não conhece sua pontuação de crédito, sua renda ou qual credor está oferecendo o quê esta semana, e não tenta adivinhar.',
      'O motivo é simples: um número que você pode verificar vale mais do que um número que outra pessoa escolheu para você. Cada ferramenta aqui mostra a fórmula em símbolos, contém links para as fontes primárias por trás do método e traz uma data de revisão para que você possa ver quando foi verificada pela última vez.',
    ],
  },

  guidesIndex: {
    title: 'Guias',
    description:
      '{guides} sobre hipotecas, alugar ou comprar, juros compostos, salário, imposto de renda e dívidas, cada um com sua fórmula, premissas e fontes.',
    heading: 'Guias',
    lede: 'Explicações detalhadas da aritmética e das premissas por trás das calculadoras. Cada guia mostra a fórmula, contém links para as fontes primárias e traz uma data de revisão.',
    missingHeading: 'Faltando algo?',
    missingBody:
      'Os guias são escritos com base na aritmética que os leitores acham mais difícil de seguir. Se um conceito financeiro não estiver coberto aqui, diga-nos qual é e o que nele é confuso.',
    suggestTopic: 'Sugira um tópico',
    groups: {
      home: 'Casa e hipotecas',
      money: 'Salário, impostos e dívidas',
      renting: 'Alugar e comprar',
      investing: 'Investimentos',
    },
  },

  guide: {
    sourcesTitle: 'Fontes',
    sourcesNote: 'Estas são as fontes primárias por trás dos números e do método neste guia.',
  },

  about: {
    title: 'Sobre',
    description:
      'O que é este site, como ele é construído e as regras que ele segue para que cada número nele possa ser verificado.',
    heading: 'Sobre o {name}',
    lede: 'O {name} publica calculadoras financeiras e as explicações por trás delas. É um site pequeno com um propósito restrito: produzir um número que você possa conferir e mostrar o cálculo que o gerou.',
    isHeading: 'O que é este site',
    isBody: [
      'Nove calculadoras, {guides} e as fontes primárias por trás deles. As calculadoras utilizam os números que você fornece e aplicam uma fórmula publicada: a fórmula de amortização para um financiamento imobiliário e para a tabela de um empréstimo, uma comparação mês a mês de fluxo de caixa entre alugar e comprar, a fórmula de juros compostos para um saldo de poupança e a aritmética de quitação de dívidas nas duas ordens, imposto de renda e salário líquido.',
      'O site é financiado por publicidade gráfica, e isso define como ele é construído. As páginas carregam rápido e usam pouco JavaScript, então uma calculadora responde tão rápido num celular antigo quanto num computador. Nenhuma calculadora pede endereço de e-mail, e nenhum resultado fica bloqueado.',
    ],
    isNotHeading: 'O que este site não é',
    isNotBody: [
      'Não é uma corretora, não aceita solicitações e não ganha comissão de ninguém que clique em nada. Não há posicionamentos patrocinados, links de afiliados ou formulários de leads. A publicidade é apenas do tipo gráfica e nada mais, o que significa que a única coisa que a visita de um leitor paga é a atenção do próprio leitor.',
      'Nenhuma ferramenta aqui avalia suas circunstâncias. Uma calculadora de financiamento imobiliário que sugerisse "dê 20 por cento de entrada" estaria errada na maior parte do tempo, porque a resposta certa depende de coisas que a página não pode ver: suas outras economias, seu emprego, sua tolerância a um mês ruim. Portanto, cada ferramenta calcula e para por aí.',
    ],
    rulesHeading: 'As regras que o site segue',
    rules: [
      {
        label: 'Cada ferramenta declara seus limites.',
        body: 'Sob cada resultado, há um bloco listando o que a ferramenta não faz, com as mesmas palavras em todas as páginas.',
      },
      {
        label: 'Cada valor que vem de algum lugar possui uma fonte.',
        body: 'Os guias possuem links para a fonte primária e trazem a data em que os dados foram lidos. A aritmética do próprio site é mostrada na íntegra.',
      },
      {
        label: 'Cada página traz uma data de revisão.',
        body: 'Um guia que não é verificado há muito tempo informa isso.',
      },
      {
        label: 'Rascunhos por IA, revisão humana.',
        body: 'Ferramentas de redação ajudam com as palavras. Cada página publicada foi lida por uma pessoa que verificou os cálculos, as unidades e as afirmações.',
      },
    ],
    whoHeading: 'Quem administra isto',
    whoBody:
      '{name}. {bio} {reviewerName} lê o conteúdo financeiro dos guias antes de serem publicados. A {whoEditorialLink} estabelece o que a revisão verifica antes de uma página entrar no ar, e {whoCodeLink}: as fórmulas, os testes unitários e as verificações que impedem um lançamento com uma página quebrada.',
    whoEditorialLink: 'página editorial',
    whoCodeLink: 'o código é público',
    howHeading: 'Como as calculadoras funcionam',
    howBody:
      'A aritmética é executada no seu navegador. Não há servidor que receba os números que você digita, e nada sobre um cálculo é enviado a ninguém. As fórmulas são implementadas uma vez, em um só lugar, e cobertas por testes unitários que as verificam contra números de empréstimos publicados conhecidos e contra os invariantes que a matemática exige — que um cronograma some o valor emprestado, que um empréstimo encerre exatamente em zero, que um saldo sem juros cresça apenas pelos depósitos.',
    correctionsHeading: 'Correções',
    correctionsBody:
      'Se um número estiver errado, um link de fonte estiver inativo ou uma página se contradizer, isso é um defeito e deve ser corrigido. A {contactLink} diz como relatar um, e cada correção resulta em uma data de revisão alterada em vez de uma edição silenciosa.',
    contactLink: 'página de contato',
  },

  contact: {
    title: 'Contato',
    emailLine: 'Envie um e-mail para {email}.',
    description:
      'Como entrar em contato com o site sobre um número errado, um link quebrado, um tópico ausente ou um problema de publicidade.',
    heading: 'Contato',
    lede: 'Um endereço, lido por uma pessoa. As respostas levam alguns dias, geralmente mais tempo nas primeiras semanas após a publicação de uma página.',
    worthHeading: 'Sobre o que vale a pena escrever',
    worth: [
      {
        label: 'Um número incorreto.',
        body: 'Se um valor em uma página não corresponder ao seu próprio cálculo, envie os dados que você usou e o valor que você obteve. Isso é um defeito e será analisado.',
      },
      {
        label: 'Um link de fonte quebrado ou inativo.',
        body: 'As fontes são verificadas periodicamente, mas um link pode deixar de funcionar entre as verificações.',
      },
      {
        label: 'Um tópico que está faltando.',
        body: 'Os guias são escritos com base nos cálculos que os leitores consideram mais difíceis, portanto, uma lacuna geralmente é uma lacuna nesse cálculo.',
      },
      {
        label: 'Um problema com publicidade.',
        body: 'Vale a pena denunciar um anúncio que seja enganoso, quebre a página ou cubra o conteúdo. O site é financiado por publicidade gráfica, portanto, esse tipo de denúncia é levado a sério.',
      },
    ],
    nextHeading: 'O que acontece a seguir',
    nextBody:
      'Um valor denunciado é verificado com a fonte, e a página é alterada se o valor estiver incorreto. A data de revisão na página é atualizada quando o conteúdo é verificado, independentemente de algo ter mudado ou não, portanto, a data indica quando uma pessoa leu a página pela última vez.',
  },

  /**
   * The contact form.
   *
   * The statuses are keyed rather than ordered, because the script picks
   * one by key and the page carries all of them.
   */
  contactForm: {
    heading: 'Escreva uma mensagem',
    lede: 'O formulário envia uma mensagem para a pessoa que lê este site, e a resposta vai para o endereço que você escrever aqui.',
    nameLabel: 'Seu nome',
    emailLabel: 'Seu endereço de e-mail',
    subjectLabel: 'Sobre o que é',
    messageLabel: 'Sua mensagem',
    submit: 'Enviar a mensagem',
    note: 'A mensagem é enviada por e-mail e lida por uma pessoa.',
    statuses: [
      { key: 'sent', text: 'A mensagem foi enviada. Uma resposta será enviada para o endereço que você escreveu.' },
      { key: 'email', text: 'Esse endereço de e-mail não parece completo. Verifique-o e envie a mensagem novamente.' },
      { key: 'fields', text: 'Todos os campos precisam ser preenchidos.' },
      { key: 'rate', text: 'Várias mensagens foram enviadas deste endereço em um curto período. Aguarde um minuto e envie novamente.' },
      { key: 'failed', text: 'A mensagem não foi enviada. Escreva para o endereço acima.' },
    ],
  },

  sourcesPage: {
    title: 'Fontes',
    description:
      'Todas as fontes primárias nas quais este site se baseia para seus números e métodos, e o motivo de cada uma estar aqui.',
    heading: 'Fontes',
    lede: 'Cada número neste site vem de uma das organizações abaixo, ou de cálculos que o site mostra na íntegra. Nada é citado de postagens de blog, resumos ou relatos secundários.',
    whyHeading: 'Por que existe uma lista de fontes',
    whyBody: [
      'Um número sem fonte é uma afirmação. Estas páginas são escritas para pessoas que desejam verificar os cálculos por conta própria, o que só funciona se os dados originais estiverem a um clique de distância. Portanto, cada guia traz sua própria lista de fontes, e esta página é o índice de todas elas.',
      'A regra que o site segue é restrita de propósito: agências governamentais, o regulador de valores mobiliários, o banco central e as GSEs de hipotecas. Quando um número vem de uma pesquisa comercial, a página informa isso e nomeia a pesquisa.',
    ],
    howHeading: 'Como as fontes são usadas',
    how: [
      {
        label: 'Métodos e fórmulas',
        body: 'vêm da agência que publica o método. A fórmula de amortização está definida na própria orientação do CFPB; as regras de frequência de capitalização vêm do glossário da SEC; os limites de impostos vêm do ajuste anual de inflação do IRS.',
      },
      {
        label: 'Estatísticas publicadas',
        body: 'vêm da agência estatística que as produziu, com a data em que o número foi consultado.',
      },
      {
        label: 'Taxas de mercado',
        body: 'vêm da pesquisa que as publica, e elas são datadas na página, porque uma taxa de um mês diferente é um número diferente.',
      },
      {
        label: 'Números estaduais',
        body: 'vêm da Tax Foundation, que compila as faixas de imposto de renda a partir dos estatutos e formulários de cada estado, e as alíquotas de imposto predial a partir da American Community Survey que ela publica. As tabelas de chefe de família, a dedução do imposto de renda federal pago e os créditos estaduais vêm das declarações e das instruções dos próprios estados.',
      },
    ],
    sources: [
      {
        label: 'Consumer Financial Protection Bureau (CFPB) — hipotecas, crédito ao consumidor',
        url: 'https://www.consumerfinance.gov/',
      },
      {
        label: 'Internal Revenue Service (IRS) — faixas de imposto, ajustes de inflação, regras de aposentadoria',
        url: 'https://www.irs.gov/',
      },
      {
        label: 'Social Security Administration (SSA) — alíquotas de impostos sobre a folha de pagamento, base salarial, limite anual',
        url: 'https://www.ssa.gov/',
      },
      {
        label: 'Freddie Mac — Pesquisa do Mercado Primário de Hipotecas',
        url: 'https://www.freddiemac.com/pmms',
      },
      {
        label: 'Fannie Mae — pesquisa e comentários de mercado',
        url: 'https://www.fanniemae.com/research-and-insights',
      },
      {
        label: 'Department of Housing and Urban Development (HUD) — FHA, HECM, habitação justa',
        url: 'https://www.hud.gov/',
      },
      {
        label: 'Bureau of Labor Statistics (BLS) — Índice de Preços ao Consumidor',
        url: 'https://www.bls.gov/cpi/',
      },
      {
        label: 'Federal Reserve Board — dados de taxas de juros (H.15)',
        url: 'https://www.federalreserve.gov/releases/h15/',
      },
      {
        label: 'Securities and Exchange Commission (SEC) — Investor.gov',
        url: 'https://www.investor.gov/',
      },
      {
        label: 'Federal Reserve Bank of St. Louis (FRED) — séries de dados econômicos',
        url: 'https://fred.stlouisfed.org/',
      },
      {
        label: 'Bureau of Labor Statistics — calculadora de CPI e tabelas de dados',
        url: 'https://www.bls.gov/data/',
      },
      {
        label: 'Tax Foundation — Alíquotas e faixas de imposto de renda individual estadual, 2026',
        url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
      },
      {
        label: 'Tax Foundation — Impostos sobre a propriedade por estado e condado, 2026',
        url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
      },
      {
        label: 'Tax Foundation — Fatos e números 2026, alíquotas de imposto de renda individual estadual em 28 de abril de 2026',
        url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
      },
      {
        label: 'National Conference of State Legislatures (NCSL) — créditos fiscais de renda do trabalho e créditos fiscais por filhos estaduais',
        url: 'https://www.ncsl.org/human-services/',
      },
      {
        label: 'Tax Policy Center — alíquotas e créditos de imposto de renda estadual',
        url: 'https://taxpolicycenter.org/',
      },
      {
        label: 'Prenatal-to-3 Policy Impact Center — políticas estaduais de crédito tributário por filho',
        url: 'https://pn3policy.org/',
      },
    ],
  },

  editorial: {
    title: 'Equipe editorial',
    description:
      'Quem escreve os guias, quem os revisa e o que a revisão realmente verifica antes de uma página ser publicada.',
    heading: 'Equipe editorial',
    lede: 'Uma pessoa escreve os guias. Outra lê o conteúdo financeiro de cada guia antes de ser publicado. Esta página diz quem são, o que a revisão verifica e o que você mesmo pode conferir.',
    authorEyebrow: 'Autor',
    reviewerEyebrow: 'Revisor financeiro',
    checkEyebrow: 'O que você pode conferir',
    checkHeading: 'A aritmética é pública',
    checkBody:
      'O código por trás de cada calculadora está em um repositório público, com as fórmulas que ele implementa, os testes unitários que as verificam em relação a números publicados conhecidos e as verificações que bloqueiam uma versão com uma página quebrada. Você não precisa aceitar os números com base na confiança, e não precisa perguntar.',
    openRepository: 'Abrir o repositório',
    twoNamesHeading: 'Dois nomes, duas funções',
    twoNamesBody: [
      'Um nome escreve os guias e mantém o motor de cálculo. Outro lê o conteúdo financeiro de um guia antes de ser publicado, verificando os números, as premissas por trás deles e as fontes de onde vêm. As duas funções são separadas propositalmente: a pessoa que escreve um guia não é a pessoa que faz a leitura final.',
      'Onde um guia nomeia um revisor, essa é a pessoa que o revisou, e o nome aparece apenas naquele guia e em nenhum outro lugar. Uma revisão é uma declaração sobre uma página específica, portanto, ela está vinculada à página e não ao site como um todo.',
      'Todo o restante nesta página descreve o que a revisão verifica e o que você pode verificar sem perguntar a ninguém.',
    ],
    reviewHeading: 'O que a revisão verifica',
    reviewIntro:
      'Antes de um guia ser publicado, o revisor segue a mesma lista todas as vezes:',
    review: [
      {
        label: 'A aritmética.',
        body: 'Cada fórmula é conferida com a fonte de onde vem, e o exemplo prático no texto é recalculado do zero. Onde um número aparece no código, ambos são comparados.',
      },
      {
        label: 'As unidades.',
        body: 'Porcentagens contra decimais, meses contra anos, dólares contra milhares. A maioria dos erros em um documento financeiro é um erro de unidade.',
      },
      {
        label: 'Os casos extremos.',
        body: 'Uma taxa zero, um prazo zero, um valor negativo. Cada um é verificado para produzir uma resposta sensata em vez de uma mensagem de erro.',
      },
      {
        label: 'A redação.',
        body: 'A página não deve dizer o que você deve fazer. Ela explica o que um número significa e do que ele depende, e para por aí. Um guia que recomenda uma ação é reescrito.',
      },
      {
        label: 'As fontes.',
        body: 'Cada link é aberto, verificado quanto à afirmação à qual está vinculado e datado.',
      },
    ],
    toolsHeading: 'Como as ferramentas de redação são usadas',
    toolsBody: [
      'As ferramentas de redação auxiliam no texto. Elas não decidem o que uma página diz. Cada número, cada fórmula e cada afirmação é escrita ou verificada por uma pessoa, e nenhuma página é publicada sem a revisão acima. Uma ferramenta que produz um número plausível é exatamente o tipo de coisa que este processo existe para detectar.',
      'A verificação que detecta isso não é apenas humana. O motor de cálculo possui testes unitários que são executados a cada alteração e bloqueiam uma liberação se um número mudar: o cronograma deve somar o valor emprestado, o empréstimo deve ser encerrado exatamente em zero e a projeção período a período deve concordar com a fórmula de forma fechada em todas as frequências de capitalização. Um trecho de texto não pode falhar dessa maneira. Uma fórmula pode, e quando isso acontece, a compilação é interrompida.',
    ],
    datesHeading: 'Datas de revisão',
    datesBody:
      'Cada guia traz a data em que foi revisada pela última vez. Um guia cujo conteúdo depende de dados externos é revisado pelo menos duas vezes por ano; um guia que explica aritmética é revisado quando a fórmula por trás dele muda e, em qualquer caso, uma vez por ano. Quando uma página é revisada, a data muda, independentemente de o texto ter sido alterado ou não, portanto, a data informa quando uma pessoa leu a página pela última vez.',
    correctionsHeading: 'Correções',
    correctionsBody:
      'As correções são feitas de forma transparente. Uma página que foi corrigida mantém sua data de revisão atualizada e a correção é descrita no tópico de contato de onde veio. Um guia com um número incorreto é uma falha na revisão, não na redação, e o processo de revisão é o que muda.',
    contactLink: 'contato',
  },

  privacy: {
    title: 'Privacidade',
    description:
      'O que este site coleta, o que ele não coleta e quais provedores de publicidade e análise aparecem nas páginas.',
    heading: 'Privacidade',
    lede: 'A versão curta: os números que você digita em uma calculadora permanecem no seu navegador, e o site em si não mantém nenhum cookie de rastreamento.',
    calculatorsHeading: 'O que as calculadoras fazem com seus dados',
    calculatorsBody:
      'Nada. A aritmética é executada no seu navegador usando JavaScript que é baixado com a página. Os valores que você insere não são transmitidos para lugar nenhum, não são armazenados e não são visíveis para o site ou para qualquer outra pessoa. Fechar a aba os descarta.',
    stateHeading: 'Seu estado',
    stateBody:
      'Duas das calculadoras precisam de um dado estadual: a calculadora de imposto de renda federal, que adiciona um imposto de renda estadual ao federal, e a calculadora de alugar versus comprar, que inclui um imposto predial no custo de possuir uma casa. Quando uma dessas páginas é aberta, ela pergunta a este site de qual estado a solicitação veio. A resposta vem da rede a partir da qual o site é servido, que lê o estado do endereço da solicitação, e é usada para preencher um campo. Nada mais acontece com isso: a resposta não é armazenada, não é gravada em um cookie e não é enviada ao Google ou às análises de página do provedor de hospedagem. O estado é aproximado — uma VPN, um proxy ou uma rede móvel podem apontar para o estado errado — e o campo que ele preenche pode ser alterado ou limpo, caso em que a página mantém o valor que você digitou.',
    cookiesHeading: 'Cookies',
    cookiesBody:
      '{name} não define cookies próprios. As análises do próprio site rodam no Google Analytics 4, que o Google serve a partir de seus próprios domínios e que armazena um identificador primário no seu navegador para que uma visita possa ser distinguida da próxima. Esse identificador não é usado para publicidade e não é compartilhado com outros sites. As análises de página do provedor de hospedagem não armazenam nada no seu navegador: nenhum cookie, nenhum armazenamento local, nenhum identificador de qualquer tipo.',
    advertisingHeading: 'Publicidade',
    advertisingBody:
      'O site é financiado por publicidade gráfica servida pelo Google AdSense. O Google e seus parceiros podem definir cookies ou usar tecnologias semelhantes para servir e medir publicidade, e podem usá-los para exibir anúncios com base em suas visitas anteriores a este ou a outros sites. Você pode revisar e alterar suas escolhas em {adsSettingsLink}, e a explicação do próprio Google sobre como ele usa dados de sites e aplicativos que utilizam seus serviços está em {policiesLink}.',
    adsSettingsLink: 'Google Ads Settings',
    policiesLink: 'policies.google.com',
    analyticsPoliciesLink: 'policies.google.com',
    analyticsHeading: 'Análises',
    analyticsBody:
      'As visualizações de página são registradas com o Google Analytics 4, fornecido pelo Google a partir de googletagmanager.com. Os dados utilizados limitam-se à página, à fonte de referência e a uma localização aproximada de país ou cidade; o endereço IP é truncado em vez de armazenado na íntegra. Ele é usado para contar visitas e descobrir quais páginas são lidas. A explicação do próprio Google sobre como ele usa dados de sites e aplicativos que utilizam seus serviços está em {analyticsPoliciesLink}. O script funciona em todas as páginas no modo de consentimento (Consent Mode). Para um leitor no Espaço Econômico Europeu, no Reino Unido ou na Suíça, ele começa com os cookies desligados: até você aceitar na mensagem de consentimento do Google, ou se recusar, ele não define nem lê nenhum cookie e envia ao Google apenas um sinal sem cookies de que uma página foi vista, sem identificador que ligue uma visita à seguinte; o Google usa esses sinais para estimar as visitas que não consegue contar. Ao aceitar, a análise ativa seu cookie. Nos demais países o cookie de análise fica ativo desde a primeira página.',
    hostingAnalyticsHeading: 'Hospedagem e desempenho da página',
    hostingAnalyticsBody:
      'O site está hospedado na Cloudflare, e o Web Analytics da própria Cloudflare é executado em todas as páginas. Um pequeno script fornecido por static.cloudflareinsights.com mede a visualização da página: qual página foi aberta, de onde veio a visita, qual navegador e sistema operacional foram usados, o país de onde veio a solicitação e quanto tempo a página levou para carregar. O endereço IP é usado na borda da Cloudflare para determinar o país e é descartado lá, em vez de ser armazenado. O script não define cookies, não grava nada no armazenamento local e não cria nenhum identificador que possa rastreá-lo de uma página para a outra. O resultado é uma contagem de visualizações de página e visitas, e uma leitura da velocidade de carregamento das páginas. Como não armazena nada, ele não espera por nenhuma pergunta sobre cookies. Um leitor na União Europeia não é contabilizado: o script não é carregado para ele.',
    newsletterHeading: 'Newsletter',
    newsletterBody:
      'Se você se inscrever na newsletter, o endereço que você inserir será enviado ao Buttondown, o serviço que envia os e-mails, e armazenado lá para que a newsletter possa ser enviada. Esse endereço é usado para a newsletter e para nada mais, e todas as edições contêm um link para cancelar a inscrição.',
    appHeading: 'O aplicativo móvel',
    appBody:
      '{name} também existe como aplicativo para Android e iPhone, com as mesmas calculadoras e guias dentro dele. Os cálculos são feitos no telefone, sem conexão, e os valores que você insere não são enviados para lugar nenhum nem armazenados. O aplicativo não tem publicidade nem ferramentas de análise, não exige conta, não pede sua localização e não consulta o seu estado. Ele guarda duas configurações no telefone, o idioma e o tema claro ou escuro que você escolheu; elas não são enviadas para nós. Um link para uma página que não está no aplicativo, como o formulário de contato ou esta política, abre este site no seu navegador, e ali se aplica o restante desta página. As seções sobre o seu estado, cookies, publicidade, análise e hospedagem descrevem o site, não o aplicativo.',
    contactHeading: 'O formulário de contato',
    contactBody:
      'Se você escrever uma mensagem através do formulário de contato, o nome, o endereço de e-mail, o assunto e a própria mensagem são enviados por e-mail para a pessoa que administra o site e são mantidos nessa caixa de entrada. O formulário é disponibilizado a partir deste site e a resposta vai para o endereço que você escreveu, para que você possa continuar a conversa. O formulário não envia nada para o Google e não define nenhum cookie próprio; os anúncios e a análise descritos acima pertencem à página como um todo e seguem a escolha explicada abaixo. Nada do que você digita é armazenado no próprio site, e a mensagem não é repassada a mais ninguém.',
    thirdPartyHeading: 'Links de terceiros',
    thirdPartyBody:
      'Os guias contêm links para fontes primárias — agências governamentais, a SEC, o Federal Reserve. Esses sites possuem suas próprias políticas de privacidade, as quais este site não controla e não leu em seu nome.',
    changesHeading: 'Alterações',
    changesBody:
      'Se os provedores acima mudarem, esta página muda com eles. A data na parte inferior da página é a data em que este texto foi revisado pela última vez.',
    consentHeading: 'Sua escolha',
    consentBody:
      'A pergunta sobre cookies é feita pela mensagem de consentimento do Google, uma plataforma certificada no IAB Transparency and Consent Framework, e só onde a lei exige: no Espaço Econômico Europeu, no Reino Unido e na Suíça. Lá, até você responder, o Google Analytics não define nenhum cookie e o Google exibe a publicidade de acordo com a sua resposta; a mensagem do Google guarda a resposta no seu navegador, e o link “Configurações de cookies” no rodapé a abre novamente. Nos demais países nenhuma pergunta é feita: a publicidade e o cookie de análise funcionam desde a primeira página, e você pode mudar como o Google personaliza os anúncios nas configurações de anúncios do Google. A análise de páginas do provedor de hospedagem não é carregada para um leitor na União Europeia em nenhum caso. O estado descrito acima é lido em duas páginas de calculadoras e não faz parte desta escolha: nenhum cookie é definido para ele e nada sobre ele chega a um provedor de análise.',
    lastReviewed: 'Última revisão: {date}.',
  },

  terms: {
    title: 'Termos',
    description:
      'Os termos sob os quais este site é publicado, o que suas calculadoras cobrem e não cobrem, e os limites do que ele pode prometer.',
    heading: 'Termos de uso',
    lede: 'Termos simples para um site que publica cálculos em vez de recomendações.',
    providesHeading: 'O que este site oferece',
    providesBody:
      '{name} publica calculadoras e explicações escritas sobre a aritmética por trás delas. As calculadoras aplicam fórmulas publicadas aos valores que você fornece e retornam o resultado junto com o passo a passo. Esse é todo o serviço.',
    notProvidesHeading: 'O que este site não oferece',
    notProvidesBody: [
      'Nada aqui constitui aconselhamento financeiro, tributário, jurídico ou de investimento, e nada aqui é uma recomendação para comprar, vender, manter, alugar, possuir, refinanciar ou assinar qualquer coisa. Um resultado reflete os dados que você inseriu e a fórmula na página. Altere um dado e o resultado muda; é isso que torna este cálculo uma conta, e não uma conclusão.',
      'Uma calculadora não pode ver suas finanças, sua renda, seu crédito, seu horizonte de tempo ou sua tolerância ao risco, e não tenta adivinhá-los. Duas pessoas com os mesmos dados e circunstâncias diferentes chegarão a conclusões diferentes, e a calculadora não está em posição de dizer qual delas está correta.',
    ],
    figuresHeading: 'Números, fontes e datas',
    figuresBody:
      'Quando um número vem de uma fonte externa, a página contém um link para essa fonte e informa a data em que foi consultada. Dados externos mudam: faixas de impostos, taxas publicadas e estatísticas oficiais são revisadas. Um número em uma página é preciso até a data de revisão indicada nela e não além disso; a data de revisão está lá para que você possa ver quão antigo ele é.',
    errorsHeading: 'Erros',
    errorsBody:
      'Os cálculos são implementados uma única vez, em um só lugar, e testados. Ainda assim, um erro é possível. Se você encontrar um, a página de contato explica como relatá-lo, e os defeitos relatados são corrigidos e a data de revisão é atualizada.',
    advertisingHeading: 'Publicidade',
    advertisingBody:
      'O site é financiado por publicidade gráfica. Os anúncios são exibidos por terceiros e não estão sob o controle do site. Os anúncios são identificados e separados do conteúdo próprio do site. Nenhum anunciante paga por uma página, um posicionamento, um posicionamento em um resultado de busca ou uma menção a um produto em um guia.',
    useHeading: 'Uso do site',
    useBody:
      'O site é publicado para uso pessoal. Você pode lê-lo, imprimi-lo e criar links para ele. Você não pode republicar partes substanciais dos guias como se fossem seu próprio trabalho, nem usar as calculadoras para criar um produto que concorra com o site.',
    changesHeading: 'Alterações',
    changesBody:
      'Estes termos podem mudar conforme o site muda. A data de revisão abaixo é a data em que este texto foi lido pela última vez.',
    lastReviewed: 'Última revisão: {date}.',
    contactLink: 'página de contato',
  },

  notFound: {
    title: 'Página não encontrada',
    description: 'Essa página não existe neste site. Aqui está onde tudo realmente se encontra.',
    heading: 'Página não encontrada',
    lede: 'Essa URL não existe aqui. Tudo o que o site publica são as nove calculadoras, os guias por trás deles ou as páginas que explicam de onde vêm os números.',
    calculators: {
      title: 'Calculadoras',
      text: 'Pagamento de hipoteca, alugar versus comprar, juros compostos.',
    },
    guides: {
      title: 'Guias',
      text: 'A aritmética por trás de cada calculadora, em detalhes.',
    },
    sources: {
      title: 'Fontes',
      text: 'Todas as fontes primárias nas quais o site se baseia.',
    },
    contact: {
      title: 'Contato',
      text: 'Diga-nos o que está faltando ou incorreto.',
    },
  },

  /**
   * The three calculators.
   *
   * The `tools` key in `src/config/tools.ts` holds the parts that never
   * change (the slug, the category). Everything a reader sees comes from
   * here.
   */
  tool: {
    'mortgage-payment': {
      name: 'Calculadora de Pagamento de Hipoteca',
      title: 'Calculadora de Pagamento de Hipoteca com Amortização',
      description:
        'Calcule a parcela mensal da hipoteca, o custo PITI e a tabela de amortização. Veja cada dólar de juros e quanto os pagamentos extras antecipam a quitação.',
      short: 'Principal e juros mensais, o pagamento completo com impostos e seguro (PITI), cronograma de amortização e o efeito de pagamentos extras.',
      category: 'Início',
      methodNote:
        'A fórmula de pagamento, o cronograma de amortização e a forma como os pagamentos extras são aplicados estão descritos abaixo. Nada nesta página é uma cotação de mercado em tempo real.',
      fields: {
        homePrice: 'Preço do imóvel',
        downPayment: 'Entrada',
        percentOfPrice: 'porcentagem do preço',
        interestRate: 'Taxa de juros',
        annualFixed: 'anual, fixa',
        loanTerm: 'Prazo do empréstimo',
        propertyTax: 'Imposto predial',
        percentOfPricePerYear: '% do preço ao ano',
        homeInsurance: 'Seguro residencial',
        perYear: 'por ano',
        hoaFee: 'Taxa de condomínio',
        perMonth: 'por mês',
        extraPrincipal: 'Principal extra',
        firstPayment: 'Primeiro pagamento',
        month: 'mês',
        seeAmortization: 'Veja a amortização ano a ano',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'ano' : 'anos'}`,
      },
      table: {
        year: 'Ano',
        principal: 'Principal',
        interest: 'Juros',
        balance: 'Saldo',
      },
      result: {
        headlineLabel: 'Pagamento mensal total (PITI)',
        principalAndInterest: 'Principal e juros',
        propertyTax: 'Imposto predial',
        insurance: 'Seguro',
        hoa: 'HOA',
        totalInterest: 'Juros totais',
        paidOff: 'Quitado',
        note: 'Principal, juros, imposto predial, seguro e taxa de condomínio, usando os números que você inseriu.',
      },
      resultNote:
        'Altere qualquer campo e os valores serão atualizados conforme você digita. Nada é enviado para lugar nenhum: o cálculo é executado nesta página.',
      chart: {
        title: 'O saldo e os juros, ano a ano',
        note: 'O saldo diminui conforme o empréstimo é pago, e os juros pagos a cada ano diminuem junto com ele.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Saldo' },
          { key: 'interest', label: 'Juros pagos' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        'O pagamento mensal programado deriva da fórmula padrão de amortização:',
        'P é o valor emprestado, que esta página calcula como o preço do imóvel menos a entrada. r é a taxa anual que você inseriu dividida por doze, e n é o prazo em meses. A partir desse valor, a calculadora monta um cronograma mês a mês: os juros são cobrados sobre o saldo devedor no início do mês, e o que resta do pagamento após esses juros reduz o saldo.',
        'O pagamento mensal total é o valor do principal e juros mais o imposto predial dividido por doze, o seguro dividido por doze e qualquer taxa de condomínio (HOA). Esses três valores são definidos por você: a calculadora não sabe quanto é a sua avaliação local ou quanto sua seguradora cobra, e não faz estimativas em seu nome.',
        'Um pagamento mensal extra é aplicado ao principal, reduzindo assim o saldo sobre o qual os juros do mês seguinte são cobrados. O pagamento programado não muda, o empréstimo termina mais cedo e o total de juros diminui.',
      ],
      limits: [
        'Ela não verifica se você se qualifica para um empréstimo e não analisa sua pontuação de crédito, renda, relação dívida/renda ou as regras de subscrição de qualquer credor.',
        'Não cotamos taxas de mercado atuais para o seu CEP. A taxa de juros que você insere é a taxa que você utiliza, e nada nesta página é em tempo real.',
        'Não modelamos seguro hipotecário privado, pontos, taxas de originação de empréstimo, custos de fechamento ou o cronograma de custódia (escrow) que determina em qual mês uma conta de imposto é cobrada.',
        'Não dizemos se você deve comprar uma casa. Produzimos um número e o cálculo por trás dele.',
      ],
      faq: [
        {
          q: 'O que significa PITI?',
          a: 'Principal, Juros, Impostos e Seguro (Principal, Interest, Taxes and Insurance). É o pagamento mensal de habitação composto por quatro partes: a parte que paga o empréstimo, a parte que paga ao credor pelo empréstimo, o imposto predial e o seguro residencial. Esta calculadora mostra cada parte separadamente para que você possa ver o que compõe o total.',
        },
        {
          q: 'Como o pagamento mensal de principal e juros é calculado?',
          a: 'É a fórmula padrão de amortização: M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), em que P é o valor emprestado, r é a taxa de juros mensal e n é o número de pagamentos mensais. O cronograma a seguir reduz os juros e aumenta o principal a cada mês, de modo que os primeiros pagamentos são predominantemente de juros.',
        },
        {
          q: 'O que acontece com o pagamento final?',
          a: 'O pagamento programado é arredondado para o centavo mais próximo, o que deixa alguns centavos pendentes ao final do prazo. O último pagamento programado é ajustado para que o empréstimo seja encerrado exatamente em zero, da mesma forma que um credor ajusta um pagamento final.',
        },
        {
          q: 'Pagamentos extras encurtam o empréstimo ou o valor da parcela?',
          a: 'Eles encurtam o empréstimo. Um pagamento extra é aplicado ao principal, o que reduz o saldo sobre o qual os juros do mês seguinte são cobrados. O pagamento programado permanece o mesmo, e o empréstimo termina mais cedo com menos juros totais.',
        },
        {
          q: 'O valor total dos juros é afetado pelas minhas entradas de impostos e seguros?',
          a: 'Não. O total de juros cobre apenas o empréstimo. Imposto predial, seguro e taxa de condomínio (HOA) são custos de habitação que continuam após a quitação do empréstimo, e é por isso que a calculadora informa o custo total de habitação separadamente.',
        },
        {
          q: 'A calculadora leva em conta a inflação?',
          a: 'Não. Cada valor está nos dólares que você inseriu. Um pagamento de hipoteca daqui a 30 anos representa uma parcela muito menor da renda do que o mesmo pagamento hoje, e nenhum dos números nesta página é ajustado para isso.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Como calcular uma prestação de hipoteca',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
        {
          label: 'Freddie Mac — Pesquisa do Mercado Primário de Hipotecas (metodologia de taxas)',
          url: 'https://www.freddiemac.com/pmms',
        },
        {
          label: 'HUD — Requisitos de empréstimo FHA e seguro hipotecário',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — Índice de Preços ao Consumidor (inflação, para a nota de valor real)',
          url: 'https://www.bls.gov/cpi/',
        },
      ],
      relatedGuides: [
        { slug: 'mortgage-payment-calculator-explained', title: 'Calculadora de prestação de hipoteca explicada' },
        { slug: 'how-mortgage-amortization-works', title: 'Como funciona a amortização de hipoteca' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: 'Prestação mensal vs custo total de uma hipoteca' },
        { slug: 'extra-mortgage-payments-math', title: 'A matemática por trás de pagamentos extras da hipoteca' },
        { slug: 'how-to-read-an-amortization-schedule', title: 'Como ler um cronograma de amortização' },
      ],
    },

    'rent-vs-buy': {
      name: 'Calculadora de Alugar vs. Comprar',
      title: 'Calculadora de Alugar vs. Comprar: Compare o Custo Real',
      description:
        'Compare alugar e comprar com números: custo mensal, desembolso inicial, patrimônio e o mês em que os dois caminhos se cruzam. Sem veredito.',
      short: 'Custo mensal, desembolso inicial, formação de patrimônio e o mês de cruzamento.',
      category: 'Início',
      methodNote:
        'A comparação é sobre saída de caixa e patrimônio. Ela deliberadamente não produz um veredito — o mês de cruzamento é um fato sobre os números que você inseriu, não uma recomendação.',
      sections: {
        theHome: 'A casa',
        theRent: 'O aluguel',
        runningCosts: 'Custos operacionais',
        assumptions: 'Premissas',
      },
      fields: {
        purchasePrice: 'Preço de compra',
        downPayment: 'Entrada',
        percentOfPrice: 'porcentagem do preço',
        mortgageRate: 'Taxa de hipoteca',
        annualFixed: 'anual, fixa',
        loanTerm: 'Prazo do empréstimo',
        monthlyRent: 'Aluguel mensal',
        rentersInsurance: "Seguro do inquilino",
        perMonth: 'por mês',
        propertyTax: 'Imposto predial',
        percentOfPricePerYear: '% do preço ao ano',
        homeInsurance: 'Seguro residencial',
        perYear: 'por ano',
        hoaFee: 'Taxa de condomínio',
        maintenance: 'Manutenção',
        annualChangeInValue: 'Variação anual no valor',
        negativeModelsAFall: 'valores negativos representam uma queda',
        compareOver: 'Comparar ao longo de',
        closingCosts: 'Custos de fechamento',
        percentOfPriceOnce: '% do preço, uma única vez',
        sellingCosts: 'Custos de venda',
        percentOfFinalValue: '% do valor final',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'um ano' : 'anos'}`,
      },
      result: {
        headlineLabel: 'Diferença mensal (comprar menos alugar)',
        monthlyRent: 'Aluguel mensal',
        monthlyOwnership: 'Custo mensal de propriedade',
        monthlyOwnershipAfterLoan: 'Custo mensal de propriedade após a quitação do empréstimo',
        upfrontOutlay: 'Desembolso inicial',
        equityBuilt: 'Patrimônio acumulado',
        homeValueAtHorizon: 'Valor do imóvel no horizonte',
        sellingCostsAtHorizon: 'Custos de venda no horizonte',
        netCostAtHorizon: 'Custo líquido de propriedade no horizonte',
        crossover: 'Ponto de equilíbrio',
        note: 'A propriedade cobre o pagamento da hipoteca enquanto o empréstimo estiver ativo, além do imposto predial, seguro, taxa de condomínio e manutenção depois disso. O patrimônio líquido é o valor da casa menos o saldo devedor, subtraindo os custos de venda que uma transação naquele momento acarretaria.',
      },
      resultNote:
        'O ponto de cruzamento é o primeiro mês em que o custo líquido de ser proprietário — dinheiro pago menos o patrimônio líquido que uma venda deixaria para você — cai abaixo do custo em dinheiro do aluguel. É um fato sobre esses números, não uma recomendação.',
      chart: {
        title: 'O custo do aluguel versus o custo da propriedade',
        note: 'Ambas as linhas representam o dinheiro acumulado: o aluguel pago e o dinheiro gasto na casa após subtrair o patrimônio líquido construído, líquido dos custos de venda em um eventual negócio naquele momento.',
        xAxis: 'years',
        series: [
          { key: 'rent', label: 'Aluguel pago' },
          { key: 'ownership', label: 'Custo líquido da propriedade' },
        ],
      },
      method: [
        'A cada mês, a calculadora executa dois registros lado a lado. O registro de aluguel soma seu aluguel e o seguro do inquilino. O registro de propriedade soma o pagamento da hipoteca pela fórmula de amortização padrão, imposto predial, seguro, taxa de condomínio e a reserva para manutenção, além da entrada e dos custos de fechamento no primeiro mês. O pagamento da hipoteca termina quando o empréstimo é quitado; os outros custos recorrentes continuam enquanto você for proprietário da casa.',
        "Ao lado do segundo registro, ela rastreia o valor da casa, que aumenta ou diminui a cada mês à taxa anual que você inseriu, e o saldo ainda devido no empréstimo. A diferença entre os dois é o seu patrimônio líquido:",
        'O custo líquido da propriedade é o dinheiro que você pagou, menos o patrimônio líquido que você construiu, mais os custos de venda que uma transação naquele momento acarretaria. O mês de cruzamento é o primeiro mês em que esse valor é menor do que o aluguel que você teria pago no mesmo período. Os custos de venda não fazem parte do pagamento mensal, pois você não os paga até vender; eles ficam com o patrimônio líquido, onde a venda ocorre.',
      ],
      formula: 'patrimônio líquido = valor do imóvel − saldo devedor do-financiamento',
      limits: [
        'Isso não diz qual opção é melhor para você. Os dois caminhos são comparados com base nos números que você fornece e o mês de cruzamento é informado, nada mais.',
        'Isso não modela o tratamento fiscal de uma venda, a dedução de juros hipotecários ou a depreciação de um imóvel ao longo do tempo.',
        'Não precifica um empréstimo específico. A taxa de hipoteca que você insere é a taxa utilizada; a página não contém cotações em tempo real nem informações de credores.',
        'Não prevê os preços das casas. A variação anual de valor que você insere é aplicada mês a mês durante todo o horizonte, em ambas as direções se você inserir um número negativo.',
        'Não modela o custo de mudança de uma casa alugada. Um depósito, uma taxa de corretagem e custos de mudança ficam fora da comparação no lado do aluguel.',
        'Não utiliza a taxa de um condado ou cidade específica. A taxa de imposto predial que a página pode preencher é a média do estado, e o imposto predial é definido localmente, portanto, a taxa em uma jurisdição geralmente é diferente da taxa na próxima.',
      ],
      faq: [
        {
          q: 'O que significa o mês de cruzamento?',
          a: 'É o primeiro mês em que o custo líquido de ser proprietário — o dinheiro que você pagou, menos o patrimônio que você construiu, mais os custos de venda em um determinado momento — é menor do que o dinheiro que você teria pago em aluguel durante o mesmo período. Antes desse ponto, alugar custou menos em termos de dinheiro. Depois dele, ser proprietário custou menos, uma vez que o patrimônio é contabilizado.',
        },
        {
          q: 'Por que o cálculo inclui uma reserva para manutenção?',
          a: 'Uma casa custa dinheiro para ser mantida em reparo, independentemente de haver uma hipoteca vinculada a ela, e esse custo não aparece em nenhuma declaração de fechamento. A calculadora aplica isso como uma porcentagem do preço de compra a cada ano, e a porcentagem é uma entrada que você define.',
        },
        {
          q: 'O que acontece com o valor da casa no cálculo?',
          a: 'Ele aumenta ou diminui a cada mês à taxa anual que você insere, sendo então comparado com o saldo restante do empréstimo para fornecer o valor do patrimônio. Uma taxa negativa modela um mercado em queda; uma taxa zero mantém o preço estável.',
        },
        {
          q: 'Os custos de venda estão incluídos?',
          a: 'Sim. Os custos de venda são cobrados sobre o preço da casa no momento da venda, portanto, não fazem parte do pagamento mensal. Eles reduzem o patrimônio que uma venda deixaria para você e, portanto, fazem parte do custo líquido de ser proprietário e do mês de cruzamento. O valor é relatado separadamente no horizonte.',
        },
        {
          q: 'O que acontece com o pagamento da hipoteca após a quitação do empréstimo?',
          a: 'Ele para. O principal e os juros do empréstimo terminam com o empréstimo, enquanto o imposto predial, o seguro, a taxa de condomínio (HOA) e a manutenção continuam enquanto a casa for de sua propriedade. Quando a comparação ultrapassa o fim do prazo, os meses seguintes contêm apenas os custos operacionais.',
        },
        {
          q: 'Qual é a diferença entre o aluguel total e o custo líquido de propriedade?',
          a: 'O total do aluguel é simplesmente o que você paga de aluguel por mês multiplicado pelo número de meses. O custo líquido da propriedade é o que você paga em mortgage, imposto, seguro, HOA e manutenção, mais o desembolso inicial, menos o patrimônio acumulado, mais os custos de venda. O segundo valor pode ser negativo, o que significa que você acumulou mais patrimônio do que pagou.',
        },
        {
          q: 'Isso inclui as implicações tributárias da venda de uma casa?',
          a: 'Não. Qualquer ganho na venda e qualquer exclusão aplicável a ele está fora do escopo desta ferramenta. A comparação aqui é uma comparação de caixa e patrimônio, não uma comparação tributária.',
        },
        {
          q: 'De onde vem a alíquota do imposto sobre a propriedade?',
          a: 'Ela é uma informação inserida. Quando a rede consegue determinar de qual estado veio a solicitação, a página preenche o campo com a alíquota média efetiva do imposto sobre a propriedade desse estado, obtida no American Community Survey de 2024 e publicada pela Tax Foundation para 2026. O imposto sobre a propriedade é definido pelos governos locais, portanto a alíquota de um county ou city específico geralmente difere da média estadual, e o campo permanece editável.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Custos habitacionais, aluguel e aquisição',
          url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/',
        },
        {
          label: 'HUD — Custos habitacionais, impostos sobre a propriedade e orientações sobre seguros',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — Índice de Preços ao Consumidor (inflação, para a observação sobre valorização)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'FRED — Série do índice de preços dos imóveis usada para o movimento dos preços no longo prazo',
          url: 'https://fred.stlouisfed.org/series/HPINUS',
        },
        {
          label: 'Tax Foundation — Impostos sobre a propriedade por estado e condado, 2026',
          url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
        },
      ],
      relatedGuides: [
        { slug: 'rent-vs-buy-calculator-explained', title: 'Calculadora de aluguel ou compra explicada' },
        { slug: 'rent-vs-buy-common-mistakes', title: 'Erros comuns em comparações entre alugar e comprar' },
        { slug: 'estimating-property-tax-and-home-insurance', title: 'Estimando impostos prediais e seguro residencial' },
        { slug: 'down-payment-and-closing-costs-explained', title: 'Entrada e custos de encerramento explicados' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: 'Prestação mensal vs custo total de uma hipoteca' },
      ],
      script: {
        notWithinHorizon: 'Fora do horizonte',
        month: 'Mês {n}',
        propertyTaxDetected: 'Preenchido com {state}: a alíquota média efetiva do imposto predial do estado.',
      },
    },

    'compound-interest': {
      name: 'Calculadora de Juros Compostos',
      title: 'Calculadora de Juros Compostos com Contribuições Mensais',
      description:
        "Projete um saldo com aportes regulares, escolha a frequência de capitalização e veja o resultado em dólares de hoje após a inflação. Fórmulas à vista.",
      short: 'Saldo, contribuições, juros ganhos e o valor ajustado pela inflação.',
      category: 'Investimentos',
      methodNote:
        'A projeção é calculada um período de cada vez, portanto a tabela anual é produzida pela mesma aritmética que gera o valor final.',
      fields: {
        startingBalance: 'Saldo inicial',
        today: 'hoje',
        monthlyContribution: 'Contribuição mensal',
        addedEachMonth: 'adicionado a cada mês',
        interestRate: 'Taxa de juros',
        annualNominal: 'anual, nominal',
        time: 'Tempo',
        years: 'anos',
        compounding: 'Juros compostos',
        contributionTiming: 'Momento da contribuição',
        inflation: 'Inflação',
        annualForRealValue: 'anual, para o valor real',
        seeBalance: 'Veja o saldo ano a ano',
      },
      frequencies: {
        monthly: 'Mensalmente',
        quarterly: 'Trimestral',
        twiceAYear: 'Duas vezes por ano',
        annually: 'Anualmente',
        everyTwoMonths: 'A cada dois meses',
        everyFourMonths: 'A cada quatro meses',
      },
      timing: {
        endOfMonth: 'Fim do mês',
        startOfMonth: 'Início do mês',
      },
      table: {
        year: 'Ano',
        balance: 'Saldo',
        contributed: 'Contribuído',
        interest: 'Juros',
        inTodaysDollars: "Em dollars de hoje",
      },
      result: {
        headlineLabel: 'Saldo no final do período',
        totalContributions: 'Contribuições totais',
        interestEarned: 'Juros ganhos',
        inTodaysDollars: "Em dollars de hoje",
        effectiveAnnualRate: 'Taxa anual efetiva',
        realAnnualRate: 'Taxa anual real',
        horizon: 'Horizonte',
        note: 'O saldo está nos dollars que você informou. O valor ajustado pela inflação o converte para o poder de compra do ano inicial.',
      },
      resultNote:
        'A taxa que você informar é usada exatamente como informada durante todo o período. Esta página não consulta uma taxa de mercado.',
      chart: {
        title: 'Composição do saldo',
        note: 'A linha representa o saldo. A faixa abaixo dela corresponde à parte proveniente de juros, e não das contribuições.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Saldo' },
          { key: 'contributed', label: 'Contribuído' },
        ],
      },
      method: [
        'A projeção avança um período de capitalização por vez. Em cada período, o saldo rende juros à taxa do período, e depois a contribuição desse período é adicionada — no fim do período ou no início dele, conforme a configuração. Executar os períodos em sequência, em vez de usar uma única expressão fechada, é o que produz a tabela ano a ano, e o saldo final é o mesmo nos dois casos.',
        'Na forma fechada, o mesmo resultado é:',
        'onde P é o saldo inicial, r é a taxa anual dividida pelo número de períodos de capitalização por ano, n é o número de períodos e PMT é a contribuição feita em cada período. Uma contribuição feita no início do período rende juros durante todo esse período, portanto, nesse caso o termo da contribuição é multiplicado por (1 + r).',
        'Os valores reais vêm de dois ajustes. A taxa anual efetiva é (1 + r) elevada ao número de períodos por ano, que é o que uma taxa nominal de 7 % realmente se torna após um ano de capitalização mensal. A taxa real divide essa taxa efetiva pelo fator de inflação, e o saldo em dólares de hoje é o saldo nominal dividido pela inflação capitalizada no mesmo período.',
      ],
      formula: 'FV = P(1 + r)ⁿ + PMT · ((1 + r)ⁿ − 1) / r',
      limits: [
        'Não prevê uma rentabilidade. A taxa que você informa é usada exatamente como informada durante todo o período; nenhuma média histórica, previsão ou dados de mercado alimentam esta página.',
        "Não modela impostos, taxas ou cobranças da conta. O saldo de uma conta real será diferente conforme o que o provedor cobrar.",
        'Não modela a volatilidade do mercado. Os saldos reais caem em anos em que os mercados reais caem, e nenhuma taxa fixa captura isso.',
        'Não diz como investir nem se é melhor poupar. Projeta um número sob as premissas que você fornece.',
      ],
      faq: [
        {
          q: 'Por que a frequência de capitalização só pode ser 1, 2, 3, 4, 6 ou 12?',
          a: 'Porque as contribuições aqui são feitas mensalmente, e a calculadora mantém o período de capitalização igual ao período da contribuição. Qualquer frequência que divida doze mantém essa conta exata, em vez de aproximada. Na prática, essas seis cobrem a capitalização de diária a anual em relação aos depósitos mensais.',
        },
        {
          q: 'Qual é a diferença entre a taxa nominal e a taxa anual efetiva?',
          a: 'A taxa nominal é o número que consta na conta: 7 %. A taxa efetiva é o que o saldo realmente rende depois de aplicado um ano de capitalização, portanto, 7 % capitalizados mensalmente equivalem a 7.229 %. A página mostra as duas porque a diferença importa em períodos longos.',
        },
        {
          q: 'O que significa o valor real?',
          a: 'É o saldo final expresso no poder de compra do ano inicial. O cálculo divide o saldo nominal pela taxa de inflação composta no mesmo período, o que mostra quanto do saldo é crescimento real e quanto são os mesmos dólares que compram mais.',
        },
        {
          q: 'O momento da contribuição altera o resultado?',
          a: 'Sim, e a página mostra os dois casos. Uma contribuição feita no início de cada período rende juros durante todo esse período e, por isso, termina com um valor maior do que a mesma contribuição feita no final. A diferença é pequena em cada pagamento, mas se acumula ao longo de décadas.',
        },
        {
          q: 'O que acontece com uma taxa de juros igual a zero?',
          a: 'O saldo cresce apenas com as contribuições, sem juros. A calculadora trata explicitamente desse caso em vez de dividir por zero, e é por isso que o valor é exatamente a soma dos depósitos.',
        },
        {
          q: 'É necessária uma contribuição regular?',
          a: 'Não. Definir a contribuição mensal como zero transforma o cálculo em uma projeção simples de juros compostos sobre o saldo inicial, que é o modelo adequado para um valor único já investido.',
        },
      ],
      sources: [
        {
          label: 'SEC — Investor.gov: juros compostos e o custo das taxas',
          url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
        },
        {
          label: 'BLS — Índice de Preços ao Consumidor (para os valores ajustados pela inflação)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'Federal Reserve — Dados de depósitos a prazo e de taxas de poupança',
          url: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: 'IRS — Juros compostos e o crescimento de uma IRA tradicional',
          url: 'https://www.irs.gov/retirement-plans/traditional-iras',
        },
      ],
      relatedGuides: [
        { slug: 'compound-interest-calculator-explained', title: 'Explicação da calculadora de juros compostos' },
        { slug: 'compound-vs-simple-interest', title: 'Juros compostos vs. juros simples' },
        { slug: 'how-compounding-frequency-changes-results', title: 'Como a frequência de capitalização altera o resultado' },
        { slug: 'inflation-and-real-returns-explained', title: 'Inflação e retornos reais explicados' },
        { slug: 'understanding-apr', title: 'Entendendo o APR e a taxa percentual anual' },
      ],
      script: {
        yearsOne: '1 ano',
        yearsOther: '{n} anos',
      },
    },
    'net-pay': {
      name: 'Calculadora de Salário Líquido',
      title: 'Calculadora de Salário Líquido para o Ano Fiscal de 2026',
      description:
        'Descubra quanto sobra do salário após imposto federal, Social Security, Medicare e imposto estadual, em qualquer período de pagamento, com cada desconto.',
      short: 'Quanto resta de um salário após os impostos federal, folha de pagamento e estadual.',
      category: 'Pagar',
      methodNote:
        'Os valores são do ano fiscal de 2026: Rev. Proc. 2025-32 para as faixas federal e a dedução padrão, e a Social Security Administration para os limites de impostos sobre a folha de pagamento. Nada nesta página é uma cotação de um provedor de folha de pagamento.',
      fields: {
        grossPay: 'Salário bruto',
        payPeriod: 'Período de pagamento',
        filingStatus: 'Situação da declaração',
        stateRate: 'Alíquota do imposto de renda estadual',
        stateRateHint: 'a alíquota da sua faixa',
        retirementContribution: 'Contribuição para 401(k) ou 403(b)',
        retirementHint: 'por ano — ainda sujeita aos impostos sobre a folha de pagamento',
        healthContribution: 'Contribuição para HSA ou FSA',
        healthHint: 'por ano — não sujeita aos impostos sobre a folha de pagamento',
        perYear: 'por ano',
        debtName: 'Dívida',
        balance: 'Saldo',
        rate: 'Taxa',
        minimum: 'Pagamento mínimo',
      },
      terms: {
        payPeriods: {
          year: 'Anualmente',
          month: 'Mensalmente',
          week: 'Semanal',
          day: 'Por dia',
          hour: 'Por hora',
        },
        filingStatuses: {
          single: 'Solteiro',
          married: 'Casado com declaração conjunta',
          head: 'Chefe de família',
        },
      },
      result: {
        headlineLabel: 'Salário líquido',
        annualGross: 'Salário bruto no ano',
        federalTax: 'Imposto de renda federal',
        socialSecurity: 'Social Security',
        medicare: 'Medicare',
        additionalMedicare: 'Imposto adicional sobre o Medicare',
        stateTax: 'Imposto de renda estadual',
        totalTax: 'Imposto total',
        netPerMonth: 'Salário líquido por mês',
        effectiveRate: 'Alíquota efetiva de imposto',
        note:
          'O valor líquido é o salário bruto menos os descontos acima, dividido pelo número de períodos de pagamento no ano.',
        negativeNote:
          'As deduções são tão grandes quanto o salário bruto, e os impostos trabalhistas ainda são cobrados sobre elas, portanto o valor líquido fica abaixo de zero. Os limites anuais das contribuições não são verificados aqui.',
      },
      resultNote:
        'Um sistema de folha de pagamento usa as opções de ret withholding do W-4 e os valores já retidos durante o ano, portanto o valor em um contracheque real varia um pouco de mês para mês.',
      chart: {
        title: 'Para onde vai o salário bruto',
        note: 'Uma barra para o ano, dividida entre a parte que chega ao salário e as partes que são retiradas dele.',
        xAxis: 'none',
        series: [
          { key: 'net', label: 'Salário líquido' },
          { key: 'federal', label: 'Imposto de renda federal' },
          { key: 'socialSecurity', label: 'Social Security' },
          { key: 'medicare', label: 'Medicare' },
          { key: 'state', label: 'Imposto de renda estadual' },
        ],
      },
      formula:
        'salário líquido = salário bruto − descontos antes do imposto − imposto federal sobre a renda − Social Security − Medicare − imposto estadual sobre a renda',
      method: [
        'O cálculo começa pelo salário bruto e avança para trás pelas deduções, na ordem em que um sistema de folha de pagamento as aplica. As deduções antes dos impostos saem primeiro, porque uma contribuição para um 401(k) ou para uma conta de saúde é retirada do salário antes que ele seja tributado. O que resta é o salário tributável.',
        'As duas deduções não são tratadas da mesma forma. Uma contribuição para 401(k) ou 403(b) é excluída da renda, mas ainda representa salários para fins da Seguridade Social e do Medicare, portanto reduz o imposto federal e não altera os tributos sobre a folha de pagamento. Uma contribuição para HSA ou FSA descontada do paycheck é excluída da renda e dos salários considerados pela Seguridade Social, então reduz os dois.',
        'O imposto de renda federal é calculado sobre esse salário tributável. A dedução padrão para a categoria de declaração é subtraída, e o resultado passa pela tabela de faixas de 2026. Cada faixa tem um valor fixo de imposto mais uma porcentagem da renda acima do limite inferior dessa faixa, que é a forma como o IRS publica a tabela.',
        'Em seguida vêm os tributos sobre a folha de pagamento. Eles são calculados sobre o salário menos qualquer contribuição para HSA ou FSA, porque uma contribuição para 401(k) permanece no salário para esses fins. A Seguridade Social corresponde a 6,2% do salário até o máximo tributável de US$ 184.500 em 2026. O Medicare corresponde a 1,45% de todo o salário, sem teto, e o Additional Medicare Tax corresponde a 0,9% da parcela acima de US$ 200.000 para quem declara sozinho, ou acima de US$ 250.000 para quem declara em conjunto com o cônjuge.',
        'O imposto estadual sobre a renda usa a alíquota informada pelo leitor, aplicada à renda tributável. É uma estimativa: a maioria dos estados aplica faixas de tributação, de modo que um único número aplicado a toda a renda superestima o que a maioria das pessoas paga. O valor final é o que sobra, dividido pelo número de períodos de pagamento no ano.',
      ],
      limits: [
        'A calculadora não considera créditos de imposto. O Child Tax Credit, o Earned Income Credit e os créditos educacionais alteram o valor final e não entram no cálculo.',
        'A calculadora não considera ganhos de capital, renda de trabalho autônomo nem o tratamento da renda acima do teto salarial da Seguridade Social, onde o Medicare ainda se aplica, mas a Seguridade Social não.',
        'A calculadora não considera tributos locais. Os impostos sobre a renda de municípios e counties são separados da alíquota estadual.',
        'As contagens dos períodos de pagamento seguem convenções usuais: 12 meses, 52 semanas, 260 dias úteis ou 2.080 horas para uma semana de 40 horas ao longo de 52 semanas. Quem recebe em outra periodicidade pode informar o total anual.',
        'A contribuição para HSA ou FSA é tratada como uma redução salarial descontada do paycheck, o que a isenta da Seguridade Social e do Medicare. Uma contribuição para HSA feita diretamente de uma conta bancária representa salário para fins da Seguridade Social, e esse caso não entra no cálculo.',
        'Uma contribuição para 401(k) acima do limite anual de 2026 fica parcialmente sujeita novamente aos tributos sobre a folha de pagamento, e esta calculação cobra esses tributos sobre toda a contribuição.',
        'A calculadora não verifica os limites anuais das contribuições. Uma contribuição para 401(k) ou HSA equivalente ao salário inteiro deixa o valor líquido abaixo de zero, porque os tributos sobre a folha de pagamento ainda são cobrados sobre ela.',
      ],
      faq: [
        {
          q: 'Por que meu salário líquido é menor que o salário bruto menos o imposto sobre a renda?',
          a: 'Porque o salário é reduzido pela Seguridade Social e pelo Medicare antes de o imposto sobre a renda ser calculado. Esses são tributos sobre a folha de pagamento do próprio trabalho, separados do imposto sobre a renda do paycheck.',
        },
        {
          q: 'Uma contribuição para 401(k) reduz minha Seguridade Social e meu Medicare?',
          a: 'Não. Ela é descontada do salário antes de o imposto federal sobre a renda ser calculado, mas ainda representa salário para os tributos sobre a folha de pagamento, portanto a Seguridade Social e o Medicare são cobrados sobre ela. Uma contribuição para HSA ou FSA descontada do paycheck é diferente: ela é descontada da base desses tributos também. Por isso, as duas são informadas separadamente.',
        },
        {
          q: 'Esta calculadora usa minha faixa de imposto real?',
          a: 'Ela usa a tabela de faixas de 2026 e a dedução padrão para o status de declaração, portanto o valor é próximo ao que um sistema de folha de pagamento calcula para um trabalhador com nenhuma outra renda. Não há informações sobre créditos, outras deduções ou outras rendas.',
        },
        {
          q: 'Qual é a diferença entre a alíquota efetiva e a marginal?',
          a: 'A alíquota marginal é a alíquota aplicada ao próximo dólar de renda tributável e corresponde à faixa mais alta atingida pela renda. A alíquota efetiva é o imposto total dividido pela renda inteira, e ela é menor porque as faixas mais altas se aplicam apenas à parte da renda que excede seus limites.',
        },
        {
          q: 'Qual alíquota estadual devo usar?',
          a: 'A alíquota da sua própria faixa no seu estado. A maioria dos estados tributa a renda em faixas, portanto a alíquota efetiva é menor que a alíquota máxima. O número é exato em estados com alíquota fixa e em estados sem imposto sobre a renda.',
        },
        {
          q: 'Por que o imposto da Seguridade Social tem teto e o do Medicare não?',
          a: 'A Seguridade Social tem um máximo tributável definido a cada ano, US$ 184.500 para 2026, e a renda acima desse valor não gera imposto para a Seguridade Social. O Medicare não tem teto, portanto incide sobre cada dólar do salário.',
        },
        {
          q: 'Posso usar esta calculadora para determinar minha fatura de impostos?',
          a: 'Não. Ela calcula o imposto retido sobre um salário. Uma declaração de imposto é um cálculo diferente: inclui outras rendas, deduções, créditos e os pagamentos já realizados, e é apresentada uma vez por ano, não a cada período de pagamento.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, ajustes pela inflação para o ano-calendário tributário de 2026',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'Administração da Seguridade Social — base salarial de 2026 e COLA',
          url: 'https://www.ssa.gov/cola/',
        },
        {
          label: 'Administração da Seguridade Social — Publicação 15, Guia de impostosemployer',
          url: 'https://www.ssa.gov/pubs/EN-05-10035.pdf',
        },
        {
          label: 'IRS — Tópico Tributário 401, Salários',
          url: 'https://www.irs.gov/taxtopics/tc401',
        },
        {
          label: 'Administração da Seguridade Social — POMS RS 01402.038, Planos de saúde com tratamento tributário diferenciado',
          url: 'https://secure.ssa.gov/poms.nsf/lnx/0301402038',
        },
        {
          label: 'IRS — Tópico Tributário 511, Retenções',
          url: 'https://www.irs.gov/taxtopics/tc511',
        },
      ],
      relatedGuides: [
        {
          slug: 'net-pay-calculator-explained',
          title: 'Como o salário líquido é calculado',
        },
      ],
    },

    'income-tax': {
      name: 'Calculadora de Imposto de Renda Federal',
      title: 'Calculadora de Imposto de Renda Federal 2026',
      description:
        'Calcule o imposto de renda federal de 2026 com o imposto do seu estado, a situação de declaração e a dedução, e veja as alíquotas efetiva e marginal.',
      short: 'Imposto de renda federal e estadual sobre um ano de rendimentos, com as duas alíquotas exibidas.',
      category: 'Pagar',
      methodNote:
        'As faixas federais e a dedução padrão são os números de 2026 da Rev. Proc. 2025-32, publicados em 3 de novembro de 2025. O imposto estadual é calculado com base nas faixas de 2026, na dedução padrão, na isenção pessoal e nos créditos do estado escolhido, extraídos das tabelas da Tax Foundation de 28 de abril de 2026. As tabelas para chefe de família, a dedução do imposto de renda federal e os créditos estaduais vêm dos formulários dos próprios estados. Os impostos sobre a folha de pagamento descontados de um salário não fazem parte deste cálculo; eles estão na calculadora de salário líquido.',
      script: {
        stateDetected: 'Preenchido com {state}: o estado de onde sua solicitação se origina.',
        childrenTotal: 'Filhos qualificados no total: {count}',
      },
      fields: {
        grossIncome: 'Renda bruta do ano',
        filingStatus: 'Situação da declaração',
        itemisedDeduction: 'Dedução discriminada',
        standardDeduction: 'Dedução padrão',
        useStandard: 'Usar a dedução padrão',
        state: 'Estado',
        stateHint: 'para o imposto estadual',
        stateNone: 'Sem estado',
        children: 'Filhos qualificados',
        childrenHint: 'por idade no final do ano fiscal',
        childBand: 'Filhos com idade de {range}',
        stateTaxOverride: 'Seu próprio imposto estadual',
        stateTaxOverrideHint: 'deixe em branco para usar o modelo',
        preTax: 'Deduções antes de impostos',
        preTaxHint: '401(k), HSA, FSA por ano',
        perYear: 'por ano',
      },
      terms: {
        filingStatuses: {
          single: 'Solteiro',
          married: 'Casado com declaração conjunta',
          head: 'Chefe de família',
        },
      },
      result: {
        headlineLabel: 'Imposto de renda federal',
        taxableIncome: 'Renda tributável',
        deductionApplied: 'Dedução aplicada',
        standardDeduction: 'Dedução padrão',
        itemisedDeduction: 'Dedução discriminada',
        federalTax: 'Imposto de renda federal',
        stateTaxableIncome: 'Renda tributável estadual',
        stateCredits: 'Créditos estaduais',
        stateChildCredit: 'Crédito estadual de imposto sobre crianças',
        federalTaxDeducted: 'Imposto federal retido',
        stateTax: 'Imposto de renda estadual',
        totalTax: 'Imposto total',
        effectiveRate: 'Taxa efetiva',
        marginalRate: 'Alíquota marginal',
        afterTax: 'Renda após o imposto',
        note:
          'A dedução aplicada é a maior entre as duas: a dedução padrão para a situação de declaração ou a dedução discriminada informada à esquerda. O imposto estadual é calculado com base no estado selecionado.',
      },
      resultNote:
        'O valor é uma obrigação tributária, não o valor retido no contracheque. O valor federal não inclui os créditos federais nem os pagamentos já realizados durante o ano; o valor estadual inclui os créditos estaduais considerados pelo modelo.',
      chart: {
        title: 'Quanto sobra da renda',
        note: 'Uma barra para o ano, dividida entre a parte que fica com o leitor e a parte que vai para o imposto.',
        xAxis: 'none',
        series: [
          { key: 'afterTax', label: 'Renda após o imposto' },
          { key: 'federal', label: 'Imposto de renda federal' },
          { key: 'state', label: 'Imposto de renda estadual' },
        ],
      },
      formula:
        'renda tributável = renda bruta − descontos antes do imposto − dedução; imposto = tabela de faixas aplicada à renda tributável; imposto estadual = faixas estaduais aplicadas à renda bruta ajustada menos a dedução e a isenção estaduais padrão, menos o imposto federal sobre a renda pago quando o estado permite, menos os créditos estaduais',
      method: [
        'O cálculo começa com a renda bruta do ano e subtrai as deduções antes do imposto, porque uma contribuição para o 401(k) ou uma contribuição para uma conta de saúde não é tributada como renda.',
        'A dedução vem a seguir. A dedução-padrão para a condição de declaração é usada, a menos que o leitor informe uma dedução detalhada, e vale a maior das duas. A dedução-padrão de 2026 é $16,100 para um declarante solteiro, $32,200 para casado com declaração conjunta e $24,150 para chefe de família.',
        'O que resta é a renda tributável, e o imposto é a tabela de faixas de 2026 aplicada a ela. Cada faixa tem um valor fixo de imposto mais uma porcentagem da renda acima do limite inferior dessa faixa, da forma como a Receita Federal publica.',
        'As duas alíquotas respondem a perguntas diferentes. A alíquota marginal é a alíquota do próximo dólar de renda tributável, que corresponde à faixa mais alta atingida pela renda. A alíquota efetiva é o imposto total dividido pela renda inteira, e é menor porque as faixas mais altas incidem apenas sobre a parte da renda acima de seus limites.',
        'O imposto estadual é calculado separadamente. O estado parte da renda bruta ajustada, subtrai sua própria dedução-padrão e isenção pessoal quando as oferece como exclusões, aplica suas próprias faixas parcela por parcela e subtrai os créditos que concede. Os estados que oferecem a isenção ou a dedução-padrão como crédito descontam esses valores do imposto, que é onde esses créditos são contabilizados.',
        'É usada a tabela da condição de declaração. Os estados que publicam uma tabela própria para chefe de família a têm aqui, com base em seus próprios formulários, e os que não publicam uma são calculados a partir da tabela do declarante solteiro.',
        'Três estados permitem que o contribuinte deduza o imposto federal sobre a renda pago: Alabama, Missouri e Oregon. Quando o estado oferece essa dedução, ela é subtraída da renda antes da aplicação das faixas estaduais, respeitando o limite e a proporção que cada estado estabelece.',
        'Os créditos estaduais são calculados com base na idade dos filhos, pois é deles que dependem. Nova York paga $1,000 por uma criança com menos de quatro anos e $500 por uma criança de quatro a dezesseis anos, Minnesota paga $1,800 por uma criança com menos de dezoito anos, e alguns estados não pagam nada por uma criança que ultrapassou determinada idade.',
      ],
      limits: [
        'Não inclui os créditos fiscais federais. O crédito federal por dependente, o crédito federal sobre a renda do trabalho e os créditos educacionais reduzem o imposto e não entram no cálculo.',
        'Não inclui a distinção entre ganhos de capital e renda comum, portanto um ano com renda de investimentos é calculado pelas alíquotas da renda comum.',
        'Não inclui a dedução para idosos, nem qualquer dedução fora dos valores-padrão e detalhados informados à esquerda.',
        'Não inclui a contribuição para a seguridade social de autônomos, cobrada sobre os rendimentos líquidos de uma pessoa autônoma, que tem sua própria base e alíquota.',
        'Não inclui a dedução do imposto estadual e local sobre a renda que muitos estados permitem dentro de suas deduções detalhadas.',
        'Não inclui as alíquotas de ganhos de capital, os sobreimpostos que alguns estados cobram de pessoas de alta renda nem os impostos de municípios e condados.',
        'Não usa a tabela para chefe de família de Vermont, cujas alíquotas de 2026 foram publicadas como valores preliminares, portanto o cálculo para um chefe de família de Vermont parte da tabela do declarante solteiro.',
        'Não contém todos os créditos estaduais. O crédito estadual sobre a renda do trabalho está incluído para os estados que o definem como uma porcentagem do crédito federal e para os três que o calculam por conta própria, e o crédito por dependente está incluído para os estados cujo crédito depende da idade da criança. Os créditos dos demais estados não entram no cálculo.',
      ],
      faq: [
        {
          q: 'Qual dedução devo usar?',
          a: 'A dedução padrão, a menos que as deduções detalhadas somem mais. A calculadora mostra a dedução padrão para a declaração fiscal e o valor detalhado lado a lado, para que a comparação seja imediata.',
        },
        {
          q: 'Qual é a diferença entre a alíquota efetiva e a marginal?',
          a: 'A alíquota marginal é a taxa aplicada ao próximo dólar de renda tributável. A alíquota efetiva é o imposto total dividido pela renda inteira, e ela é menor, porque as faixas acima da primeira incidem apenas sobre a parte da renda que as excede.',
        },
        {
          q: 'Por que o imposto aumenta em determinada renda?',
          a: 'Esse é o limite da faixa. Acima dele, mais um dólar é tributado pela alíquota seguinte, de modo que o imposto aumenta mais rápido do que a renda. A alíquota marginal indica em qual faixa a renda se encontra.',
        },
        {
          q: 'Isso inclui a Seguridade Social e o Medicare?',
          a: 'Não. São impostos sobre a folha de pagamento cobrados sobre o salário, com seus próprios tetos, e são calculados na calculadora de salário líquido.',
        },
        {
          q: 'Qual é o valor do imposto estadual?',
          a: 'É o imposto cobrado pelo próprio estado, calculado com base nas faixas de 2026 desse estado, sua dedução padrão, sua isenção pessoal e seus créditos. O estado é selecionado na lista, e a página o preenche com o estado de origem da solicitação quando a rede consegue identificá-lo. Ao mudar o estado, todo o valor muda junto.',
        },
        {
          q: 'Posso inserir meu próprio imposto estadual?',
          a: 'Sim. O campo abaixo do estado aceita um valor e substitui o valor calculado. Por padrão, ele fica vazio e, enquanto estiver vazio, a página mostra o resultado do cálculo.',
        },
        {
          q: 'Por que a página pede a idade de cada filho?',
          a: 'Porque os créditos fiscais estaduais para dependentes dependem da idade da criança. Nova York paga $1,000 por criança com menos de quatro anos e $500 por criança de quatro a dezesseis anos, Minnesota paga $1,800 por criança com menos de dezoito anos, e alguns estados não pagam nada por crianças que ultrapassaram determinada idade. As faixas são as idades usadas pelos estados como limite, e o número de crianças em cada faixa também entra no cálculo do crédito de renda auferida.',
        },
        {
          q: 'Este é o valor que vou dever?',
          a: 'É o imposto antes dos créditos e antes dos pagamentos já feitos durante o ano. Um reembolso adiciona os créditos, adiciona qualquer outra renda que não foi tributada via folha de pagamento e subtrai o que já foi pago.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, ajustes pela inflação para o ano-calendário tributário de 2026',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'IRS — Tópico Tributário 505, Retenção na Fonte e Pagamentos Estimados de Imposto',
          url: 'https://www.irs.gov/taxtopics/tc505',
        },
        {
          label: 'IRS — Tópico Tributário 611, Imposto de Renda',
          url: 'https://www.irs.gov/taxtopics/tc611',
        },
        {
          label: 'Tax Foundation — Alíquotas e faixas de imposto de renda individual estadual, 2026',
          url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
        },
        {
          label: 'Tax Foundation — Fatos e números 2026, alíquotas de imposto de renda individual estadual em 28 de abril de 2026',
          url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
        },
      ],
      relatedGuides: [
        {
          slug: 'income-tax-calculator-explained',
          title: 'Como o imposto de renda federal é calculado',
        },
      ],
    },

    'debt-payoff': {
      name: 'Calculadora de Quitação de Dívidas',
      title: 'Calculadora de Quitação de Dívidas: Avalanche and Snowball',
      description:
        'Compare a quitação de várias dívidas ao mesmo tempo: só mínimos, avalanche ou snowball, com os meses até zerar as dívidas e os juros economizados.',
      short: 'Quite várias dívidas ao mesmo tempo e compare as ordens.',
      category: 'Dívida',
      methodNote:
        'O modelo é uma simulação mês a mês: os juros incidem sobre o saldo no início do mês, cada dívida ainda em aberto recebe seu próprio pagamento mínimo e o restante do dinheiro vai para a dívida escolhida.',
      fields: {
        debtName: 'Dívida',
        balance: 'Saldo',
        rate: 'Taxa de juros',
        minimum: 'Pagamento mínimo',
        addDebt: 'Adicionar uma dívida',
        removeDebt: 'Remover esta dívida',
        extraPayment: 'Pagamento mensal extra',
        extraPaymentHint: 'além de todos os pagamentos mínimos',
      },
      terms: {
        strategies: {
          minimum: 'Somente os mínimos',
          avalanche: 'Avalanche',
          snowball: 'Bola de neve',
        },
        orderHints: {
          avalanche: 'maior taxa de juros primeiro',
          snowball: 'menor saldo primeiro',
        },
      },
      result: {
        headlineLabel: 'Juros economizados',
        interestSaved: 'Juros economizados em comparação com os pagamentos mínimos',
        monthsToFree: 'Meses até ficar sem dívidas',
        totalInterest: 'Juros totais',
        totalPaid: 'Total pago',
        minimumOnly: 'Somente os mínimos',
        avalanche: 'Avalanche',
        snowball: 'Bola de neve',
        minimumsNeverCover: 'Nunca quitado',
        minimumsNeverCoverNote:
          'Pelo menos uma dessas dívidas cobra mais juros em um mês do que os pagamentos quitam, de modo que o saldo aumenta em vez de diminuir. Uma sequência que nunca quita as dívidas não tem cronograma concluído, portanto não informa meses nem juros: esses números descreveriam o fim da simulação, e não as dívidas.',
        note:
          'Avalanche paga primeiro a dívida com a maior taxa e custa menos juros. Snowball quita primeiro o menor saldo e conclui essa dívida mais cedo. A diferença entre os dois é o custo da ordem.',
      },
      resultNote:
        'As três sequências usam as mesmas dívidas e o mesmo pagamento extra. A única coisa que muda é a ordem em que o dinheiro extra é aplicado.',
      chart: {
        title: 'O saldo em cada ordem',
        note: 'Uma sequência que nunca quita as dívidas fica excluída: seu saldo aumenta em vez de diminuir, e o formato dessa linha descreveria o fim da simulação, e não um cronograma. A linha do pagamento extra chega a zero.',
        xAxis: 'years',
        series: [
          { key: 'avalanche', label: 'Avalanche' },
          { key: 'snowball', label: 'Bola de neve' },
          { key: 'minimumOnly', label: 'Somente os mínimos' },
        ],
      },
      formula:
        'juros do mês = saldo no início do mês × taxa anual ÷ 12; cada dívida em aberto tem sua própria parcela mínima, com os juros primeiro e o principal depois; o restante do dinheiro é aplicado na dívida indicada pela ordem',
      method: [
        'O cálculo é uma simulação mês a mês. No início de cada mês, os juros são cobrados sobre o saldo e acrescidos a ele. O dinheiro disponível naquele mês é a soma de todos os pagamentos mínimos mais o pagamento extra informado à esquerda. Toda dívida que ainda tem saldo tem seu próprio pagamento mínimo, e esse pagamento cobre primeiro os juros e depois o principal.',
        'Uma dívida que foi quitada deixa de ter pagamento mínimo, e esse mínimo se soma ao dinheiro destinado à próxima dívida. Esse é o mecanismo por trás da diferença entre as ordens: o mesmo valor mensal, aplicado a dívidas diferentes, zera saldos diferentes mais cedo.',
        'A ordem avalanche envia o dinheiro extra primeiro para a maior taxa de juros. Ela custa menos em juros, porque os juros que deixa de pagar são os mais caros entre os que o leitor está pagando.',
        'A ordem bola de neve envia o dinheiro extra primeiro para o menor saldo. Ela custa mais juros no total e quita uma conta mais cedo, o que representa um tipo diferente de resultado. A calculadora mostra os dois, além dos juros economizados em cada caso, para que possam ser comparados com os mesmos números.',
      ],
      limits: [
        'Ela não simula taxas variáveis. Um cartão de crédito com taxa variável muda os juros conforme o índice se movimenta, e o cronograma aqui pressupõe que a taxa permanece como foi informada.',
        'Ela não simula tarifas: tarifas de atraso, de transferência de saldo e anuais do cartão não entram no total.',
        'Ela cobra juros mensalmente. Um cartão de crédito que compensa diariamente cobra um pouco mais ao longo do ano, e o valor real de um saldo de cartão costuma ser um pouco maior do que este.',
        'Ela não simula o tratamento tributário dos juros, que em algumas dívidas podem ser deduzidos e em outras não.',
        'Ela não simula alterações nos pagamentos mínimos, que os credores às vezes reduzem em caso de dificuldade financeira e às vezes aumentam à medida que o saldo diminui.',
      ],
      faq: [
        {
          q: 'Qual é a diferença entre avalanche e bola de neve?',
          a: 'Apenas a ordem. Avalanche envia o dinheiro extra primeiro para a maior taxa de juros, enquanto bola de neve envia primeiro para o menor saldo. As dívidas, os pagamentos mínimos e o pagamento extra são os mesmos nas duas simulações.',
        },
        {
          q: 'Qual das duas economiza mais dinheiro?',
          a: 'Avalanche, nos juros. O dinheiro extra quita primeiro a dívida mais cara, de modo que menos juros se acumulam durante a existência das dívidas. A calculadora mostra a diferença nos juros economizados para cada ordem.',
        },
        {
          q: 'Por que a bola de neve existe, se custa mais?',
          a: 'Ele quita primeiro o menor saldo, de modo que um saldo chega a zero mais cedo. Esse é um resultado diferente daquele medido pelos juros, e a calculadora mostra ambos para que os dois possam ser comparados com os mesmos números.',
        },
        {
          q: 'Como os juros são calculados?',
          a: 'Sobre o saldo no início de cada mês, à taxa anual dividida por doze, e ele é acrescentado ao saldo. Os pagamentos então são aplicados primeiro aos juros e depois ao principal.',
        },
        {
          q: 'O que acontece com o pagamento mínimo de uma dívida que é quitada?',
          a: 'Ele é acrescentado ao dinheiro destinado à próxima dívida, de modo que o valor mensal destinado às dívidas nunca diminui. É isso que faz com que as datas de quitação sejam mais próximas do que a soma dos cronogramas individuais.',
        },
        {
          q: 'Isso considera um cartão de crédito que compõe os juros diariamente?',
          a: 'Não. O modelo cobra juros uma vez por mês. Um cartão que compõe os juros todos os dias cobra um pouco mais ao longo de um ano, de modo que o valor real de um saldo de cartão geralmente é um pouco maior do que o mostrado aqui.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Perguntas e respostas do CFPB para consumidores',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Ferramentas para cartões de crédito e orientação ao consumidor',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'Como funciona a quitação de várias dívidas',
        },
      ],
    },

    'debt-snowball': {
      name: 'Calculadora de bola de neve',
      title: 'Calculadora de bola de neve: menor saldo primeiro',
      description:
        'Calculadora de bola de neve: cada real livre vai para o menor saldo primeiro, com os meses até ficar sem dívidas e os juros que essa ordem custa.',
      short: 'Quita o menor saldo primeiro, com os meses até ficar sem dívidas.',
      category: 'Dívida',
      methodNote:
        'O modelo é a simulação mês a mês que o site usa para todas as ordens de pagamento. A bola de neve é uma delas; a calculadora de quitação de dívidas roda as mesmas dívidas nas duas ordens.',
      fields: {
        debtName: 'Dívida',
        balance: 'Saldo',
        rate: 'Taxa de juros',
        minimum: 'Pagamento mínimo',
        addDebt: 'Adicionar uma dívida',
        removeDebt: 'Remover esta dívida',
        extraPayment: 'Pagamento mensal extra',
        extraPaymentHint: 'além de todos os pagamentos mínimos',
      },
      result: {
        headlineLabel: 'Juros economizados frente aos mínimos',
        monthsToFree: 'Meses até ficar sem dívidas',
        totalInterest: 'Juros totais',
        totalPaid: 'Total pago',
        minimumOnly: 'Somente os mínimos',
        minimumsNeverCover: 'Nunca quitado',
        minimumsNeverCoverNote:
          'Pelo menos uma dessas dívidas cobra mais juros em um mês do que os pagamentos quitam, de modo que o saldo aumenta em vez de diminuir. Uma sequência que nunca quita as dívidas não tem cronograma concluído, portanto não informa meses nem juros: esses números descreveriam o fim da simulação, e não as dívidas.',
        note: 'A ordem de bola de neve, sobre as dívidas e o pagamento extra que você inseriu.',
      },
      resultNote:
        'As duas linhas usam as mesmas dívidas e o mesmo pagamento extra. A única coisa que muda é para onde vai o dinheiro extra.',
      chart: {
        title: 'O saldo na ordem de bola de neve',
        note: 'Uma sequência que nunca quita as dívidas fica de fora: seu saldo aumenta em vez de diminuir. A linha do pagamento extra chega a zero.',
        xAxis: 'years',
        series: [
          { key: 'order', label: 'Bola de neve' },
          { key: 'minimumOnly', label: 'Somente os mínimos' },
        ],
      },
      formula:
        'juros do mês = saldo no início do mês × taxa anual ÷ 12; cada dívida em aberto recebe o próprio pagamento mínimo; o que sobra vai para o menor saldo e, depois de quitado, para o seguinte',
      method: [
        'O cálculo é uma simulação mês a mês. No início de cada mês os juros são cobrados sobre o saldo e somados a ele. O dinheiro disponível no mês é a soma de todos os pagamentos mínimos mais o pagamento extra inserido à esquerda.',
        'Na bola de neve o dinheiro extra vai para a dívida de menor saldo. O pagamento cobre primeiro os juros daquele mês e reduz o saldo com o que sobra. Quando a dívida é quitada, o pagamento mínimo dela entra no dinheiro que vai para o próximo menor saldo, então o valor que sai da conta todo mês não diminui.',
        'Essa é toda a diferença em relação à ordem de avalanche: o mesmo total mensal, apontado para outra dívida. O menor saldo chega a zero antes, e os juros do plano inteiro são maiores do que os que a avalanche cobra nos mesmos números.',
      ],
      limits: [
        'Ela não simula taxas variáveis. Um cartão de crédito com taxa variável muda os juros conforme o índice se movimenta, e o cronograma aqui pressupõe que a taxa permanece como foi informada.',
        'Ela não simula tarifas: tarifas de atraso, de transferência de saldo e anuais do cartão não entram no total.',
        'Ela cobra juros mensalmente. Um cartão de crédito que compensa diariamente cobra um pouco mais ao longo do ano, e o valor real de um saldo de cartão costuma ser um pouco maior do que este.',
        'Ela não simula uma mudança nos pagamentos mínimos, que os credores às vezes reduzem por dificuldade financeira e às vezes aumentam conforme o saldo cai.',
      ],
      faq: [
        {
          q: 'O que é a ordem de bola de neve?',
          a: 'Cada dívida recebe o próprio pagamento mínimo, e o dinheiro extra vai para a dívida de menor saldo até quitá-la. Depois o pagamento mínimo dela entra no dinheiro que vai para o próximo menor saldo, e assim por diante.',
        },
        {
          q: 'Por que a bola de neve quita uma dívida antes?',
          a: 'Porque o dinheiro extra é apontado para o saldo que exige menos dinheiro para desaparecer. A menor dívida chega a zero nos primeiros meses, e o pagamento que ia para ela fica livre para a seguinte.',
        },
        {
          q: 'Quanto a bola de neve custa em comparação com a avalanche?',
          a: 'Mais juros no total, com as mesmas dívidas e o mesmo pagamento extra. O dinheiro extra para o menor saldo primeiro, e não a dívida mais cara, então os juros caros continuam sendo cobrados pelo caminho. A calculadora de quitação de dívidas mostra a diferença entre as duas simulações em dólares.',
        },
        {
          q: 'Como os juros são calculados aqui?',
          a: 'Sobre o saldo no início de cada mês, à taxa anual dividida por doze, e são somados ao saldo. Os pagamentos vão primeiro para esses juros e depois para o principal.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Perguntas e respostas do CFPB para consumidores',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Ferramentas para cartões de crédito e orientação ao consumidor',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'Como funciona a quitação de várias dívidas',
        },
      ],
    },

    'debt-avalanche': {
      name: 'Calculadora de avalanche',
      title: 'Calculadora de avalanche: maior juros primeiro',
      description:
        'Calculadora de avalanche: cada real livre vai para a maior taxa de juros primeiro, com os meses até ficar sem dívidas e os juros que essa ordem economiza.',
      short: 'Quita a maior taxa de juros primeiro, com os juros que essa ordem economiza.',
      category: 'Dívida',
      methodNote:
        'O modelo é a simulação mês a mês que o site usa para todas as ordens de pagamento. A avalanche é uma delas; a calculadora de quitação de dívidas roda as mesmas dívidas nas duas ordens.',
      fields: {
        debtName: 'Dívida',
        balance: 'Saldo',
        rate: 'Taxa de juros',
        minimum: 'Pagamento mínimo',
        addDebt: 'Adicionar uma dívida',
        removeDebt: 'Remover esta dívida',
        extraPayment: 'Pagamento mensal extra',
        extraPaymentHint: 'além de todos os pagamentos mínimos',
      },
      result: {
        headlineLabel: 'Juros economizados frente aos mínimos',
        monthsToFree: 'Meses até ficar sem dívidas',
        totalInterest: 'Juros totais',
        totalPaid: 'Total pago',
        minimumOnly: 'Somente os mínimos',
        minimumsNeverCover: 'Nunca quitado',
        minimumsNeverCoverNote:
          'Pelo menos uma dessas dívidas cobra mais juros em um mês do que os pagamentos quitam, de modo que o saldo aumenta em vez de diminuir. Uma sequência que nunca quita as dívidas não tem cronograma concluído, portanto não informa meses nem juros: esses números descreveriam o fim da simulação, e não as dívidas.',
        note: 'A ordem de avalanche, sobre as dívidas e o pagamento extra que você inseriu.',
      },
      resultNote:
        'As duas linhas usam as mesmas dívidas e o mesmo pagamento extra. A única coisa que muda é para onde vai o dinheiro extra.',
      chart: {
        title: 'O saldo na ordem de avalanche',
        note: 'Uma sequência que nunca quita as dívidas fica de fora: seu saldo aumenta em vez de diminuir. A linha do pagamento extra chega a zero.',
        xAxis: 'years',
        series: [
          { key: 'order', label: 'Avalanche' },
          { key: 'minimumOnly', label: 'Somente os mínimos' },
        ],
      },
      formula:
        'juros do mês = saldo no início do mês × taxa anual ÷ 12; cada dívida em aberto recebe o próprio pagamento mínimo; o que sobra vai para a maior taxa e, depois de quitada, para a seguinte',
      method: [
        'O cálculo é uma simulação mês a mês. No início de cada mês os juros são cobrados sobre o saldo e somados a ele. O dinheiro disponível no mês é a soma de todos os pagamentos mínimos mais o pagamento extra inserido à esquerda.',
        'Na avalanche o dinheiro extra vai para a dívida com a maior taxa de juros. O pagamento cobre primeiro os juros daquele mês e reduz o saldo com o que sobra. Quando a dívida é quitada, o pagamento mínimo dela entra no dinheiro que vai para a próxima maior taxa, então o valor que sai da conta todo mês não diminui.',
        'A ordem é escolhida para deter os juros mais caros primeiro, então com as mesmas dívidas e o mesmo pagamento extra a avalanche cobra menos juros das duas ordens. Ela não zera um saldo tão cedo quanto a bola de neve, e a calculadora mostra os meses nos dois casos.',
      ],
      limits: [
        'Ela não simula taxas variáveis. Um cartão de crédito com taxa variável muda os juros conforme o índice se movimenta, e o cronograma aqui pressupõe que a taxa permanece como foi informada.',
        'Ela não simula tarifas: tarifas de atraso, de transferência de saldo e anuais do cartão não entram no total.',
        'Ela cobra juros mensalmente. Um cartão de crédito que compensa diariamente cobra um pouco mais ao longo do ano, e o valor real de um saldo de cartão costuma ser um pouco maior do que este.',
        'Ela não simula uma mudança nos pagamentos mínimos, que os credores às vezes reduzem por dificuldade financeira e às vezes aumentam conforme o saldo cai.',
      ],
      faq: [
        {
          q: 'O que é a ordem de avalanche?',
          a: 'Cada dívida recebe o próprio pagamento mínimo, e o dinheiro extra vai para a dívida com a maior taxa de juros até quitá-la. Depois o pagamento mínimo dela entra no dinheiro que vai para a próxima maior taxa, e assim por diante.',
        },
        {
          q: 'Por que a avalanche custa menos em juros?',
          a: 'Porque o dinheiro extra cai no saldo que cobra mais caro por mês. Cada real de principal retirado desse saldo detém a maior taxa do plano, então menos juros se acumulam ao longo da vida das dívidas.',
        },
        {
          q: 'Quanto a avalanche economiza frente aos mínimos?',
          a: 'A calculadora mostra a diferença entre a simulação de avalanche e essas mesmas dívidas pagas apenas com os mínimos. É um valor em dólares para os números que você inseriu, e fica vazio quando os mínimos não quitam as dívidas.',
        },
        {
          q: 'Como os juros são calculados aqui?',
          a: 'Sobre o saldo no início de cada mês, à taxa anual dividida por doze, e são somados ao saldo. Os pagamentos vão primeiro para esses juros e depois para o principal.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Perguntas e respostas do CFPB para consumidores',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Ferramentas para cartões de crédito e orientação ao consumidor',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'Como funciona a quitação de várias dívidas',
        },
      ],
    },

    'amortization-calculator': {
      name: 'Calculadora de amortização',
      title: 'Calculadora de amortização: tabela do empréstimo por ano',
      description:
        'Calculadora de amortização: a prestação mensal de um empréstimo a taxa fixa, os juros totais e o principal, os juros e o saldo de cada ano.',
      short: 'A prestação mensal, os juros totais e a tabela ano a ano de um único empréstimo.',
      category: 'Início',
      methodNote:
        'A prestação, a tabela e o efeito de um pagamento extra de principal estão explicados abaixo. A página modela o empréstimo sozinho: imposto predial, seguro e condomínio não fazem parte dela.',
      fields: {
        loanAmount: 'Valor do empréstimo',
        interestRate: 'Taxa de juros',
        annualFixed: 'anual, fixa',
        loanTerm: 'Prazo do empréstimo',
        extraPrincipal: 'Principal extra',
        perMonth: 'por mês',
        firstPayment: 'Primeiro pagamento',
        month: 'mês',
      },
      terms: {
        years: (n: number) => `${n} ${n === 1 ? 'ano' : 'anos'}`,
      },
      table: {
        heading: 'A tabela, ano a ano',
        year: 'Ano',
        principal: 'Principal',
        interest: 'Juros',
        balance: 'Saldo',
      },
      result: {
        headlineLabel: 'Prestação mensal (principal e juros)',
        totalInterest: 'Juros totais',
        totalPaid: 'Total pago',
        paidOff: 'Quitado',
        note: 'A prestação, os juros e o saldo, usando os números que você inseriu.',
      },
      resultNote:
        'Altere qualquer campo e a tabela é reconstruída conforme você digita. O cálculo é executado nesta página; nada é enviado para lugar nenhum.',
      chart: {
        title: 'O saldo e os juros, ano a ano',
        note: 'O saldo cai conforme o empréstimo é pago, e os juros cobrados em cada ano caem junto.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Saldo' },
          { key: 'interest', label: 'Juros pagos' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        'A prestação mensal vem da fórmula padrão de amortização, a mesma que um credor usa:',
        'P é o valor emprestado, r é a taxa anual dividida por doze e n é o prazo em meses. A partir desse número a tabela é construída mês a mês: os juros são cobrados sobre o saldo em aberto no início do mês, e o que resta da prestação depois desses juros reduz o saldo.',
        'A tabela agrupa os meses em anos. Cada linha é um ano de pagamentos: o principal que foi para o saldo, os juros cobrados e o saldo ainda em aberto no fim do ano.',
        'Um pagamento mensal extra vai para o principal, então reduz o saldo sobre o qual os juros do mês seguinte são cobrados. A prestação continua igual, o empréstimo termina antes e os juros totais caem.',
      ],
      limits: [
        'Ela modela apenas taxa fixa. Um empréstimo de taxa variável ou uma linha de crédito muda os juros conforme o índice se movimenta, e esta tabela pressupõe que a taxa permanece como foi informada.',
        'Ela cobre apenas o empréstimo. Imposto predial, seguro residencial e taxa de condomínio são custos ao lado do empréstimo e não estão nestes números.',
        'Ela não inclui tarifas: taxa de abertura, pontos, custos de fechamento e tarifas de atraso não entram no total.',
        'Pressupõe um pagamento todo mês, sem nenhum atrasado ou vencido, e uma taxa que não muda antes de o empréstimo ser quitado.',
      ],
      faq: [
        {
          q: 'O que é uma tabela de amortização?',
          a: 'É o empréstimo escrito pagamento por pagamento: quanto de cada prestação são juros, quanto reduz o saldo e o que sobra depois. A tabela desta página é essa mesma, agrupada por anos.',
        },
        {
          q: 'Como a prestação mensal é calculada?',
          a: 'Pela fórmula padrão de amortização: M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), em que P é o valor emprestado, r é a taxa mensal e n é o número de pagamentos. A prestação é constante; só muda a divisão entre juros e principal.',
        },
        {
          q: 'Por que os primeiros pagamentos são quase todos juros?',
          a: 'Porque os juros são cobrados sobre o saldo em aberto no início do mês, e no primeiro ano esse saldo está perto do empréstimo inteiro. Assim os juros levam a maior parte da prestação e a parcela de principal é pequena; ao longo do prazo as duas se invertem.',
        },
        {
          q: 'Qual é a prestação de um empréstimo de $320,000 a 6.5% em 30 anos?',
          a: 'São $2,022.62 por mês, e os juros ao longo da vida do empréstimo são $408,140.64. No total são devolvidos $728,140.64 pelos $320,000 emprestados.',
        },
        {
          q: 'O que acontece com o último pagamento?',
          a: 'Uma prestação arredondada deixa alguns centavos em aberto no fim do prazo, então o último pagamento é ajustado para fechar o empréstimo exatamente em zero. Os credores ajustam o último pagamento da mesma forma.',
        },
        {
          q: 'Um pagamento extra encurta o prazo ou reduz a prestação?',
          a: 'Encurta o prazo. O extra vai para o principal, então o saldo sobre o qual os juros do mês seguinte são cobrados fica menor enquanto a prestação continua igual. O empréstimo termina antes e os juros totais caem.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Como calcular uma prestação de hipoteca',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
      ],
      relatedGuides: [
        {
          slug: 'how-to-read-an-amortization-schedule',
          title: 'Como ler uma tabela de amortização',
        },
        {
          slug: 'how-mortgage-amortization-works',
          title: 'Como funciona a amortização de um financiamento imobiliário',
        },
      ],
    },

  },
};
