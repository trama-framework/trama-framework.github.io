# Trama website

The website of Trama. A static site built with Astro, with Starlight registered as the home of the guide.

## Run it

From this folder, with Node 22.23 or later:

```
npm install
npm run dev
```

Then open http://127.0.0.1:4321 (the port is fixed, and the server fails if it is taken). Add `?theme=light` to the address to open the light theme directly.

When it is not started from a terminal, `npm run dev` leaves the server running in the background:
`npx astro dev stop` stops it, and `npx astro dev --force` replaces it.

`npm run build` writes the static site to `dist/`, and `npm run preview` serves that build.

## What is copied from the framework repository

The site is self-contained: it reads nothing outside this repository. These files are copies of
files of the framework repository, https://github.com/trama-framework/framework, and are copied again
by hand when they change there:

| Here | Copied from |
|---|---|
| `brand/tokens.css` | `brand/tokens.css` |
| `brand/logo/lockup.svg`, `brand/logo/lockup-on-light.svg`, `brand/logo/favicon.svg` | `brand/logo/` |
| `src/data/page-example.php` | The first PHP block of the main `README.md` |

The rules of the brand are in `brand/README.md` of the framework repository.

## What the site says about the state of Trama

`src/data/state.ts` holds it: the code example of the home page, the order of the work and the counts
shown under "Where things stand". The pages show those values as they are, so the file is revised by
hand when the state changes.

## Languages

English is the default, at `/`. Brazilian Portuguese is at `/pt-br/`. "Why Trama" is at `/why-trama/` and `/pt-br/por-que-o-trama/`.

| File | Holds |
|---|---|
| `src/i18n/en.ts` | The English of the site |
| `src/i18n/pt-br.ts` | The Brazilian Portuguese. It mirrors the English, and is revised by hand when the English changes |
| `src/components/Home.astro` | The home page, the same for both languages |
| `src/i18n/why.en.ts`, `src/i18n/why.pt-br.ts` | The words of the "Why Trama" page |
| `src/components/Why.astro` | The "Why Trama" page, the same for both languages |
| `src/data/comparison.ts` | The code of both sides of the comparison, with the file each Filament example was copied from |

The opening line, "Business logic first framework.", stays in English in both. Code is never translated.
The order of the work shown in Portuguese is checked against `src/data/state.ts` at build time: when a step
is added, renamed or removed there, the build stops until the translation is revised.

## Motion

Three animations, all in CSS and SVG:
the tiles of the symbol behind the opening (`src/components/SymbolStage.astro`), and the two flows in the
diagrams of the home page. Each one runs only while it is on screen. With reduced motion requested, or
without JavaScript, each one shows its still state.

## Fonts

JetBrains Mono and Inter are served by the site itself, from the `@fontsource-variable` packages.
No font, script or tracker is loaded from another server.

## Licence

The website is under the [MIT licence](LICENSE.md).
