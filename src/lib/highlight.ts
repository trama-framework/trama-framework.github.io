import { codeToHtml } from 'shiki';

// Syntax colours limited to the brand: bone, grey and the one accent.
const theme = {
  name: 'trama',
  type: 'dark' as const,
  colors: {
    'editor.background': '#171717',
    'editor.foreground': '#F2F2F0',
  },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#A3A3A3' } },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.other'],
      settings: { foreground: '#C8F03C' },
    },
    {
      scope: ['variable', 'variable.other', 'punctuation.definition.variable', 'keyword.operator'],
      settings: { foreground: '#A3A3A3' },
    },
  ],
};

/**
 * PHP to HTML, one element per line. `partOf` names the part of the screen a line builds,
 * so the page can point from a block to its code.
 */
export async function php(code: string, partOf: (line: string) => string | null = () => null): Promise<string> {
  const lines = code.split('\n');
  return codeToHtml(`<?php\n${code}`, {
    lang: 'php',
    theme,
    transformers: [
      {
        // The opening tag is only there for the grammar. It is not part of the example.
        code(node) {
          node.children.splice(0, 2);
        },
        line(node, number) {
          const part = partOf(lines[number - 2] ?? '');
          if (part) {
            node.properties['data-part'] = part;
          }
        },
      },
    ],
  });
}

/** Any example of the site to HTML. PHP goes through `php()`. Plain text is only escaped. */
export async function highlight(code: string, lang: 'php' | 'blade' | 'json' | 'text'): Promise<string> {
  if (lang === 'php') return php(code);
  return codeToHtml(code, { lang, theme });
}
