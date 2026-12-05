import type { Messages } from './types';

// The English of the site.
export const en: Messages = {
  htmlLang: 'en',
  meta: {
    title: 'Trama: business logic first framework',
    description:
      'Trama is a business logic first framework for building admin panels in PHP. Your rules live in your API, and Trama builds the panel on top of them, never around them.',
  },
  header: {
    homeLabel: 'Trama, home',
    navLabel: 'Main',
    why: 'Why Trama',
    docs: 'Docs',
    menu: 'Menu',
    languageLabel: 'Language',
    skip: 'Skip to the content',
  },
  hero: {
    lead: 'Your rules live in your API. Trama builds the admin panel on top of them, never around them.',
    what: 'A PHP framework for admin panels. It starts from Filament, for projects that are corporate, long-lived and worked on by several teams.',
    seeCode: 'See a page in code',
    costs: 'What it costs',
    saveTitle: 'One save, start to finish',
    panel: 'Panel',
    api: 'API',
    sends: 'A person presses Save on a customer. The panel sends the form, and decides nothing.',
    answers: 'The rule is here, so the answer comes from here.',
    shows:
      'Stays on the page, keeps what was typed, and marks the field with the message the API wrote. It repeats none of the validation.',
  },
  why: {
    title: 'Why the rules stay behind the API',
    lead: 'The reason is what happens to a system when its admin panel can reach the data on its own.',
    reasons: [
      {
        title: 'A second door',
        text: 'An admin panel with direct access to the data is a second door into the system.',
      },
      {
        title: 'Rules that can be skipped',
        text: 'Whatever the application enforces (validation, permissions, side effects, audit) the panel can skip, by saving a record.',
      },
      {
        title: 'Erosion, over years',
        text: 'On a project that lives for years and passes through several teams, that door is where the business rules erode.',
      },
    ],
    direct: {
      title: 'A panel with direct access',
      text: 'Two ways in. Only one of them passes through the rules.',
      alt: 'The application reaches the data through the rules. The admin panel reaches the data directly and skips the rules.',
    },
    trama: {
      title: 'A Trama panel',
      text: 'One way in. The panel is a client of the API like any other.',
      alt: 'The application and the Trama panel both reach the data through the API, where the rules are.',
    },
    labels: {
      application: 'Application',
      rules: 'Rules',
      data: 'Data',
      adminPanel: 'Admin panel',
      skips: 'skips the rules',
      yourApi: 'Your API',
      theRules: 'the rules',
      tramaPanel: 'Trama panel',
    },
    conclusion: 'Trama removes the door. The rules stay in one place, and the API is the one that says no.',
  },
  page: {
    title: 'A screen is a class. A page is a list of blocks.',
    lead: 'Any block fits in any page, in any order: a display, a form, a table, tabs, columns, an action. Below, a detail page and the call that builds each piece of it.',
    callsLabel: 'The calls that build this page',
    calls: {
      title: 'The page title.',
      actions: 'Buttons beside the title.',
      columns: 'Places blocks side by side. Here the first is twice as wide as the second.',
      section: 'Groups blocks in a titled box.',
      display: 'Read-only presentation of data.',
      tabs: 'Shows one group of blocks at a time.',
      tab: 'One group. A lazy tab loads its content when it is opened.',
      table: 'A table. Its rows come from a source that talks to the API.',
    },
    mockAlt: 'A detail page: a title, two header buttons, two sections side by side, and tabs with a table',
    hint: 'Choose a call, or point at a block, to find the lines that build it.',
    codeLabel: 'The code of the detail page',
    scrollHint: 'Scroll sideways',
    after: 'The data comes from a source that talks to the API. The page never asks a database for anything.',
  },
  design: {
    title: 'What guides the design',
    lead: 'The criteria an API has to meet before it becomes part of Trama.',
    principles: [
      {
        name: 'Nothing hidden',
        text: 'No magic properties, no behaviour that depends on the name of a variable, no internal registration. What a method receives is in its signature.',
      },
      { name: 'One way to do each thing', text: 'When there are two ways, one of them is removed.' },
      {
        name: 'Decisions are local',
        text: 'A screen says what it uses, where it uses it. There is no central registry to learn.',
      },
      { name: 'The API owns the rules', text: 'The panel shows and asks. It does not decide who may do what.' },
      { name: 'Names say what the thing is', text: 'In its context, even when that makes them longer.' },
    ],
  },
  who: {
    title: 'For a specific kind of project',
    lead: 'Trama is an improvement on Filament for one kind of project, not for every project.',
    kinds: ['Corporate', 'Long-lived', 'Worked on by several teams'],
    builtTitle: 'It starts from Filament, with gratitude',
    built: {
      before: '',
      link: 'Filament',
      after:
        ' gave Trama its components and its front-end code. Trama keeps those and replaces the layer that a project writes against.',
    },
    underneath: "Underneath run Livewire, Alpine and Laravel, out of sight of the project's code.",
    compare: 'The comparison with Filament, point by point',
  },
  costs: {
    title: 'What it costs',
    items: [
      {
        cost: 'It needs an API.',
        said: 'If you have a database and want a CRUD tomorrow, Filament is the better choice.',
      },
      {
        cost: 'Fewer components than Filament.',
        said: 'Each one is written again for Trama, with its own view and its own data. A control Trama does not have is written by the project, as a field or a block of its own.',
      },
      { cost: 'Prototyping is slower.', said: 'There is no shortcut from a model to a screen.' },
    ],
  },
  components: {
    title: 'Components, written for Trama',
    lead: 'A field, a column, a block or an action looks and behaves in the browser as it does in Filament. What a project writes against is new.',
    points: [
      {
        name: 'The look and the scripts of Filament',
        text: "Trama keeps the styles and the browser scripts of Filament's components. A panel looks like a Filament panel, and each control responds as its Filament counterpart does.",
      },
      {
        name: 'A class and a view of its own',
        text: 'Each component is a class of Trama with its own Blade view. It is written again, not wrapped, so no Eloquent and no closure resolved by the name of a variable is left underneath it.',
      },
      {
        name: 'One typed object per view',
        text: 'A view receives one read-only object and nothing else. Opening its class shows everything the view may use, and static analysis points to a view that uses something no longer there.',
      },
      {
        name: 'Replaceable, and open to the project',
        text: 'Any view can be replaced, where it is used or in a class of the project. A project writes its own fields and blocks the same way Trama writes its own.',
      },
    ],
  },
  footer: {
    name: 'is Portuguese for the weft: the thread that crosses the loom, over and under the fixed threads, and turns them into fabric. The framework is that thread between a panel and the APIs behind it.',
    pages: 'Pages',
    home: 'Home',
    builtBy: 'Built by',
    builtOn: 'Built on',
    startsFrom: { before: 'Trama starts from ', link: 'Filament', after: ', which is under the MIT licence.' },
  },
};
