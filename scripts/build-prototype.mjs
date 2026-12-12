// Builds the clickable app prototype into prototype/dist (static files: open index.html through any web server).
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const out = 'prototype/dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
await build({
  entryPoints: ['prototype/src/main.tsx'],
  bundle: true,
  format: 'iife',
  minify: true,
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: out + '/app.js',
});
cpSync('src/tokens.css', out + '/tokens.css');
cpSync('src/styles.css', out + '/styles.css');
cpSync('src/patterns', out + '/patterns', { recursive: true });
cpSync('prototype/public', out, { recursive: true });
cpSync('prototype/index.html', out + '/index.html');
cpSync('prototype/prototype.css', out + '/prototype.css');
console.log('built ' + out);
