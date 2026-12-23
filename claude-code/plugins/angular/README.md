# Plugin Angular para Claude Code

Flujo spec → implementación → verificación para Angular (app única, Angular CLI multiproyecto o Nx), con la política de calidad definida por proyecto en su `CLAUDE.md`.

## Qué incluye

- **`angular-dev`**: diseña con SOLID antes de escribir, genera código accesible y documentado, crea tests si la política lo pide y verifica (`verify`) antes de informar.
- **`angular-architect`** (solo lectura): evalúa, compara alternativas, redacta ADR, matrices de decisión y riesgos, planifica upgrades.
- **Skills propias**: `angular-solid` (precargada en `angular-dev`), `angular-quality-a11y`, `angular-i18n`, `angular-security`, `angular-workspace`, `angular-project-guidelines`, más 8 de arquitectura (`angular-architecture-assessment`, `angular-architecture`, `angular-reactivity-state`, `angular-rendering-performance`, `angular-quality-security`, `angular-backend-integration`, `angular-liferay-integration`, `angular-modernization-governance`).
- **Convenciones por defecto** (skill `angular-conventions`, precargada en `angular-dev`): `src/app/shared/` (común y genérico, sin dominio) + una carpeta por funcionalidad, donde van sus servicios, guards, interceptores y modelos (`components/`, `pages/`, `services/`...; p. ej. `auth/` para autenticación); componentes de ruta en `pages/` con `export default` y carga en rutas sin `.then`; rutas lazy con una entrada por funcionalidad en `app.routes.ts` (`loadComponent` si tiene una página, `loadChildren` + `<funcionalidad>.routes.ts` si tiene varias); un `.html` por componente; alias de `tsconfig` por carpeta (`@shared/*`, `@<funcionalidad>/*`); barriles `index.ts` por carpeta de tipo (`@orders/services`; exports con nombre, sin barril en `pages/`); separadores de sección en clases. Código nuevo; no migra lo existente.
- **Hooks**: `PostToolUse` (prettier/eslint si el proyecto los tiene) y `Stop`/`SubagentStop` (bloquea el cierre si `tests: required` y hay componentes/servicios/directivas/pipes/guards sin `.spec.ts`, o si un componente usa `template:` inline salvo `templates: inline`; o si las rutas incumplen la convención —lazy siempre, páginas en `pages/`, `*.routes.ts` solo con 2+ rutas— salvo `routes: free`).
- **`/angular:angular-review`**: revisión de solo lectura del diff.

## Dependencias (se instalan solas y siguen a `main`)

El `marketplace.json` envuelve un repo que no es plugin:

- `angular-skills`: skill oficial `angular-developer` (`angular/angular`, `skills/dev-skills/angular-developer`, MIT). Sintaxis, señales, formularios, rutas, SSR, testing, CLI.

Sin `sha` fijado, recibe cambios de upstream automáticamente (con auto-update del marketplace activado); a cambio, un cambio roto de upstream te llega sin avisar. Para congelar una versión, añade `"sha": "<40 hex>"` en la entrada del marketplace.

## Política del proyecto (bloque en el `CLAUDE.md`)

```markdown
## Convenciones Angular

- tests: required | optional | none
- coverage: 80
- a11y: WCAG-2.2-AA # base obligatoria; cambia solo si el proyecto exige otro nivel
- docs: jsdoc | none
- i18n: es,eu | none
- workspace: app | cli-multiproject | nx
- structure: features # defecto; describe otra si el repo ya usa una distinta
- templates: external | inline # external (defecto): sin template inline
- routes: convention | free # convention (defecto): rutas lazy, una sola página sin router propio; free desactiva el hook de rutas
- verify: ng build && ng test --watch=false && ng lint
```

Pide a Claude que use la skill `angular-project-guidelines`: escribe el bloque y, debajo, las reglas de implementación y de specs, que aplican en cualquier flujo (incluidos `/spec` y `/spec-impl`). Defaults si faltan claves: `a11y: WCAG-2.2-AA` (siempre), `tests: none`, `docs: jsdoc`, `i18n: none`.

## Instalación

```bash
claude plugin marketplace add .      # desde la raíz de este repo
claude plugin install angular@ai-tools           # instala también las dependencias
```

Prueba sin instalar (sin resolver dependencias): `claude --plugin-dir claude-code/plugins/angular`.

### Actualización

Tras subir `version` en `.claude-plugin/plugin.json`:

```bash
claude plugin marketplace update ai-tools
claude plugin update angular@ai-tools
```

Reinicia Claude Code para aplicar.

## Mantenimiento (desarrolladores)

Tras editar el plugin, sube `version` en `.claude-plugin/plugin.json`: sin cambio de versión, Claude Code usa la caché y los consumidores no reciben la novedad. Después valida, haz commit/push y avisa al equipo para que ejecute la actualización.


```bash
claude plugin validate claude-code/plugins/angular
node claude-code/plugins/angular/validation/check.mjs
```

`check.mjs` es estático. Para comportamiento, usa `validation/test-prompts.md`.
