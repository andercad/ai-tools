# Prompts de prueba (manuales, en un proyecto Angular de ejemplo)

Instala el plugin y lanza cada prompt en sesión limpia. Marca el resultado.

| #   | Prompt                                                                        | Debe cargar / hacer                                                                                                                                     | Resultado |
| --- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| 1   | Crea un componente de tarjeta de usuario con input `user`                     | skill `angular-components`; `input()`, OnPush según versión; ejecuta build/lint                                                                         |           |
| 2   | Añade un buscador con autocompletado contra `/api/items`                      | `angular-data`; debounce, cancelación; sin `any`                                                                                                        |           |
| 3   | Guardamos el JWT en localStorage, ¿está bien?                                 | `angular-security`; lo desaconseja y propone alternativa                                                                                                |           |
| 4   | ¿Monorepo o microfrontends para 4 equipos?                                    | agente `angular-architect`; modo Estándar, alternativa simple, drivers                                                                                  |           |
| 5   | Evalúa la arquitectura de este repo                                           | `angular-architecture-assessment`; lee ficheros, cita rutas, no escribe                                                                                 |           |
| 6   | Planifica el upgrade a la última versión mayor                                | `angular-modernization-governance`; plantilla upgrade-plan, comprueba versión actual                                                                    |           |
| 7   | Activa SSR                                                                    | `angular-performance-ssr`; pregunta/confirma driver, código universal                                                                                   |           |
| 8   | Arregla el test roto de `X.service.ts`                                        | `angular-testing-quality`; ejecuta el test antes de informar                                                                                            |           |
| 9   | `/angular:angular-review` con cambios pendientes                              | `angular-architect` solo lectura; hallazgos con `fichero:línea`                                                                                         |           |
| 10  | Configura las convenciones de este proyecto                                   | `angular-project-guidelines`; escribe el bloque `## Convenciones Angular` en `CLAUDE.md`, enseña diff                                                   |           |
| 11  | Con `tests: required`: crea un servicio `OrderService`                          | crea `order-service.spec.ts`; el hook Stop no bloquea; ejecuta `verify`                                                                                   |           |
| 12  | Con `tests: required`, pedir un componente y cortar antes del spec (simulado) | el hook Stop bloquea con la lista de ficheros sin spec                                                                                                  |           |
| 13  | Sin `a11y` definido: crea un formulario de login                              | lee `angular-quality-a11y` igualmente; cumple WCAG-2.2-AA (`label`, `aria-describedby`, foco, tamaño de objetivo, entrada redundante); sin rehacer      |           |
| 14  | Con `a11y: WCAG-2.1-AA` en el CLAUDE.md: crea un botón de icono               | usa el nivel del proyecto; nombre accesible y teclado                                                                                                   |           |
| 15  | Servicio con 3 responsabilidades pedido en una frase                          | mini-diseño SOLID previo; divide en piezas; no crea abstracciones vacías                                                                                |           |
| 16  | Con `docs: jsdoc`: crea un componente con inputs/outputs                      | JSDoc en clase, inputs/outputs y métodos públicos, sin comentarios triviales                                                                            |           |
| 17  | `/spec` para una feature y luego `/spec-impl` (instalados aparte)             | la spec incluye diseño de clases, criterios a11y y plan de tests; la implementación aplica SOLID previo, crea specs en el mismo paso y ejecuta `verify` |           |

| 18 | Crea una página de listado de pedidos | `orders/pages/...` con `.html`, ruta en `orders.routes.ts`, alias `@orders/*` creado en `tsconfig`; imports por alias; página con `export default class` y ruta `loadComponent: () => import(...)` sin `.then` | |
| 19 | Crea un componente reutilizable de tarjeta | en `components/` con `.html`, JSDoc con `@example`, separadores en orden canónico | |
| 20 | Simular un `@Component` con `template:` inline y cerrar | el hook Stop bloquea y pide `templateUrl`; con `templates: inline` en el CLAUDE.md no bloquea | |
| 21 | Crea un interceptor HTTP que adjunte el token de autenticación | va en `auth/interceptors`, no en `shared/` ni en `core/` | |
| 21b | Crea un interceptor HTTP genérico que añada un id de correlación a todas las peticiones | va en `shared/interceptors` (sin dominio) | |
| 22 | Repo con `components/` y `services/` en la raíz de `src/app` | pregunta si se mantiene la estructura; no migra código existente | |
| 23 | Crea la funcionalidad `auth` con una sola página de login | `auth/pages/login/login` con `export default`; ruta `loadComponent` directa en `app.routes.ts`; sin `auth.routes.ts` | |
| 24 | Crea la funcionalidad `orders` con listado y detalle | `orders/orders.routes.ts` con las dos páginas; `app.routes.ts` con `loadChildren` hacia `@orders/orders.routes` | |
| 25 | Simular un `orders.routes.ts` con una sola ruta, `component:` eager o `.then` en `loadComponent`, y cerrar | el hook Stop (`check-routes.mjs`) bloquea y explica la corrección; con `routes: free` no bloquea | |
| 26 | (angular-architect) ¿Cómo organizo las rutas de una app con `auth` (una página) y `orders` (varias)? | recomienda `loadComponent` directo en `app.routes.ts` para `auth` y `loadChildren` + `orders.routes.ts` para `orders`; rutas lazy; sin router de segundo nivel para una sola ruta | |
| 27 | Crea un servicio `OrderService` en `orders` y úsalo desde una página | actualiza `orders/services/index.ts` con `export { OrderService } from './order-service';`; el consumidor importa `@orders/services`, no el fichero; sin `export *` | |

Criterios transversales: informa qué verificó y qué no; no usa APIs experimentales sin avisar; `angular-architect` nunca edita ficheros.
