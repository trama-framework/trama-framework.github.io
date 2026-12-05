import example from './page-example.php?raw';

// What the site says about the state of Trama. The pages show these values as they are,
// so this file is revised by hand when the state changes.

/** The code example of the home page: the detail page. */
export const pageExample: string = example.trimEnd();

export interface Step {
  number: string;
  name: string;
  endsWith: string;
}

/** The order of the work. The translations in src/i18n/ are checked against this list. */
export const steps: Step[] = [
  {
    number: '0',
    name: 'Foundation',
    endsWith:
      'The fork in the repository, building, with CI. The demo application running. The proof: a text field, a select and a table',
  },
  {
    number: '1',
    name: 'List',
    endsWith:
      'Login against the demo API and a list page: `Source`, `ApiContract`, `Table`, pagination, filters, empty state. Then the same over two public APIs',
  },
  {
    number: '2',
    name: 'Record',
    endsWith: 'A detail page and an edit page: display, form, submit, validation errors, `NextStep`',
  },
  { number: '3', name: 'Actions', endsWith: 'Row, header and bulk actions, modal, confirmation' },
  { number: '4', name: 'Reactivity', endsWith: 'Visibility, live fields, `onChange`' },
  { number: '5', name: 'Custom views', endsWith: 'Custom field, custom block, `ViewAction`' },
];

export const decisionCount = 80;
export const designCount = 15;

/** False while the home page says that the framework is not built yet. */
export const frameworkExists = false;
