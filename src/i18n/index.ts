import { en } from './en';
import { ptBR } from './pt-br';
import type { Lang, Messages } from './types';
import { whyEn } from './why.en';
import { whyPtBR } from './why.pt-br';
import type { WhyMessages } from './why.types';

export type { Lang, Messages };

export const messages: Record<Lang, Messages> = { en, 'pt-br': ptBR };
export const whyMessages: Record<Lang, WhyMessages> = { en: whyEn, 'pt-br': whyPtBR };

/** Where the home page of each language lives. English is the default, at the root. */
export const homePath: Record<Lang, string> = { en: '/', 'pt-br': '/pt-br/' };

/** The pages of the site, and the address of each one in each language. */
export type PageId = 'home' | 'why';

export const paths: Record<PageId, Record<Lang, string>> = {
  home: homePath,
  why: { en: '/why-trama/', 'pt-br': '/pt-br/por-que-o-trama/' },
};

/** The languages as the header lists them. */
export const languages: { lang: Lang; short: string; name: string; htmlLang: string }[] = [
  { lang: 'en', short: 'EN', name: 'English', htmlLang: 'en' },
  { lang: 'pt-br', short: 'PT', name: 'Português (Brasil)', htmlLang: 'pt-BR' },
];
