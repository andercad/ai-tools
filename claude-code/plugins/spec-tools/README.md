# spec-tools

Instala en un proyecto, de forma explícita y con confirmación:

- `.claude/rules/spec-plan-format.md`: formato de specs y plan de implementación (aplica a `specs/**`).
- `.githooks/pre-commit`: pone el emoji al `> **Estado:**` de cualquier `.md` commiteado que lo tenga.
- `core.hooksPath=.githooks` (solo si está vacío; no pisa husky/lefthook).

## Dependencias

Instala también las skills `spec` y `spec-impl` de [klerith/fernando-skills](https://github.com/klerith/fernando-skills) (MIT) vía las entradas `spec-skills` y `spec-impl-skills` del marketplace (`git-subdir`, `ref: main`). No se copian: se actualizan al refrescar el marketplace.

## Uso

```
claude plugin install spec-tools@ai-tools
/setup-spec-tools
```

Después, commitear los ficheros. `core.hooksPath` es local, pero el hook `SessionStart` del plugin lo fija solo en cada clon al abrir sesión de Claude Code (solo si está vacío y existe `.githooks/pre-commit`). Sin el plugin: `git config core.hooksPath .githooks` una vez por clon.

## Mantenimiento

- Las copias de `assets/` deben ser idénticas a las fuentes `claude-code/.claude/rules/spec-plan-format.md` y `claude-code/.githooks/pre-commit` (los plugins se instalan aislados).
- Comprobar: `node claude-code/plugins/spec-tools/validation/check.mjs`.
- Validar: `claude plugin validate claude-code/plugins/spec-tools`.
