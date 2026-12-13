// Builds the ES module for apps (dist/index.js) and a classic script for the
// Claude Design System artifact (dist/asapp-ds.iife.js, assigns window.AsappDS and reads window.React).
import { build } from 'esbuild';
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
await build({ entryPoints: ['src/index.ts'], bundle: true, format: 'esm', outfile: 'dist/index.js', external: ['react', 'react-dom'], jsx: 'transform', target: 'es2019' });

mkdirSync('dist/shim', { recursive: true });
writeFileSync('dist/shim/react.cjs', 'module.exports = window.React;\n');
await build({
  entryPoints: ['src/index.ts'], bundle: true, format: 'iife', globalName: 'AsappDS', outfile: 'dist/asapp-ds.iife.js',
  alias: { react: './dist/shim/react.cjs' }, jsx: 'transform', target: 'es2019', minify: false,
  banner: { js: '/* @ds-bundle: {"format":4,"namespace":"AsappDS","components":[' + ['Button','GoButton','BottomButton','NumberChoice','Chip','TextField','Checkbox','Radio','AppBar','Card','CardContainer','TextTile','SectionTitle','ActionTile','InfoField','InfoGrid','RouteCard','PhotoStrip','JobCard','ProfileCard','ListItem','Dialog','Banner','Tabs','Divider','ProgressCircular','Menu','Message','Avatar','Notification','Icon','Logo','PatternSurface'].map((n) => `{"name":"${n}"}`).join(',') + ']} */' },
  footer: { js: 'window.AsappDS = AsappDS;' },
});
copyFileSync('src/tokens.css', 'dist/tokens.css');
copyFileSync('src/styles.css', 'dist/styles.css');
mkdirSync('dist/patterns', { recursive: true });
for (const f of ['topo.svg', 'town.svg', 'town-navy.svg']) copyFileSync('src/patterns/' + f, 'dist/patterns/' + f);
console.log('built dist/');
