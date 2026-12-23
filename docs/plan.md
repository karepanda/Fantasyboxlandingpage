# Plan de trabajo - fantasybookbox.com

Fecha: 2026-12-23. Estado: fase 0 en curso. Se ejecuta en el chat con Claude, con `caveman` activo al programar.

## Decisiones tomadas

- Se mantiene el diseño actual. El rediseño de la spec 002 queda para después.
- Las solicitudes siguen en Google Sheets mediante Apps Script.
- Una solicitud admite cualquier combinación de productos, sin pago en la web.
- Marcapáginas sueltos: sin mínimo y con repetidos (2,00 € cada uno).
- Dominio `fantasybookbox.com` (Cloudflare). El cambio de web se hace después del 6 de enero.
- Las solicitudes se guardan 12 meses.
- Base de trabajo: `main`. Rama de la fase 0: `feat/FB-011-foundation-security`.
- Contacto público propuesto: `hola@fantasybookbox.com`, reenviado a Gmail.

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio: presentación y accesos a productos y cómo funciona |
| `/productos` | Todas las categorías |
| `/productos/cajas` | Classic y Cozy |
| `/productos/marcapaginas` | Sets y sueltos |
| `/productos/tote-bags` | Diseños |
| `/productos/fundas` | Fundas a medida |
| `/productos/terminados` | Fundas ya hechas |
| `/como-funciona` | Pasos, envíos y preguntas frecuentes |
| `/solicitud` | Productos elegidos y formulario |
| `/privacidad` | Privacidad y aviso legal |

## Fase 0 - Base y seguridad (antes del 6 de enero, se publica en la web actual)

| # | Tarea | Hecho cuando |
| --- | --- | --- |
| 0.0 ✅ | Guardar la documentación en un commit en la rama de la fase 0 | Commit creado |
| 0.0b ✅ | Sacar del repo `.claude/worktrees/tote-carousel` (se subió por error como submódulo) y añadirlo a `.gitignore` | `git status` funciona sin errores |
| 0.1 ✅ | Arreglar `allowBuilds`, añadir `typescript` y `vitest`, quitar `npm` de `predeploy` | `build`, `typecheck` y `test` pasan |
| 0.2 ✅ | Tests del envío actual por tipo de producto | Cada producto genera los datos esperados |
| 0.3 ✅ | `Code.gs`: neutralizar fórmulas, validar campos, campo trampa antispam, errores genéricos | Pruebas de envío correctas y script redesplegado |
| 0.4 ✅ (probado en local) | Confirmar el envío con respuesta real y mostrar error si falla | Con el script caído no sale "Solicitud recibida" |
| 0.5 (parcial: sin identidad del responsable ni aviso legal) | Aviso de privacidad y aviso legal, enlazados junto al botón de enviar | Publicado |
| 0.6 ✅ | Reenvío de `hola@fantasybookbox.com` en Cloudflare | Llega un correo de prueba |

## Fase 1 - Páginas (en una rama, sin publicar)

Regla (2026-12-23): merge a `main` sin `pnpm deploy` hasta tener una versión estable. Lo publicado queda en la etiqueta `live-2026-12-23`; un arreglo urgente sale de esa etiqueta, no de `main`.

| # | Tarea | Hecho cuando |
| --- | --- | --- |
| 1.0 ✅ | Actualizar dependencias vulnerables (quedan 2 avisos en herramientas de desarrollo) | `typecheck`, `test` y `build` pasan |
| 1.1 ✅ | Rutas con `react-router` y menú responsive (FB-009) | Todas las rutas cargan y se usan con teclado |
| 1.2 ✅ | Repartir las secciones actuales en las páginas | Nada se pierde respecto a la web de hoy |
| 1.3 | Página no encontrada, título y descripción por página, imagen para compartir | Revisado en ES y EN, 375 y 1440 px |
| 1.4 (código listo, falta comprobar en GA4) | Analítica: una visita por ruta | Comprobado con y sin consentimiento |

## Fase 2 - Solicitud con varios productos

| # | Tarea | Hecho cuando |
| --- | --- | --- |
| 2.1 | Lista de productos elegidos (se guarda en el navegador, sin datos personales) | Añadir, quitar y cambiar cantidades |
| 2.2 | Marcapáginas sueltos (FB-010) | Selección con repetidos |
| 2.3 | Elección de envío según lo elegido | Solo aparecen métodos válidos |
| 2.4 | Hojas `Solicitudes` y `Lineas` en el script, sin romper el formato antiguo | Desplegado antes que la web |

Regla de envío (confirmada): con una caja, domicilio u oficina; sin caja, también carta ordinaria. El precio se confirma en el presupuesto.

## Fase 3 - Amplify y dominio (después del 6 de enero)

| # | Tarea | Quién |
| --- | --- | --- |
| 3.1 | Cuenta de AWS, doble factor y alerta de gasto | Tú |
| 3.2 | `base: '/'`, `amplify.jsonc` con `spa_fallback` y pnpm | Claude |
| 3.3 | Conectar GitHub y probar en la URL de Amplify | Los dos |
| 3.4 | Conectar `fantasybookbox.com` y `www` | Tú, guiado |
| 3.5 | Redirigir GitHub Pages y cambiar los enlaces de TikTok e Instagram | Los dos |

Límite conocido: el nuevo Amplify no admite cabeceras HTTP propias en una SPA de Vite. Antes de 3.2 hay que elegir entre aceptarlo o usar Amplify Hosting.

## Fase 4 - Más adelante

Prerenderizado para buscadores, rediseño, React 19 y Vite 8, presupuesto orientativo.

## Reglas de ejecución

- Una rama y una revisión por fase. Nada se publica sin tu visto bueno.
- Cada tarea actualiza los documentos que cambien.
- La spec 002 se actualiza antes de la fase 1.

## Lo que falta de tu parte

1. Confirmar el correo de contacto.
2. Fotos y nombres de los marcapáginas sueltos (antes de la fase 2).
3. Nombre y datos del responsable para el aviso legal. El NIF lo escribes tú en el archivo, no en el chat.
