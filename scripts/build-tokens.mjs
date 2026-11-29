// Builds CSS and JS from the DTCG tokens in /tokens.
//
// Outputs (in /build):
//   tokens.css  -> CSS custom properties on :root (desktop) + mobile overrides in @media
//   tokens.js   -> the same values as JS constants (for React/TS)
//
// Usage: npm run tokens

import StyleDictionary from 'style-dictionary';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';

const MOBILE_BREAKPOINT = '767px';
const BASE = ['tokens/brand.tokens.json', 'tokens/alias.tokens.json', 'tokens/semantic.tokens.json'];
const TMP = 'build/.tmp/';

const cssFile = (destination, filter) => ({
  destination,
  format: 'css/variables',
  filter,
  options: { outputReferences: true, showFileHeader: false },
});

// 1. Desktop: every token.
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

await rm('build', { recursive: true, force: true });
await mkdir(TMP, { recursive: true });
await desktop.buildAllPlatforms();
await mobile.buildAllPlatforms();

// 3. Merge into a single tokens.css.
const desktopCss = await readFile(TMP + 'desktop.css', 'utf8');
const mobileCss = await readFile(TMP + 'mobile.css', 'utf8');
const indent = (s) => s.trim().split('\n').map((l) => '  ' + l).join('\n');

const header = `/**
 * Sticker Seeds design tokens
 * Generated from /tokens. Do not edit by hand: run \`npm run tokens\`.
 */

`;
await writeFile(
  'build/tokens.css',
  header + desktopCss.trim() + `\n\n@media (max-width: ${MOBILE_BREAKPOINT}) {\n${indent(mobileCss)}\n}\n`,
);
await rm(TMP, { recursive: true, force: true });

console.log('✔ build/tokens.css and build/tokens.js generated');
