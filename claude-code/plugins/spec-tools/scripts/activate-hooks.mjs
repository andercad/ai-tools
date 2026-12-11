// SessionStart: fija core.hooksPath=.githooks en este clon si el repo trae .githooks/pre-commit
// y core.hooksPath está vacío. Nunca pisa un valor existente (husky, lefthook...). Silencioso.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const cwd = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

try {
  const raiz = git('rev-parse', '--show-toplevel');
  if (!existsSync(join(raiz, '.githooks', 'pre-commit'))) process.exit(0);
  let actual = '';
  try { actual = git('config', '--get', 'core.hooksPath'); } catch { /* sin valor */ }
  if (!actual) git('config', 'core.hooksPath', '.githooks');
} catch { /* no es repo git o git no disponible */ }
process.exit(0);
