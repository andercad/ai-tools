// Comprueba que assets/ es idéntico a las fuentes del repo y que el hook usa LF.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const plugin = resolve(root, 'claude-code/plugins/spec-tools');
const pares = [
  ['claude-code/.claude/rules/spec-plan-format.md', 'assets/rules/spec-plan-format.md'],
  ['claude-code/.githooks/pre-commit', 'assets/githooks/pre-commit'],
];
const norm = (b) => b.toString('utf8').replace(/\r\n/g, '\n');
let fallos = 0;
for (const [src, dst] of pares) {
  if (norm(readFileSync(resolve(root, src))) !== norm(readFileSync(resolve(plugin, dst)))) {
    console.error(`DESINCRONIZADO: ${dst} difiere de ${src}`);
    fallos++;
  }
}
if (readFileSync(resolve(plugin, 'assets/githooks/pre-commit'), 'utf8').includes('\r')) {
  console.error('assets/githooks/pre-commit tiene CRLF (debe ser LF)');
  fallos++;
}
console.log(fallos ? `${fallos} fallo(s)` : 'OK');
process.exit(fallos ? 1 : 0);
