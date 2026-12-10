import { en } from './en';
import type { Messages } from './types';
import { whyEn } from './why.en';
import type { WhyMessages } from './why.types';

export type { Messages };

// The site is in English only. Its words are kept apart from the markup, in these files.
export const messages: Messages = en;
export const whyMessages: WhyMessages = whyEn;

// Every address starts with the base of the site, which is "/" unless the
// site is published under a folder (the `base` option of astro.config.mjs).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** The pages of the site, and the address of each one. */
export type PageId = 'home' | 'why';

export const paths: Record<PageId, string> = {
  home: `${base}/`,
  why: `${base}/why-trama/`,
};
