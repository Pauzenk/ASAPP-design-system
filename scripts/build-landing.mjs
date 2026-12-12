// Builds the Security Asapp landing page into landing/dist (static files: open index.html through any web server).
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const out = 'landing/dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
await build({
  entryPoints: ['landing/src/main.tsx'],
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
cpSync('landing/public', out, { recursive: true });
cpSync('landing/index.html', out + '/index.html');
cpSync('landing/landing.css', out + '/landing.css');
console.log('built ' + out);
