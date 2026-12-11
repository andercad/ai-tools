---
description: 'Instala en el proyecto la regla spec-plan-format y el hook pre-commit del emoji de Estado'
---

Instala en el proyecto actual (raíz del repo git) los ficheros de `${CLAUDE_PLUGIN_ROOT}/assets/`. No hagas nada sin confirmación.

1. **Comprobar**: raíz del repo (`git rev-parse --show-toplevel`; si no es repo git, avisa y para). Mira si existen `.claude/rules/spec-plan-format.md` y `.githooks/pre-commit`, y el valor de `git config core.hooksPath`.
2. **Informar y pedir confirmación** con la lista de lo que pasará:
   - Copiar `assets/rules/spec-plan-format.md` -> `.claude/rules/spec-plan-format.md`.
   - Copiar `assets/githooks/pre-commit` -> `.githooks/pre-commit`.
   - Ejecutar `git config core.hooksPath .githooks`, solo si `core.hooksPath` está vacío o ya vale `.githooks`.
   - Si algún destino existe y difiere del origen, indícalo y pregunta antes de sobrescribirlo (muestra el diff).
3. **Ejecutar** solo lo confirmado. Si `core.hooksPath` apunta a otra ruta (husky, lefthook, etc.), NO lo cambies: explica que hay que llamar a `.githooks/pre-commit` desde ese hook a mano.
4. **Si el proyecto no tiene `.gitattributes`** con `.githooks/* text eol=lf`, propón añadirlo (un `sh` con CRLF falla).
5. **Resumen final**: qué se copió/omitió y recordatorios:
   - Commitear `.claude/rules/spec-plan-format.md`, `.githooks/pre-commit` y `.gitattributes`.
   - `core.hooksPath` es local: cada dev debe ejecutar `git config core.hooksPath .githooks` una vez por clon (o `/setup-spec-tools`).
   - Volver a ejecutar el comando tras actualizar el plugin refresca los ficheros.
