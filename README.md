# Design Studio Pro

Editor visual local de páginas web por capas, basado en React, TypeScript estricto y Vite. Este primer bloque implementa una base de la arquitectura V1.4.

## Inicio local

Requiere Node.js 22 y npm.

```bash
npm ci
npm run dev
```

Abrir la dirección local mostrada por Vite.

## Uso

Seleccionar una capa en el árbol o en el lienzo. En **Añadir elemento**, elegir un tipo y su ubicación. En **Contenido** editar texto, enlaces, medios, campos y tablas. En **Diseño** ajustar colores, tipografía y distribución. En **Capa** ocultar, bloquear, duplicar, mover o eliminar. La sección **Identidad del sitio** configura tokens generales. El guardado usa IndexedDB del navegador. Exportar JSON para respaldar y reabrir el proyecto o HTML para obtener una página estática.

Las imágenes PNG, JPEG y WebP admitidas se conservan en el proyecto. Los formularios son demostrativos y no envían datos. Los enlaces externos se limitan a protocolos permitidos.

## Validación

```bash
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

## Arquitectura

- `src/domain` contiene el árbol, comandos, validación y exportador HTML.
- `src/editor` contiene el editor, inspector y lienzo en iframe.
- `src/infrastructure` contiene persistencia local y descargas.
- `tests` y `e2e` contienen pruebas unitarias y de navegador.
- `docs/arquitectura.md` conserva la especificación objetivo V1.4.

## Alcance y límites

El modelo soporta una página por proyecto y estilos básicos. El historial deshacer/rehacer es de sesión. El iframe utiliza un documento fijo y contenido renderizado por componentes controlados; su mismo origen facilita la selección y no constituye una frontera de seguridad para código arbitrario. No admite importar HTML ejecutable.

Quedan pendientes el proyecto multipágina, arrastrar y soltar, edición enriquecida, breakpoints por nodo, auditoría completa de accesibilidad, exportadores React, integración backend, colaboración e IA. La selección móvil cambia el ancho del lienzo y requiere ampliar las reglas responsive por nodo. La validación de accesibilidad actual es básica. Revisar el documento de arquitectura para las fases futuras.

No conectar datos reales ni publicar sin revisar y validar el alcance correspondiente.
