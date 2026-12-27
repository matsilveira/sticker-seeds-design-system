// Builds CSS and JS from the DTCG tokens in /tokens.
//
// Outputs (in /build):
//   tokens.css  -> CSS custom properties on :root (light, desktop), the dark theme on
//                  [data-theme='dark'], and mobile overrides in @media
//   tokens.js   -> the :root values as JS constants (for React/TS)
//
// Usage: npm run tokens

import StyleDictionary from 'style-dictionary';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';

const MOBILE_BREAKPOINT = '767px';
const PRIMITIVES = ['tokens/brand.tokens.json', 'tokens/alias.tokens.json'];
const BASE = [...PRIMITIVES, 'tokens/semantic.light.tokens.json'];
const TMP = 'build/.tmp/';

const cssFile = (destination, filter, selector = ':root') => ({
  destination,
  format: 'css/variables',
  filter,
  options: { outputReferences: true, showFileHeader: false, selector },
});

// 1. Desktop: every token, with the light theme.
const desktop = new StyleDictionary({
  source: [...BASE, 'tokens/responsive.desktop.tokens.json'],
  log: { verbosity: 'silent' },
  platforms: {
    css: { transformGroup: 'css', buildPath: TMP, files: [cssFile('desktop.css')] },
    js: {
      transformGroup: 'js',
      buildPath: 'build/',
      files: [{ destination: 'tokens.js', format: 'javascript/es6' }],
    },
  },
});

// 2. Mobile: only the tokens that change between modes (responsive collection).
const mobile = new StyleDictionary({
  source: [...BASE, 'tokens/responsive.mobile.tokens.json'],
  log: { verbosity: 'silent' },
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: TMP,
      files: [cssFile('mobile.css', (token) => token.filePath.includes('responsive.mobile'))],
    },
  },
});

// 3. Dark theme: only the semantic tokens.
const dark = new StyleDictionary({
  source: [...PRIMITIVES, 'tokens/semantic.dark.tokens.json'],
  log: { verbosity: 'silent' },
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: TMP,
      files: [
        cssFile('dark.css', (token) => token.filePath.includes('semantic.dark'), "[data-theme='dark']"),
      ],
    },
  },
});

await rm('build', { recursive: true, force: true });
await mkdir(TMP, { recursive: true });
await desktop.buildAllPlatforms();
await mobile.buildAllPlatforms();
await dark.buildAllPlatforms();

// 4. Merge into a single tokens.css.
const desktopCss = await readFile(TMP + 'desktop.css', 'utf8');
const darkCss = await readFile(TMP + 'dark.css', 'utf8');
const mobileCss = await readFile(TMP + 'mobile.css', 'utf8');
const indent = (s) => s.trim().split('\n').map((l) => '  ' + l).join('\n');

const header = `/**
 * Sticker Seeds design tokens
 * Generated from /tokens. Do not edit by hand: run \`npm run tokens\`.
 */

`;
await writeFile(
  'build/tokens.css',
  header + desktopCss.trim() + `\n\n${darkCss.trim()}\n\n@media (max-width: ${MOBILE_BREAKPOINT}) {\n${indent(mobileCss)}\n}\n`,
);
await rm(TMP, { recursive: true, force: true });

console.log('✔ build/tokens.css and build/tokens.js generated');
