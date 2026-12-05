import type { Messages } from './types';

// The Brazilian Portuguese of the site.
//
// Every text here mirrors the block of the same name in src/i18n/en.ts. When the English
// changes, the block is revised by hand: nothing here is produced at build time.
//
// It is Brazilian in grammar and vocabulary, written as a Brazilian developer would say it,
// not word for word. The opening line of the site stays in English, and code is never translated.
export const ptBR: Messages = {
  htmlLang: 'pt-BR',
  meta: {
    title: 'Trama: business logic first framework',
    description:
      'Trama é um framework PHP para construir painéis administrativos que coloca a regra de negócio em primeiro lugar. Suas regras ficam na sua API, e o Trama monta o painel em cima delas, sem nunca passar por fora.',
  },
  header: {
    homeLabel: 'Trama, início',
    navLabel: 'Principal',
    why: 'Por que o Trama',
    docs: 'Documentação',
    planned: ['Componentes', 'Sobre'],
    menu: 'Menu',
    soon: 'em breve',
    languageLabel: 'Idioma',
    skip: 'Ir para o conteúdo',
  },
  hero: {
    lead: 'Suas regras de negócio ficam na sua API. O Trama monta o painel administrativo em cima delas, sem nunca passar por fora.',
    what: 'Um framework PHP para painéis administrativos. Parte do Filament e foi pensado para projetos corporativos, de vida longa, mantidos por vários times.',
    seeCode: 'Ver uma página em código',
    costs: 'O que custa',
    status: 'O design vem primeiro. A primeira versão, a 0.1.0, já saiu.',
    statusLink: 'Em que pé está',
    saveTitle: 'Um salvamento, do início ao fim',
    panel: 'Painel',
    api: 'API',
    sends: 'Alguém clica em Salvar na tela de um cliente. O painel envia o formulário e não decide nada.',
    answers: 'A regra está aqui, então a resposta sai daqui.',
    shows:
      'Continua na página, mantém o que foi digitado e marca o campo com a mensagem que a API escreveu. Não repete nenhuma validação.',
  },
  why: {
    title: 'Por que as regras ficam atrás da API',
    lead: 'O motivo é o que acontece com um sistema quando o painel administrativo alcança os dados por conta própria.',
    reasons: [
      {
        title: 'Uma segunda porta',
        text: 'Um painel administrativo com acesso direto aos dados é uma segunda porta de entrada no sistema.',
      },
      {
        title: 'Regras que dá para pular',
        text: 'Tudo o que a aplicação garante (validação, permissões, efeitos colaterais, auditoria) o painel consegue pular: basta salvar um registro.',
      },
      {
        title: 'Erosão, com os anos',
        text: 'Num projeto que dura anos e passa por vários times, é por essa porta que as regras de negócio vão se perdendo.',
      },
    ],
    direct: {
      title: 'Um painel com acesso direto',
      text: 'Duas entradas. Só uma delas passa pelas regras.',
      alt: 'A aplicação chega aos dados passando pelas regras. O painel administrativo chega direto aos dados e pula as regras.',
    },
    trama: {
      title: 'Um painel Trama',
      text: 'Uma entrada só. O painel é um cliente da API como qualquer outro.',
      alt: 'A aplicação e o painel Trama chegam aos dados pela API, que é onde as regras estão.',
    },
    labels: {
      application: 'Aplicação',
      rules: 'Regras',
      data: 'Dados',
      adminPanel: 'Painel admin',
      skips: 'pula as regras',
      yourApi: 'Sua API',
      theRules: 'as regras',
      tramaPanel: 'Painel Trama',
    },
    conclusion: 'O Trama tira essa porta. As regras ficam em um lugar só, e quem diz não é a API.',
  },
  // The code of the example is not translated.
  page: {
    title: 'Uma tela é uma classe. Uma página é uma lista de blocos.',
    lead: 'Qualquer bloco cabe em qualquer página, em qualquer ordem: exibição, formulário, tabela, abas, colunas, ação. Abaixo, uma página de detalhe e a chamada que monta cada parte dela.',
    callsLabel: 'As chamadas que montam esta página',
    calls: {
      title: 'O título da página.',
      actions: 'Os botões ao lado do título.',
      columns: 'Coloca blocos lado a lado. Aqui o primeiro tem o dobro da largura do segundo.',
      section: 'Agrupa blocos em uma caixa com título.',
      display: 'Apresentação dos dados, somente leitura.',
      tabs: 'Mostra um grupo de blocos por vez.',
      tab: 'Um grupo. Uma aba lazy só carrega o conteúdo quando é aberta.',
      table: 'Uma tabela. As linhas vêm de um Source, a classe que conversa com a API.',
    },
    mockAlt:
      'Uma página de detalhe: um título, dois botões no cabeçalho, duas seções lado a lado e abas com uma tabela',
    hint: 'Escolha uma chamada, ou aponte para um bloco, para ver as linhas que o montam.',
    codeLabel: 'O código da página de detalhe',
    scrollHint: 'Role para o lado',
    after: 'Os dados vêm de um Source, a classe que conversa com a API. A página nunca pede nada a um banco de dados.',
  },
  design: {
    title: 'O que guia o design',
    lead: 'Os critérios que cada interface do framework precisa atender antes de entrar no Trama.',
    principles: [
      {
        name: 'Nada escondido',
        text: 'Sem propriedades mágicas, sem comportamento que depende do nome de uma variável, sem registro interno. O que um método recebe está na assinatura dele.',
      },
      { name: 'Um jeito só de fazer cada coisa', text: 'Quando existem dois jeitos, um deles é removido.' },
      {
        name: 'As decisões são locais',
        text: 'A tela diz o que usa, no lugar onde usa. Não existe um registro central para aprender.',
      },
      { name: 'A API é dona das regras', text: 'O painel mostra e pede. Não decide quem pode fazer o quê.' },
      {
        name: 'Os nomes dizem o que a coisa é',
        text: 'No contexto dela, mesmo que isso deixe o nome mais comprido.',
      },
    ],
  },
  who: {
    title: 'Para um tipo específico de projeto',
    lead: 'O Trama melhora o Filament para um tipo de projeto, não para todos.',
    kinds: ['Corporativo', 'De vida longa', 'Mantido por vários times'],
    builtTitle: 'Parte do Filament, com gratidão',
    built: {
      before: 'O ',
      link: 'Filament',
      after:
        ' deu ao Trama os componentes e o código de front-end. O Trama mantém isso e substitui a camada em cima da qual o projeto é escrito.',
    },
    underneath: 'Por baixo rodam Livewire, Alpine e Laravel, fora da vista do código do projeto.',
    compare: 'A comparação com o Filament, ponto a ponto',
  },
  costs: {
    title: 'O que custa',
    items: [
      {
        cost: 'Precisa de uma API.',
        said: 'Se você tem um banco de dados e quer um CRUD para amanhã, o Filament é a melhor escolha.',
      },
      {
        cost: 'Menos componentes no começo.',
        said: 'Eles são portados conforme a necessidade. A página de componentes vai mostrar o estado de cada um.',
      },
      { cost: 'Prototipar é mais lento.', said: 'Não existe atalho de um model para uma tela.' },
    ],
  },
  state: {
    title: 'Em que pé está',
    lead: 'O Trama está sendo construído com o design primeiro.',
    notBuilt: 'O design está escrito. O framework está em construção, e hoje tem um painel com login contra uma API, menu, páginas protegidas e uma listagem de registros lidos de uma API.',
    decisions: 'decisões registradas, cada uma com o que foi rejeitado e por quê',
    designs: 'documentos de design, um para cada parte do framework',
    counted: 'Contados em 1 de dezembro de 2026.',
    noComponent:
      'Nenhum componente foi revisado ainda, então nenhum está disponível para um projeto. A página de componentes vai mostrar o estado de cada um',
    orderTitle: 'A ordem do trabalho',
    orderText: 'Cada fatia atravessa todas as camadas e termina em uma tela que dá para abrir no navegador.',
    // Mirrors: the steps of src/data/state.ts, one by one.
    steps: {
      '0': {
        source: 'Foundation',
        name: 'Fundação',
        endsWith:
          'O fork no repositório, compilando, com CI. A aplicação de demonstração rodando. A prova: um campo de texto, um select e uma tabela',
      },
      '1': {
        source: 'List',
        name: 'Listagem',
        endsWith:
          'Login contra a API de demonstração e uma página de listagem: `Source`, `ApiContract`, `Table`, paginação, filtros, estado vazio. Depois, o mesmo sobre duas APIs públicas',
      },
      '2': {
        source: 'Record',
        name: 'Registro',
        endsWith:
          'Uma página de detalhe e uma de edição: exibição, formulário, envio, erros de validação, `NextStep`',
      },
      '3': {
        source: 'Actions',
        name: 'Ações',
        endsWith: 'Ações de linha, de cabeçalho e em massa, modal, confirmação',
      },
      '4': { source: 'Reactivity', name: 'Reatividade', endsWith: 'Visibilidade, campos live, `onChange`' },
      '5': {
        source: 'Custom views',
        name: 'Views customizadas',
        endsWith: 'Campo customizado, bloco customizado, `ViewAction`',
      },
    },
  },
  footer: {
    name: 'é, na tecelagem, o fio que atravessa o tear, por cima e por baixo dos fios fixos, e transforma tudo em tecido. O framework é esse fio entre um painel e as APIs que estão por trás dele.',
    pages: 'Páginas',
    home: 'Início',
    builtBy: 'Feito por',
    builtOn: 'Construído sobre',
    startsFrom: { before: 'O Trama parte do ', link: 'Filament', after: ', que usa a licença MIT.' },
  },
};
