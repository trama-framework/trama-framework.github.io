export type Lang = 'en' | 'pt-br';

/** A sentence with one link inside it. */
export interface Linked {
  before: string;
  link: string;
  after: string;
}

export interface Messages {
  /** The value of the lang attribute of the page. */
  htmlLang: string;
  meta: { title: string; description: string };
  header: {
    homeLabel: string;
    navLabel: string;
    /** The page that exists besides the home page, and the ones planned and not written yet. */
    why: string;
    /** The link to the documentation, which is a site of its own. */
    docs: string;
    planned: string[];
    menu: string;
    soon: string;
    languageLabel: string;
    light: string;
    dark: string;
    switchToLight: string;
    switchToDark: string;
    skip: string;
  };
  hero: {
    lead: string;
    what: string;
    seeCode: string;
    costs: string;
    status: string;
    statusLink: string;
    saveTitle: string;
    panel: string;
    api: string;
    sends: string;
    answers: string;
    shows: string;
  };
  why: {
    title: string;
    lead: string;
    reasons: { title: string; text: string }[];
    direct: { title: string; text: string; alt: string };
    trama: { title: string; text: string; alt: string };
    labels: {
      application: string;
      rules: string;
      data: string;
      adminPanel: string;
      skips: string;
      yourApi: string;
      theRules: string;
      tramaPanel: string;
    };
    conclusion: string;
  };
  page: {
    title: string;
    lead: string;
    callsLabel: string;
    calls: Record<string, string>;
    mockAlt: string;
    hint: string;
    codeLabel: string;
    scrollHint: string;
    after: string;
  };
  design: { title: string; lead: string; principles: { name: string; text: string }[] };
  who: { title: string; lead: string; kinds: string[]; builtTitle: string; built: Linked; underneath: string; compare: string };
  costs: { title: string; items: { cost: string; said: string }[] };
  state: {
    title: string;
    lead: string;
    notBuilt: string;
    decisions: string;
    designs: string;
    counted: string;
    noComponent: string;
    orderTitle: string;
    orderText: string;
    /**
     * Translations of the steps of src/data/state.ts, by number. `source` is the English
     * name the translation mirrors: the build fails when it no longer matches the data.
     * Null means the page shows the data as it is.
     */
    steps: Record<string, { source: string; name: string; endsWith: string }> | null;
  };
  footer: {
    name: string;
    pages: string;
    home: string;
    builtBy: string;
    builtOn: string;
    startsFrom: Linked;
  };
}
