import type { WhyMessages } from './why.types';

// The English of the "Why Trama" page.
//
// Every statement about Filament was checked against Filament v5.12.0. The file each one rests
// on is listed, with the code, in src/data/comparison.ts, and the page links to it. Sentences between quotation marks are
// quoted word for word from the Filament documentation.
export const whyEn: WhyMessages = {
  meta: {
    title: 'Why Trama',
    description:
      'What Filament offers, what Trama changes, and the reason, point by point, with code from both sides.',
  },
  title: 'Why Trama',
  lead: 'Trama starts from Filament and keeps its components. It changes the layer a project writes against, for one kind of project: corporate, long-lived, worked on by several teams.',
  second:
    'The change comes down to one thing. A Trama panel has no way to the data except the API, so the business rules cannot be passed by. The other points follow from the same care: what a screen does is written where it can be read.',
  honest: {
    title: 'A design compared with a product',
    text: [
      'Filament 5 exists and runs. Trama is designed, and its first pieces are being built.',
      'Every Trama example on this page comes from its design, and most of it does not run yet. Every Filament example is copied from Filament v5.12.0 and links to the file it came from.',
    ],
  },
  reading: {
    title: 'How to read it',
    text: [
      'Each point shows what Filament does, what Trama changes, and why that matters on a long project. Where Filament offers another way, it is said. Where the Trama way costs something, it is said too.',
      'The comparison is about the path each framework starts a project on, not about what a careful team can do with either.',
    ],
  },
  index: { title: 'The nine points', subject: 'Subject', filament: 'In Filament', trama: 'In Trama' },
  labels: {
    filament: 'Filament 5',
    trama: 'Trama, by design',
    matters: 'Why it matters on a long project',
    otherWay: 'Another way in Filament',
    cost: 'What the Trama way costs',
    copiedFrom: 'Copied from',
    excerpt: 'excerpt',
    noCode: 'No code to show',
    scroll: 'Scroll sideways',
  },
  rows: {
    // Filament: EditRecord.php line 294; resources overview, "Introduction";
    // editing records, "Customizing the saving process"; tables custom data, "Introduction".
    data: {
      subject: 'Data',
      inFilament: 'Eloquent, straight to the database',
      inTrama: 'Only through an API',
      matters: 'The rules stay in one place and nobody goes around them.',
      filament: [
        'A Filament resource is built for an Eloquent model. The documentation opens with it: "Resources are static classes that are used to build CRUD interfaces for your Eloquent models."',
        'When the Edit page is saved, the form values go to the model, and the model writes to the database.',
      ],
      trama: [
        'A source is the only place that talks to an API, and a page saves by calling it. The default update() sends PUT /customers/15 with the form values.',
        'Trama has no connection to a database, so there is nothing else to call.',
      ],
      otherWay:
        'handleRecordUpdate() can be overridden to save somewhere else, and since Filament 4 a table can take its rows from any array with records() instead of a query. Both are chosen screen by screen. The path a new resource starts on is the model.',
      cost: 'Every screen needs an API behind it, including the ones for which a model and a migration would have been enough.',
    },
    // Filament: resources overview, "Security, Authorization" and "Skipping authorization";
    // actions overview, "Authorization".
    permissions: {
      subject: 'Permissions',
      inFilament: 'Policies checked inside the panel',
      inTrama: 'The API denies, the panel only shows',
      matters: 'One access rule, not two that drift apart.',
      filament: [
        'Filament observes the model policies registered in the application: viewAny(), create(), update(), view(), delete() and the others decide what the panel lets a person open and do. An action of the project is authorised with authorize(), or shown and hidden with visible().',
        'The rule runs inside the panel. When the same data is also reached through an API, the rule has to exist there as well.',
      ],
      trama: [
        'The API denies. A screen may read what the API said about the person (the scopes of the session, or the "can" of a record) to decide whether a button is drawn, and that is all it does: hasScope() hides and blocks nothing by itself.',
        'When the API answers 403, the panel shows the message the API wrote.',
      ],
      otherWay:
        'A resource can skip its policy checks with $shouldSkipAuthorization, for a project that enforces access somewhere else.',
      cost: 'If visible() is not written, the button is drawn and the refusal comes only after the click. And the panel cannot make up for an API that does not check.',
    },
    // Filament: forms overview, "Field utility injection"; Component.php line 110;
    // EvaluatesClosures.php line 43.
    parameters: {
      subject: 'Parameters',
      inFilament: 'Injected by the name of the variable',
      inTrama: 'An explicit signature and one typed context',
      matters: 'A newcomer reads the method and understands it.',
      filament: [
        'Most methods that configure a component accept a function, and Filament fills the parameters of that function by reflection. The documentation says: "These injected utilities require specific parameter names to be used. Otherwise, Filament doesn\'t know what to inject."',
        'The names are matched in the source: $state, $record, $get, $set, $operation and the rest.',
      ],
      trama: [
        'A method declares what it receives. The situation (record, parent, session, form values) always arrives as one DataContext. Something to build arrives as a factory. A service arrives through the constructor.',
        'Nothing is resolved by the name of a variable.',
      ],
      otherWay:
        'Not every utility depends on its name. Get and Set are also resolved by their type, and so is the record when the parameter is typed as its model class. $state, $rawState and $operation are resolved by name only.',
      cost: 'More is written. The context appears in every signature, and a value is reached through it, as in $context->model->blocked.',
    },
    // Filament: resources overview, "Creating a resource"; editing records, "Lifecycle hooks";
    // custom resource pages, "Introduction".
    pages: {
      subject: 'Pages',
      inFilament: 'Generated from a resource',
      inTrama: 'Every screen is a class made of blocks',
      matters: 'An unusual screen is not a workaround.',
      filament: [
        'make:filament-resource creates the pages of a resource: List, Create and Edit. Each one extends a class of the framework (ListRecords, CreateRecord, EditRecord) that brings the table or the form, the loading and the saving.',
        'A project adjusts them through methods and lifecycle hooks, such as beforeFill() and afterSave().',
      ],
      trama: [
        'There are no ready-made list or edit pages. Every screen is a class of the project that extends Page and returns its blocks.',
        'A list page is a page with a table block. The same blocks build a detail page, a form, or a screen that is none of these.',
      ],
      otherWay:
        'Filament has custom resource pages: make:filament-page with --type=custom creates a page class and a Blade view, registered in getPages(). From there the screen is written as a Livewire component.',
      cost: 'A plain CRUD takes four page classes written by hand, and no generator is designed.',
    },
    // Filament: creating records, "Customizing redirects"; CreateRecord.php line 344;
    // actions, create (successRedirectUrl).
    'next-step': {
      subject: 'After an action',
      inFilament: 'Redirect conventions',
      inTrama: 'A typed return that says the next step',
      matters: 'What happens is written, not assumed.',
      filament: [
        'After a record is created, the documentation says, "the user will be redirected to the Edit page of the resource, or the View page if it is present."',
        'The destination is changed by overriding getRedirectUrl() on the page, or for every resource at once in the panel configuration.',
      ],
      trama: [
        'A submit method returns the next step, and its return type names it: this one opens a page. A row click declares the list of steps it may return.',
        'Returning is always required. There is no void and no destination that applies when nothing is said.',
      ],
      otherWay:
        'A CreateAction takes its own destination with successRedirectUrl(), at the place where it is declared.',
      cost: 'A method returns a step even to stay where it is. And when a step opens the page of a record, the record is passed by hand: the framework never takes it from the context.',
    },
    // Filament: forms custom fields, "Custom field classes" and its subsections;
    // styling, CSS hooks, "Publishing Blade views".
    views: {
      subject: 'Views',
      inFilament: 'Variables and functions in reach of the view',
      inTrama: 'One typed data object per view',
      matters: 'Replacing a view does not require reading the framework.',
      filament: [
        'The Blade view of a custom field reaches its data through what the framework puts in scope: functions such as $getStatePath() and $get(), the variables $record, $operation and $field, and $this for the Livewire component.',
        'For the views of its own components, the documentation advises against publishing them and points to CSS hook classes instead.',
      ],
      trama: [
        'A view receives exactly one variable, $data: a read-only object with public properties. Opening its class shows everything the view may use.',
        'A view is replaced at the place of use or in a class of the project, and the replacement receives the same object.',
      ],
      otherWay:
        '$field hands a custom view the whole component, so anything public on it can be called. A field can also be rendered with React, Vue, Svelte or plain JavaScript instead of Blade.',
      cost: 'One data class for each view. And there is no way to replace a view for the whole panel in one line: a finished project that swaps a component uses find and replace.',
    },
    // Filament: styling overview, "Changing the colors", "Generating a color palette",
    // "Changing the font", "Creating a custom theme", "Dark mode"; colors,
    // "Customizing the default colors".
    look: {
      subject: 'Look',
      inFilament: 'The panel configuration and a theme stylesheet',
      inTrama: 'One theme class per panel',
      matters: 'One place to learn.',
      filament: [
        'Colours, the font and dark mode are methods of the panel configuration. Colours can also be registered from a service provider, with FilamentColor::register().',
        'To change anything else in how the interface is drawn, a project compiles its own stylesheet, called a theme, created with make:filament-theme.',
      ],
      trama: [
        'A panel names one theme class. Colours, typefaces, font files, corner radius, shadows and dark mode are methods of that class.',
        'There is no other place to set the look: no configuration file, no colours registered in a service provider, no second stylesheet.',
      ],
      otherWay:
        'For colours, the font and dark mode alone, the panel configuration of Filament is already a single place. Filament also generates a whole palette from one colour.',
      cost: 'A colour scale is written whole, eleven shades, because the framework does not generate them. And the colours of states (danger, warning, success, info) are not designed yet.',
    },
    // Filament: tables custom data, "Using an external API as a table data source".
    contract: {
      subject: 'APIs you do not own',
      inFilament: 'Written in each table that needs it',
      inTrama: 'A replaceable API contract',
      matters: 'A legacy system fits without bending the framework.',
      filament: [
        'A Filament table can show data from an external API: the function given to records() makes the request and returns an array.',
        'The documentation shows the same approach for sorting, searching, filtering, pagination and each write: written in the table that needs them.',
      ],
      trama: [
        'The format of an API is one class, the API contract: where the API is, its headers, how a list is asked for, how a record and an error are read. A source names the contract its API follows.',
        'An API that follows the default protocol needs no contract class.',
      ],
      otherWay:
        'Nothing stops a Filament project from writing such a class itself and calling it from every records(). It is then a structure of the project, not one the framework knows.',
      cost: 'A contract adapts format, not behaviour. If the API does not paginate, or does not say what a person may do, the screens do not have that data.',
    },
    // Filament: no file to cite. The source of v5.12.0 (packages/*/src) has no reference to
    // the Log facade, to a PSR logger or to the logger() helper.
    operation: {
      subject: 'Operation',
      inFilament: 'Left to the project',
      inTrama: 'Structured logs and a trace code built in',
      matters: 'Support finds the error from the code the person saw.',
      filament: [
        'Filament does not write log lines of its own. Its source at v5.12.0 has no call to a logger.',
        'What is logged, and in which format, is decided by the application, with the tools of Laravel. There is no Filament code to show for this point.',
      ],
      trama: [
        'Trama writes one JSON line for each call to an API, each action that runs and each error, all carrying the same trace id.',
        'When something unexpected fails, the person sees a generic message with that id, as a code to quote to support.',
      ],
      otherWay: 'The logging and the exception reporting of Laravel are there for any Filament application to use.',
      cost: 'The format is fixed: JSON lines on the standard output, in four levels. The framework has no client for a log aggregator.',
    },
  },
  closing: {
    title: 'When Filament is the better choice',
    text: [
      'If you have a database and want a CRUD tomorrow, Filament is the better choice.',
      'Trama asks for an API, starts with fewer components and makes prototyping slower. What it gives back is on this page.',
    ],
    link: 'What it costs, on the home page',
  },
};
