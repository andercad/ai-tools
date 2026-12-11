---
description: 'Instala en el proyecto la regla security-auditor (cuándo proponer la auditoría de seguridad)'
---

Instala en el proyecto actual (raíz del repo git) `${CLAUDE_PLUGIN_ROOT}/assets/rules/security-auditor.md`. No hagas nada sin confirmación.

1. **Comprobar**: raíz del repo (`git rev-parse --show-toplevel`; si no es repo git, avisa y para). Mira si existe `.claude/rules/security-auditor.md`.
2. **Informar y pedir confirmación**: copiar `assets/rules/security-auditor.md` -> `.claude/rules/security-auditor.md` (crear `.claude/rules/` si falta). Si el destino existe y difiere del origen (ignora finales de línea con `diff --strip-trailing-cr`), muestra el diff y pregunta antes de sobrescribir: es del equipo y puede estar ajustado a mano. Si es idéntico, no hagas nada.
3. **Ejecutar** solo lo confirmado, con `cp`.
4. **Resumen final**: qué se copió/omitió y recordatorios:
   - Commitear `.claude/rules/security-auditor.md`.
   - Ajustar a mano `paths` (rutas sensibles del proyecto) y las viñetas.
   - Volver a ejecutar el comando tras actualizar el plugin refresca el fichero (con confirmación si lo has ajustado).
