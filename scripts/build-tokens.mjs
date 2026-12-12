// Compiles tokens/tokens.json into src/tokens.css (CSS custom properties + one class per type style).
import { readFileSync, writeFileSync } from 'node:fs';
const t = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url)));
const first = t.color.themes[0].id;
const v = (x, th) => (typeof x === 'string' ? x : x[th] ?? x[first]);
const L = [`/* ${t.name} — generated from tokens.json */`, `:root, [data-theme="${first}"] {`];
for (const c of t.color.tokens) L.push(`  --${c.name}: ${v(c.value, first)};`);
for (const s of t.shadow?.tokens ?? []) L.push(`  --${s.name}: ${v(s.value, first)};`);
L.push('}', ':root {');
for (const fam of ['spacing', 'radius']) for (const s of t[fam]?.tokens ?? []) L.push(`  --${s.name}: ${s.value};`);
for (const [k, stack] of Object.entries(t.type.families)) L.push(`  --font-${k}: ${stack};`);
L.push('}');
for (const g of t.type.groups) for (const s of g.styles) {
  L.push(`.${s.name} { font-family: var(--font-${s.family ?? g.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight}; letter-spacing: ${s.letterSpacing ?? 'normal'}; }`);
}
writeFileSync(new URL('../src/tokens.css', import.meta.url), L.join('\n') + '\n');
console.log('wrote src/tokens.css');
