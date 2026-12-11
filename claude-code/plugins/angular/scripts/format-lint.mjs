import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const input = JSON.parse(readFileSync(0, "utf8"));
const filePath = input?.tool_input?.file_path;
if (!filePath) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const abs = path.resolve(filePath);
const rel = path.relative(root, abs).split(path.sep).join("/");

const ignored = [
  "..",
  "node_modules/",
  "dist/",
  ".angular/",
  ".nx/",
  "coverage/",
  "out-tsc/",
  "tmp/",
  ".cache/",
  ".playwright-mcp/",
  ".playwright-screenshots/",
  ".sonarlint/",
  ".agents/",
  ".claude/",
];
if (path.isAbsolute(rel) || ignored.some((p) => rel === p || rel.startsWith(p.endsWith("/") ? p : p + "/"))) {
  process.exit(0);
}

const run = (args) =>
  spawnSync("npx", args, { cwd: root, encoding: "utf8", shell: true });

// Solo usa herramientas instaladas en el proyecto: sin ellas no hace nada (no bloquea)
const hasBin = (name) =>
  existsSync(path.join(root, "node_modules", ".bin", name)) ||
  existsSync(path.join(root, "node_modules", ".bin", `${name}.cmd`));

// Prettier: formatea cualquier tipo soportado (ignora desconocidos)
if (hasBin("prettier")) {
  const prettier = run(["prettier", "--write", "--ignore-unknown", `"${abs}"`]);
  if (prettier.status !== 0) {
    console.error(prettier.stderr || prettier.stdout);
    process.exit(2);
  }
}

// ESLint: archivos JS/TS y templates HTML (requiere config @angular-eslint/template)
if (hasBin("eslint") && /\.(m?[jt]sx?|cjs|html)$/.test(abs)) {
  const eslint = run(["eslint", "--fix", "--no-warn-ignored", `"${abs}"`]);
  if (eslint.status !== 0) {
    console.error(eslint.stdout + eslint.stderr);
    process.exit(2);
  }
}

process.exit(0);
