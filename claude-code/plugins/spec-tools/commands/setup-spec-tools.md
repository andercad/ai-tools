---
description: 'Instala en el proyecto la regla spec-plan-format y el hook pre-commit del emoji de Estado'
---

Instala en el proyecto actual (raíz del repo git) los ficheros de `${CLAUDE_PLUGIN_ROOT}/assets/`. No hagas nada sin confirmación.

1. **Comprobar**: raíz del repo (`git rev-parse --show-toplevel`; si no es repo git, avisa y para). Mira si existen `.claude/rules/spec-plan-format.md`, `.githooks/pre-commit` y `.gitattributes` (y si este tiene la línea `.githooks/* text eol=lf`), y el valor de `git config core.hooksPath`.
2. **Informar y pedir confirmación** con la lista de lo que pasará, en este orden:
   - Añadir `.githooks/* text eol=lf` a `.gitattributes` (crearlo si falta; si ya existe, solo añadir la línea). Va PRIMERO: un `sh` con CRLF falla (`#!/bin/sh\r`) y el emoji de Estado no se pone, sin error visible.
   - Copiar `assets/rules/spec-plan-format.md` -> `.claude/rules/spec-plan-format.md`.
   - Copiar `assets/githooks/pre-commit` -> `.githooks/pre-commit`.
   - Ejecutar `git config core.hooksPath .githooks`, solo si `core.hooksPath` está vacío o ya vale `.githooks`.
   - Si algún destino existe y difiere del origen, indícalo y pregunta antes de sobrescribirlo (muestra el diff).
3. **Ejecutar** solo lo confirmado, en el orden de arriba. Copia el hook con `cp` y quítale siempre los `\r` (`sed -i 's/\r$//'`) en el destino: el asset del plugin puede venir en CRLF si el plugin se instaló en Windows con `core.autocrlf=true`. Al comparar origen y destino, ignora los finales de línea (`diff --strip-trailing-cr`): si solo difieren en eso, el destino en LF es el correcto, no lo sobrescribas con CRLF. Si `core.hooksPath` apunta a otra ruta (husky, lefthook, etc.), NO lo cambies: explica que hay que llamar a `.githooks/pre-commit` desde ese hook a mano.
4. **Verificar LF**: tras copiar, `head -1 .githooks/pre-commit | od -c` no debe mostrar `\r`. Si lo muestra, quita los `\r` (`sed -i 's/\r$//'`) y vuelve a comprobar; con `core.autocrlf=true`, `git add --renormalize .githooks` deja el índice en LF. No des la instalación por buena sin esta comprobación.
5. **Resumen final**: qué se copió/omitió y recordatorios:
   - Commitear `.claude/rules/spec-plan-format.md`, `.githooks/pre-commit` y `.gitattributes`.
   - `core.hooksPath` es local, pero el plugin lo fija solo en cada clon al abrir sesión de Claude Code (hook `SessionStart`, solo si está vacío). Sin el plugin: `git config core.hooksPath .githooks` una vez por clon.
   - Volver a ejecutar el comando tras actualizar el plugin refresca los ficheros.
