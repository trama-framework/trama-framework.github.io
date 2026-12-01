import type { WhyMessages } from './why.types';

// The Brazilian Portuguese of the "Why Trama" page.
//
// It mirrors src/i18n/why.en.ts, block by block, and is revised by hand when that file changes.
// The sources of each statement are named there. Quotations of the Filament documentation are
// translated here, and say so on the page by naming the documentation, which is in English.
// Code, names of methods and names of files are never translated.
export const whyPtBR: WhyMessages = {
  meta: {
    title: 'Por que o Trama',
    description:
      'O que o Filament oferece, o que o Trama muda e por quê, ponto a ponto, com código dos dois lados.',
  },
  title: 'Por que o Trama',
  lead: 'O Trama parte do Filament e mantém os componentes dele. O que muda é a camada em cima da qual o projeto é escrito, para um tipo de projeto: corporativo, de vida longa, mantido por vários times.',
  second:
    'A mudança se resume a uma coisa. Um painel Trama não tem outro caminho até os dados a não ser a API, então não dá para passar por fora das regras de negócio. Os outros pontos vêm do mesmo cuidado: o que uma tela faz está escrito onde dá para ler.',
  honest: {
    title: 'Um design comparado com um produto',
    text: [
      'O Filament 5 existe e roda. O Trama está desenhado, e as primeiras peças estão em construção.',
      'Todo exemplo do Trama nesta página vem do design dele, e a maior parte ainda não roda. Todo exemplo do Filament foi copiado do Filament v5.12.0 e tem o link para o arquivo de onde saiu.',
    ],
  },
  reading: {
    title: 'Como ler',
    text: [
      'Cada ponto mostra o que o Filament faz, o que o Trama muda e por que isso importa em um projeto longo. Onde o Filament oferece outro caminho, isso é dito. Onde o jeito do Trama tem um custo, isso também é dito.',
      'A comparação é sobre o caminho em que cada framework coloca um projeto no começo, não sobre o que um time cuidadoso consegue fazer com qualquer um dos dois.',
    ],
  },
  index: { title: 'Os nove pontos', subject: 'Assunto', filament: 'No Filament', trama: 'No Trama' },
  labels: {
    filament: 'Filament 5',
    trama: 'Trama, no design',
    matters: 'Por que isso importa em um projeto longo',
    otherWay: 'Outro caminho no Filament',
    cost: 'O que o jeito do Trama custa',
    copiedFrom: 'Copiado de',
    excerpt: 'trecho',
    noCode: 'Sem código para mostrar',
    scroll: 'Role para o lado',
  },
  rows: {
    data: {
      subject: 'Dados',
      inFilament: 'Eloquent, direto no banco de dados',
      inTrama: 'Só pela API',
      matters: 'As regras ficam em um lugar só e ninguém passa por fora delas.',
      filament: [
        'Um resource do Filament é construído para um model do Eloquent. A documentação começa por aí: resources são classes estáticas usadas para construir interfaces de CRUD para os seus models do Eloquent.',
        'Quando a página de edição é salva, os valores do formulário vão para o model, e o model grava no banco de dados.',
      ],
      trama: [
        'Um source é o único lugar que conversa com uma API, e uma página salva chamando esse source. O update() padrão envia PUT /customers/15 com os valores do formulário.',
        'O Trama não tem conexão com banco de dados, então não existe outra coisa para chamar.',
      ],
      otherWay:
        'Dá para sobrescrever handleRecordUpdate() e salvar em outro lugar, e desde o Filament 4 uma tabela pode receber as linhas de qualquer array com records(), em vez de uma query. As duas coisas são escolhidas tela por tela. O caminho em que um resource novo começa é o model.',
      cost: 'Toda tela precisa de uma API por trás, inclusive aquelas para as quais um model e uma migration teriam bastado.',
    },
    permissions: {
      subject: 'Permissões',
      inFilament: 'Policies verificadas dentro do painel',
      inTrama: 'A API nega, o painel só mostra',
      matters: 'Uma regra de acesso, não duas que se afastam com o tempo.',
      filament: [
        'O Filament observa as policies de model registradas na aplicação: viewAny(), create(), update(), view(), delete() e as demais decidem o que o painel deixa uma pessoa abrir e fazer. Uma ação do projeto é autorizada com authorize(), ou mostrada e escondida com visible().',
        'A regra roda dentro do painel. Quando os mesmos dados também são acessados por uma API, a regra precisa existir lá também.',
      ],
      trama: [
        'Quem nega é a API. Uma tela pode ler o que a API disse sobre a pessoa (os scopes da sessão, ou o "can" de um registro) para decidir se um botão é desenhado, e é só isso que ela faz: hasScope() não esconde nem bloqueia nada sozinho.',
        'Quando a API responde 403, o painel mostra a mensagem que a API escreveu.',
      ],
      otherWay:
        'Um resource pode pular a verificação das policies com $shouldSkipAuthorization, para um projeto que garante o acesso em outro lugar.',
      cost: 'Se o visible() não for escrito, o botão aparece e a recusa só vem depois do clique. E o painel não compensa uma API que não verifica.',
    },
    parameters: {
      subject: 'Parâmetros',
      inFilament: 'Injetados pelo nome da variável',
      inTrama: 'Uma assinatura explícita e um contexto tipado',
      matters: 'Quem acabou de chegar lê o método e entende.',
      filament: [
        'A maioria dos métodos que configuram um componente aceita uma função, e o Filament preenche os parâmetros dessa função por reflection. A documentação diz que esses utilitários injetados exigem nomes específicos de parâmetro, e que sem isso o Filament não sabe o que injetar.',
        'Os nomes são comparados no código-fonte: $state, $record, $get, $set, $operation e os demais.',
      ],
      trama: [
        'Um método declara o que recebe. A situação (registro, pai, sessão, valores do formulário) chega sempre como um único DataContext. Algo para construir chega como uma factory. Um serviço chega pelo construtor.',
        'Nada é resolvido pelo nome de uma variável.',
      ],
      otherWay:
        'Nem todo utilitário depende do nome. Get e Set também são resolvidos pelo tipo, e o registro também, quando o parâmetro é tipado com a classe do model. $state, $rawState e $operation são resolvidos só pelo nome.',
      cost: 'Escreve-se mais. O contexto aparece em toda assinatura, e um valor é alcançado por meio dele, como em $context->model->blocked.',
    },
    pages: {
      subject: 'Páginas',
      inFilament: 'Geradas a partir de um resource',
      inTrama: 'Toda tela é uma classe feita de blocos',
      matters: 'Uma tela fora do comum não é uma gambiarra.',
      filament: [
        'O make:filament-resource cria as páginas de um resource: List, Create e Edit. Cada uma estende uma classe do framework (ListRecords, CreateRecord, EditRecord) que traz a tabela ou o formulário, o carregamento e o salvamento.',
        'O projeto ajusta essas páginas por métodos e por hooks de ciclo de vida, como beforeFill() e afterSave().',
      ],
      trama: [
        'Não existem páginas prontas de listagem ou de edição. Toda tela é uma classe do projeto que estende Page e devolve os seus blocos.',
        'Uma página de listagem é uma página com um bloco de tabela. Os mesmos blocos montam uma página de detalhe, um formulário ou uma tela que não é nenhuma dessas.',
      ],
      otherWay:
        'O Filament tem páginas customizadas de resource: make:filament-page com --type=custom cria uma classe de página e uma view Blade, registradas em getPages(). A partir daí a tela é escrita como um componente Livewire.',
      cost: 'Um CRUD simples exige quatro classes de página escritas à mão, e não há gerador no design.',
    },
    'next-step': {
      subject: 'Depois de uma ação',
      inFilament: 'Convenções de redirecionamento',
      inTrama: 'Um retorno tipado que diz o próximo passo',
      matters: 'O que acontece está escrito, não presumido.',
      filament: [
        'Depois que um registro é criado, diz a documentação, o usuário é redirecionado para a página de edição do resource, ou para a de visualização, se ela existir.',
        'O destino é alterado sobrescrevendo getRedirectUrl() na página, ou para todos os resources de uma vez na configuração do painel.',
      ],
      trama: [
        'Um método de submit devolve o próximo passo, e o tipo de retorno diz qual é: este aqui abre uma página. Um clique na linha declara a lista de passos que pode devolver.',
        'Devolver é sempre obrigatório. Não existe void nem um destino que vale quando nada é dito.',
      ],
      otherWay:
        'Uma CreateAction recebe o próprio destino com successRedirectUrl(), no lugar onde é declarada.',
      cost: 'Um método devolve um passo até para ficar onde está. E quando um passo abre a página de um registro, o registro é passado à mão: o framework nunca pega do contexto por conta própria.',
    },
    views: {
      subject: 'Views',
      inFilament: 'Variáveis e funções ao alcance da view',
      inTrama: 'Um objeto de dados tipado por view',
      matters: 'Trocar uma view não exige ler o framework.',
      filament: [
        'A view Blade de um campo customizado chega aos dados pelo que o framework coloca no escopo: funções como $getStatePath() e $get(), as variáveis $record, $operation e $field, e $this para o componente Livewire.',
        'Para as views dos próprios componentes, a documentação desaconselha publicá-las e indica as classes de hook de CSS no lugar.',
      ],
      trama: [
        'Uma view recebe exatamente uma variável, $data: um objeto somente leitura com propriedades públicas. Abrir a classe mostra tudo o que a view pode usar.',
        'Uma view é trocada no lugar de uso ou em uma classe do projeto, e a substituta recebe o mesmo objeto.',
      ],
      otherWay:
        '$field entrega o componente inteiro para a view customizada, então dá para chamar tudo o que é público nele. Um campo também pode ser renderizado com React, Vue, Svelte ou JavaScript puro, em vez de Blade.',
      cost: 'Uma classe de dados para cada view. E não existe como trocar uma view para o painel inteiro em uma linha: um projeto pronto que troca um componente usa buscar e substituir.',
    },
    look: {
      subject: 'Aparência',
      inFilament: 'A configuração do painel e uma folha de estilo de tema',
      inTrama: 'Uma classe de tema por painel',
      matters: 'Um lugar só para aprender.',
      filament: [
        'Cores, fonte e modo escuro são métodos da configuração do painel. As cores também podem ser registradas em um service provider, com FilamentColor::register().',
        'Para mudar qualquer outra coisa no desenho da interface, o projeto compila a própria folha de estilo, chamada de tema, criada com make:filament-theme.',
      ],
      trama: [
        'Um painel indica uma classe de tema. Cores, fontes, arquivos de fonte, raio dos cantos, sombras e modo escuro são métodos dessa classe.',
        'Não existe outro lugar para definir a aparência: nem arquivo de configuração, nem cores registradas em um service provider, nem uma segunda folha de estilo.',
      ],
      otherWay:
        'Só para cores, fonte e modo escuro, a configuração do painel do Filament já é um lugar só. O Filament também gera uma paleta inteira a partir de uma cor.',
      cost: 'Uma escala de cor é escrita inteira, onze tons, porque o framework não gera esses tons. E as cores de estado (danger, warning, success, info) ainda não estão no design.',
    },
    contract: {
      subject: 'APIs que não são suas',
      inFilament: 'Escrito em cada tabela que precisa',
      inTrama: 'Um contrato de API substituível',
      matters: 'Um sistema legado se encaixa sem entortar o framework.',
      filament: [
        'Uma tabela do Filament consegue mostrar dados de uma API externa: a função passada para records() faz a requisição e devolve um array.',
        'A documentação mostra o mesmo caminho para ordenação, busca, filtros, paginação e cada escrita: tudo escrito na tabela que precisa.',
      ],
      trama: [
        'O formato de uma API é uma classe, o contrato de API: onde a API está, os headers, como uma lista é pedida, como um registro e um erro são lidos. Um source indica o contrato que a API dele segue.',
        'Uma API que segue o protocolo padrão não precisa de classe de contrato.',
      ],
      otherWay:
        'Nada impede um projeto Filament de escrever uma classe assim e chamá-la em cada records(). Aí ela é uma estrutura do projeto, não uma que o framework conhece.',
      cost: 'Um contrato adapta formato, não comportamento. Se a API não pagina, ou não diz o que a pessoa pode fazer, as telas não têm esse dado.',
    },
    operation: {
      subject: 'Operação',
      inFilament: 'Fica por conta do projeto',
      inTrama: 'Logs estruturados e um código de rastreio já embutidos',
      matters: 'O suporte encontra o erro pelo código que a pessoa viu.',
      filament: [
        'O Filament não escreve linhas de log por conta própria. O código-fonte da v5.12.0 não tem nenhuma chamada a um logger.',
        'O que é logado, e em que formato, é decidido pela aplicação, com as ferramentas do Laravel. Não há código do Filament para mostrar neste ponto.',
      ],
      trama: [
        'O Trama escreve uma linha JSON para cada chamada a uma API, cada ação que roda e cada erro, todas com o mesmo trace id.',
        'Quando algo inesperado falha, a pessoa vê uma mensagem genérica com esse id, como um código para informar ao suporte.',
      ],
      otherWay: 'O log e o tratamento de exceções do Laravel estão disponíveis para qualquer aplicação Filament.',
      cost: 'O formato é fixo: linhas JSON na saída padrão, em quatro níveis. O framework não tem cliente para um agregador de logs.',
    },
  },
  closing: {
    title: 'Quando o Filament é a melhor escolha',
    text: [
      'Se você tem um banco de dados e quer um CRUD para amanhã, o Filament é a melhor escolha.',
      'O Trama pede uma API, começa com menos componentes e deixa a prototipação mais lenta. O que ele devolve está nesta página.',
    ],
    link: 'O que custa, na página inicial',
  },
};
