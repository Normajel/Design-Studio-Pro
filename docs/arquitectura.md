# Design Studio Pro — Arquitectura técnica V1.4

**Fecha:** 30 de diciembre de 2026  
**Titular y responsable de aprobación:** Norma Jeldres  
**Estado:** arquitectura objetivo propuesta para implementación por fases. No certifica el prototipo ni autoriza cambios externos.  
**Estándar:** Stack Tecnológico Profesional Norma 1.0 + SDPN 1.0.  
**Historial:** V1.1 incorpora la selección tecnológica según necesidad, diseño independiente de framework, proyecto editable de varias páginas, exportación de frontend y contrato de integración con backend. Aprobación de la modificación arquitectónica por Norma, 30 de diciembre de 2026; implementación y despliegue siguen pendientes de autorización.  
**Ampliación V1.2 (30 de diciembre de 2026):** requisitos del usuario para edición visual guiada con seleccionar y colocar secciones (arrastrar y soltar o pulsar destino), incorporación progresiva de temas, librerías y arquitecturas, e importador HTML/CSS con edición de código compatible. Se prioriza la facilidad de uso para personas sin experiencia avanzada en frontend. Solo planificación técnica; no se ha implementado ni modificado el prototipo.  
**Ampliación V1.3 (30 de diciembre de 2026):** panel de fuentes, tratamiento visual de imágenes, bordes, sombras, fondos, transiciones, animaciones, controles de estilos contextuales, presets y una experiencia guiada accesible. La usuaria solicita facilitar la confección de páginas profesionales sin escribir frontend. Ampliación de la arquitectura; funcionalidades pendientes de desarrollo y pruebas.

**Ampliación V1.4 (30 de diciembre de 2026):** incorpora por solicitud de Norma el constructor visual de páginas por capas, catálogo de etiquetas semánticas, formularios, tablas, logos y banners, accesibilidad básica, maquetación Flexbox/Grid, documento neutral de árbol JSON, elección de tecnología de edición, historial, aislamiento del lienzo y evolución a edición enriquecida, IA asistida y colaboración. Se mantiene el alcance de planificación. Las alternativas de librerías y los bloques propuestos requieren evaluación SSC, pruebas y autorización antes de instalar, implementar o desplegar.

## 1. Propósito y alcance

Design Studio Pro (DSP) es una aplicación independiente que permite configurar visualmente sistemas de diseño, componer pantallas, revisar su calidad y exportar especificaciones aprobadas para desarrollar o mejorar aplicaciones web. El proyecto editable es la fuente visual; el código frontend generado es una entrega separada, apta para revisión o integración según el adaptador y las pruebas. No sustituye el código de negocio existente, no crea automáticamente un backend funcional y nunca publica cambios por sí solo.

Resulta especialmente útil para transformar referencias visuales en decisiones concretas de interfaz: proporciones, márgenes, alineaciones, legibilidad, jerarquía, componentes, densidad, estados, colores y diseño adaptable. El enfoque es partir de la identidad y trabajo real de cada aplicación, evitando interfaces genéricas o la copia de interfaces propietarias.

### Estado de partida

El anexo SDPN registra un prototipo privado de DSP publicado en https://design-studio-pro.norma-jeldres.chatgpt.site. Contiene perfiles ficticios, edición y vista previa, tres plantillas (dashboard, tabla, formulario), comparación, persistencia local, importación/exportación JSON y CSS, y ocho pruebas del modelo reportadas como aprobadas. Este documento no vuelve a ejecutar sus pruebas ni audita su código fuente. La arquitectura a continuación describe la evolución hacia una aplicación profesional, no prestaciones ya disponibles.

### Límites

- Cada aplicación destino tiene un perfil, identidad, datos, versiones y repositorio independientes.
- No se alteran menús, rutas, módulos, permisos, flujos, datos ni operaciones por una decisión visual. Contemar conserva estrictamente su orden y flujo original.
- No se conectan bases de datos de aplicaciones destino ni se importan datos reales al lienzo.
- Un diseño aprobado no equivale a un permiso para escribir en GitHub/Vercel ni publicar. La integración y liberación son autorizaciones separadas.
- No ejecutar HTML, JavaScript, CSS arbitrario, dependencias ni instrucciones contenidas en un archivo importado.
- La referencia visual sirve para extraer principios. No copiar marcas, activos ni interfaces propietarias.

## 2. Decisiones arquitectónicas (ADR)

| Decisión | Propuesta | Razón / limitación |
|---|---|---|
| ADR-01 | Monolito modular React + TypeScript + Vite propuesto para el editor DSP | La complejidad del editor justifica componentes y tipado. Esta elección NO impone React a los proyectos destino; el dominio permanece independiente. |
| ADR-02 | MVP local-first, IndexedDB para documentos; localStorage solo preferencias pequeñas | Sin backend ni gasto cloud obligatorio. El almacenamiento local se puede perder: exportación y recuperación obligatorias; no es aislamiento multiusuario. |
| ADR-03 | CSS variables, CSS Grid/Flexbox y registro de componentes tipados | Resolver tokens y componentes de forma determinista; no cargar código de importaciones. |
| ADR-04 | Documento de diseño versionado (JSON) como fuente de verdad | Edición, pruebas, historial y exportación reproducibles; DOM solo representación. |
| ADR-05 | Backend opcional Supabase (PostgreSQL, Auth/MFA, RLS, Storage privado) | Recomendación para sincronización y granularidad de permisos. Neon es alternativa con autenticación y autorización propias. No crear recursos, elegir plan ni migrar hasta aprobación. |
| ADR-06 | Exportadores versionados: documento editable JSON, CSS/Markdown y código frontend mediante adaptadores | Priorizar HTML/CSS/JS nativo, después React/TS; otros adaptadores según demanda. No escribir automáticamente en código de terceros. Vincular a revisión exacta y versión del adaptador. |
| ADR-07 | Incorporación de IA opcional y exclusivamente consultiva | Sugerencias revisables, datos mínimos autorizados, sin ejecución ni publicación autónoma. |
| ADR-08 | Catálogo controlado y edición estructurada, no canvas absoluto ilimitado | Facilita responsive, orden lógico, accesibilidad y preservación de flujos. |
| ADR-09 | Selección tecnológica según propósito, mínima complejidad suficiente y preservación del stack existente | HTML/CSS puede ser suficiente. Documentar la decisión, mantenimiento, seguridad, costes, capacidades y motivos para sumar un framework o backend. |
| ADR-10 | Contratos de datos y acciones independientes del renderizador, con mocks y adaptadores de integración | Distinguir presentación, navegación y comportamiento local de persistencia, permisos y lógica de negocio; conexión real solo validada en destino. |
| ADR-11 | Guardar sitio/pantallas editables y exportaciones como productos distintos | El JSON y activos preservan editabilidad; el código exportado evoluciona en el repositorio destino. No prometer reimportación de modificaciones arbitrarias del código. |
| ADR-12 | Composición visual por intención, slots y layout responsive | Seleccionar/colocar, arrastrar, redimensionar, agrupar y reordenar emiten comandos de dominio validados; preservar semántica, lectura, foco y flujos protegidos. Nunca depender de coordenadas absolutas del lienzo. |
| ADR-13 | Catálogo extensible, versionado y de confianza de temas, componentes, librerías y kits arquitectónicos | Incorporación por contrato de adaptador, compatibilidad, licencias, SSC y pruebas; sin plugins ejecutables de origen desconocido ni actualizaciones automáticas de proyectos. |
| ADR-14 | Importador HTML/CSS restringido y edición de ida y vuelta dentro del subconjunto soportado | Parsear y mapear a documento neutral, conservar base original inmutable y cambios trazables. No ejecutar scripts, ni prometer conversión de HTML/CSS arbitrario o frameworks dinámicos. |
| ADR-15 | Inspector visual contextual, sistema de presets y propiedades tipadas | Controles no-code de tipografía, imágenes, color, bordes y movimiento; mismo documento neutral para modo sencillo/avanzado, aplicar mediante comandos validados, no CSS arbitrario. |
| ADR-16 | Recursos visuales y fuentes verificados; edición no destructiva y animaciones accesibles | Mantener original/derivados separados, licencias, dimensiones y alternativas de texto; reducir movimiento, evitar efectos que bloqueen interacción o alteren legibilidad. |
| ADR-17 | Editor React + Vite y TypeScript estricto; Next.js App Router como alternativa para un publicador SSR/ISR futuro según necesidad | Evitar reescribir el editor por SEO; editor y publicación se separan por adaptadores, interoperables mediante el documento neutral. |
| ADR-18 | Estado de sesión con Zustand (candidato), historial mediante comandos de dominio; estado durable en IndexedDB | No mantener dos fuentes de verdad. Zundo es alternativa si respeta comandos, límites, restauración y cambios agrupados; evaluar Jotai si las mediciones justifican otra opción. |
| ADR-19 | Lienzo profesional con iframe aislado y adaptador de eventos validados | Separar CSS y DOM del editor; simular anchos reales. El host es la autoridad de edición; no ejecutar scripts aportados por usuarios ni permitir acceso del documento a secretos. |
| ADR-20 | Catálogo de nodos semánticos con contratos de hijos/slots, edición visual por capas y controles de accesibilidad | Etiquetas HTML reales, orden lógico, formularios y tablas especializadas. La semántica no se pierde al mover, estilizar o exportar un elemento. |
| ADR-21 | UI del editor con Tailwind CSS y componentes accesibles Radix UI/shadcn/ui como candidatos; dnd-kit como candidato de composición, TipTap como candidato de texto enriquecido | Evaluar alternativamente Pragmatic Drag and Drop y Lexical según necesidades, compatibilidad, licencia, vulnerabilidades, peso y teclado; ninguna dependencia se considera instalada. |
| ADR-22 | Generador CSS seguro basado en propiedades tipadas y variables/tokens | Generar CSS determinista, no depender de clases dinámicas no detectables por el compilador ni interpretar CSS arbitrario. Tailwind puede estilizar el shell o un adaptador aprobado, no condiciona el documento. |
| ADR-23 | IA opcional propone operaciones JSON estructuradas; colaboración CRDT posterior, separada del MVP | Vercel AI SDK es candidato para orquestación; Yjs y una infraestructura compatible (p. ej. Liveblocks o PartyKit) solo tras decisión de coste, seguridad, persistencia, conflictos y permisos. No publicar ni aplicar propuestas automáticamente. |

### 2.1 Selección tecnológica por proyecto

El asistente del Studio pregunta por el objetivo, páginas/rutas, contenido, interacciones, usuarios, autenticación, datos persistentes, integraciones, SEO, rendimiento, accesibilidad, alojamiento, mantenimiento y stack existente. Presenta opciones, registra la decisión de Norma y su justificación. La selección es editable en un nuevo borrador, no provoca conversiones automáticas ni cambios de permisos.

| Tipo de destino | Base recomendada | Backend |
|---|---|---|
| Portafolio, corporativa o página informativa | HTML semántico + CSS, JavaScript solo si aporta valor | No, si contenido estático |
| Landing, catálogo informativo o campaña | HTML/CSS/JS; Astro cuando justifique contenido, plantillas o generación estática | Solo si envío, gestión de datos u otra necesidad real |
| Blog o sitio con contenido administrable | Astro con solución de contenido o WordPress si esa gestión lo justifica | Según edición y almacenamiento; WordPress requiere servidor y BD |
| ERP, aplicación de gestión o panel complejo | React/TypeScript o Vue si es compatible y se justifica; conservar stack existente | API, base de datos, identidad y autorización según dominio |
| Portal con requisitos de servidor/SEO dinámico | Next.js, Astro con servidor u otra opción justificada | Según casos de uso y contratos |
| Procesamiento de datos, servicios API | Frontend adecuado + Python/FastAPI o Flask, Node u otro backend apropiado | Sí, si hay procesamiento/persistencia; no añadir BD por defecto |

Estas son opciones de evaluación, no adaptadores implementados. La tecnología interna del Studio puede ser React; el frontend exportado no tiene por qué usarlo. Una aplicación puede combinar HTML/CSS, JavaScript/TypeScript, plantillas de servidor o un framework. Para proyectos nuevos se elige la solución más simple que cubra requisitos; para existentes se adapta a su stack, salvo migración expresamente autorizada. Evaluar SSC, compatibilidad, licencias, soporte, pruebas y costos antes de incluir dependencias.

Las versiones exactas de herramientas y dependencias se fijarán en la preparación del repositorio tras comprobar soporte y SSC. No se afirma que un paquete o proveedor esté ya instalado.

## 3. Arquitectura de alto nivel

```mermaid
flowchart TD
  U[Norma / futura persona del equipo] --> UI[Interfaz del Studio]
  UI --> A[Casos de uso]
  A --> D[Dominio y reglas SDPN]
  D --> G[Motor de composición y placement]
  G --> R
  A --> Z[Catálogo versionado de kits y temas]
  Z --> R
  A --> J[Importador seguro HTML y CSS]
  J --> D
  A --> P[Puertos de persistencia / exportación / referencias]
  P --> L[Adaptador local IndexedDB]
  P -. fase cloud .-> C[API / Supabase privado]
  D --> R[Renderizador de componentes registrados]
  A --> V[Motor de revisión y reglas UI-01 a UI-22]
  V --> UI
  R --> W[Vista previa responsive]
  A --> E[Paquete editable y exportador versionado]
  E --> X[Adaptador frontend según tecnología]
  X --> H[Revisión humana y autorización independiente]
  H -. sitio estático autorizado .-> T[Sitio autónomo]
  H -. rama aislada autorizada .-> I[Frontend del proyecto destino]
  I --> K[Contratos y adaptadores de API]
  K --> B[Backend destino autorizado]
```

**Dependencias:** interfaz → aplicación → dominio. Infraestructura implementa los puertos definidos en aplicación. El dominio no importa React, IndexedDB, SDKs cloud ni APIs del navegador. El renderizador recibe documentos validados y datos ficticios; no modifica el dominio ni accede a credenciales. Las comprobaciones que necesitan DOM se ejecutan mediante un adaptador de preview y devuelven hallazgos estructurados.

### 3.1 Capas y responsabilidades

| Capa | Contenido | Contrato / restricción |
|---|---|---|
| Presentación | Shell, rutas, editor, inspector, navegación por teclado, estados de interfaz | Solicita casos de uso; no persiste por su cuenta ni decide permisos. |
| Aplicación | Crear proyecto, editar, seleccionar, comparar, guardar, validar, aprobar y exportar | Orquesta dominio, permisos y puertos; transacciones y errores tipados. |
| Dominio | Proyectos, perfiles, tokens, componentes, árbol de layout, revisiones y controles | Reglas puras: tipos, invariantes, resolución, comandos y políticas. |
| Renderizado | Registro de componentes, plantillas, render responsive y fixtures | Render neutral de tipos conocidos y props permitidas; no interpreta código arbitrario. |
| Exportación multitecnología | Transformación de documento validado a representación intermedia y generadores por destino | Capability matrix, versión, diagnóstico y salida determinista; no depende de la UI interna ni ejecuta archivos importados. |
| Integración funcional | Contratos tipados de datos, acciones y mapeos, adaptador mock en Studio | El Studio no conecta a producción; adaptador real, validaciones, permisos y lógica son del destino. |
| Infraestructura | IndexedDB, migradores de esquema, exportadores, adaptador cloud futuro | Sin duplicar reglas de negocio; revalida datos al cruzar límites. |
| Motor de composición | Candidatos de destino, reglas de grid/slots, resize, agrupamiento, bloqueos y previews | Valida operaciones semánticas; el DOM solo propone mediciones y feedback, no decide persistencia ni permisos. |
| Catálogo extensible | Temas, componentes, arquitecturas base, adaptadores y librerías con manifiesto | Separar estilos del Studio de los estilos del destino; registro permitido, versiones fijadas y aprobaciones de compatibilidad y SSC. |
| Importación de código | Parser HTML/CSS, fuente inmutable, diagnóstico, mapeo y exportación diferencial | No ejecutar material entrante, preservar lo no compatible sin interpretarlo, no ocultar pérdida ni cambios fuera del alcance. |
| Calidad | Motor SDPN, mediciones, evidencia, comparación visual y pruebas | Hallazgos con regla, alcance, evidencia, severidad y resultado; no modifica diseño. |

## 4. Mapa funcional y navegación

| Módulo | Funciones | Fase |
|---|---|---|
| Inicio / proyectos | Crear proyecto, duplicar como borrador, buscar, abrir perfil y consultar último estado | MVP |
| Referencias | Subir imágenes propias/autorizadas, anotaciones, atribución y asociación a decisiones SDPN | MVP ampliado |
| Sistema de diseño | Paleta semántica, tipografías, escala, densidad, radios, bordes, iconos, movimiento y variantes | MVP |
| Editor visual guiado | Árbol, selección en lienzo, arrastrar/soltar, seleccionar y pulsar destino, controles de mover/duplicar, resize por spans, agrupamiento, grid, guías, zoom, bloqueos y deshacer/rehacer | MVP (prioritario) |
| Inspector visual contextual | Dimensiones, layout, estilo, contenido, estados, fuentes, imágenes, bordes, sombras, transiciones, herencia y excepciones; controles sencillos/avanzados | MVP por prioridades |
| Panel/biblioteca de fuentes | Vista con texto de prueba, catálogo licenciado, roles tipográficos, variantes, legibilidad e importación autorizada de fuentes | MVP selección y propiedades; carga de fuentes fase DSP-03B |
| Medios y estilo de imagen | Biblioteca, recorte/encuadre visual no destructivo, relación de aspecto, focal point, radios por esquina, borde, sombra, texto alternativo y optimización | MVP básicos; ampliación DSP-03B |
| Efectos e interacciones | Estilos de estado, transición, vista de hover/foco, entrada discreta, movimiento reducido y verificación accesible | MVP transiciones básicas; más efectos DSP-03B |
| Presets de estilo | Combinar/copy-paste estilos compatibles, guardar como preset, aplicar a instancia/componente/tema con previsualización de impacto y restablecer herencia | MVP básicos; ampliación DSP-03B |
| Catálogo de componentes | Bloques semánticos, botones, enlaces, formularios, campos, tablas, navegación, tarjetas, diálogos, alertas y sus estados | MVP por capacidad |
| Biblioteca de identidad | Logo principal y variante, banner configurable, favicon, imágenes, iconos, textos y recursos reutilizables por proyecto | MVP básico |
| Árbol de capas | Añadir dentro/antes/después, elegir padre, renombrar, eliminar/restaurar, agrupar, duplicar, ocultar, bloquear, orden de lectura y navegación por teclado | MVP prioritario |
| Maquetación | Bloque, Flexbox y CSS Grid; dirección, alineación, gap, wrap, columnas, spans, tamaño y restricciones responsive | MVP prioritario |
| Formularios y tablas semánticos | Constructores especializados de campos, reglas, filas/columnas y estados; acciones declarativas, mocks y contraste/teclado | MVP prioritario, ampliación funcional por adaptador |
| Edición inline | Activar edición directa de texto mediante doble clic o teclado; estructura enriquecida acotada y reversible | MVP texto simple; enriquecido fase DSP-03D |
| Catálogo de temas y librerías | Temas propios, variantes de identidad, indicadores de compatibilidad, versionado, Bootstrap y otras librerías mediante adaptadores aprobados | MVP temas propios; librerías fase posterior |
| Kits de arquitectura | Patrones de frontend estático, multipágina, SPA modular, portal SSR u otros; estructura, dependencias y salida por adaptador | Base nativa MVP; ampliación tras gates |
| Importador y editor de código visual | Importación HTML/CSS/ZIP restringida, diagnóstico, comparación original/editado, edición compatible y exportación de cambios | Fase DSP-04C |
| Plantillas y páginas | Dashboard, lista/tabla, formulario y página informativa estática básica; luego agenda, producción, landing avanzada, catálogo y portal; edición de varias páginas con mapa de navegación | MVP / ampliación |
| Responsive | Anchos predefinidos y personalizados, orientación, vista limpia y comparación | MVP |
| Auditor visual | Validaciones automáticas, comprobaciones manuales, hallazgos y evidencia | MVP / ampliación |
| Historial y aprobación | Deshacer/rehacer, snapshots, diferencias y aprobación explícita por versión | MVP |
| Selección tecnológica | Tipo de proyecto, frontend, backend opcional, stack existente y justificación; matriz de capacidades por adaptador | MVP |
| Contratos funcionales | Vincular elementos a datos ficticios, eventos y operaciones declarativas; indicar acciones pendientes de backend | MVP |
| Exportación | Proyecto editable portable, JSON/CSS/especificación y código HTML/CSS/JS acotado; adaptador React/TS tras gate propio | MVP / ampliación inmediata |
| Configuración | Preferencias de editor, gestión de almacenamiento y respaldos | MVP |
| Equipo e integración | Usuarios, roles, sincronización y auditoría central; lectura opcional de repositorios | Posterior, con autorización |

**Navegación del Studio:** Inicio → Proyectos → elegir proyecto → Editor, Páginas, Sistema de diseño, Tecnología, Temas y librerías, Importar código, Contratos, Referencias, Auditoría, Historial, Exportaciones. Ajustes globales fuera del proyecto. El menú de la aplicación que se está diseñando se representa dentro del lienzo; no se confunde con la navegación del Studio.

### 4.1 Distribución del editor

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Proyecto ▾  Revisión · Borrador  Deshacer/Rehacer  Ancho ▾  Revisar  │
├──────────────────┬──────────────────────────────┬────────────────────┤
│ Árbol de pantalla│ Lienzo / vista previa         │ Inspector          │
│ + Añadir bloque  │                              │ Estilo / layout    │
│ Componentes      │ Guías y selección opcionales│ Contenido / estados│
│ Referencias      │ Datos ficticios             │ Token / excepción  │
│                  │                              │ Hallazgos          │
├──────────────────┴──────────────────────────────┴────────────────────┤
│ Estado del borrador · ancho de preview · controles pendientes        │
└──────────────────────────────────────────────────────────────────────┘
```

Los paneles se colapsan en tablet y pasan a pestañas/paneles accesibles en móvil. El editor es prioritariamente de escritorio, pero no excluye móvil. El ancho del lienzo representa píxeles CSS, independiente del zoom visual. Una vista limpia sin guías permite revisar el resultado. Arrastrar es opcional: toda operación tiene alternativa con teclado o botones. En modo principiante, mostrar controles con nombres cotidianos, selección de sección completa o elemento, acciones contextuales y resultados inmediatos. En modo avanzado, mostrar tokens, dimensiones, grid, propiedades compatibles y código. Ambos usan el mismo documento.

### 4.2 Editor visual inteligente: seleccionar, mover y colocar

Objetivo principal: Norma puede diseñar sin conocer CSS o un framework. No requiere editar coordenadas, clases o código para componer una vista. El usuario mantiene libertad de elegir el destino; el Studio ayuda a respetar SDPN y explica limitaciones concretas.

**Flujo de una operación de movimiento**

1. Selección en lienzo mediante clic, toque o árbol de capas; resaltar el elemento, su sección padre y activos de interacción de forma no disruptiva. Opción de seleccionar contenedor o múltiples elementos compatibles.
2. Iniciar modo "Mover" mediante botón contextual, teclado o arrastre desde un asa; no secuestrar clics de botones/formularios en modo vista previa. En móvil, pulsar y elegir destino sin depender de arrastre preciso.
3. Mostrar destinos válidos: antes/después de otro bloque, dentro de un contenedor permitido o en una columna/celda válida. Grid/guías de alineación, sombra provisional, textos de ubicación; indicar con símbolos y texto los válidos, advertencias o bloqueados.
4. Previsualizar el resultado y medir anchos, mínimos de contenido, márgenes, desbordes, colisiones, orden de lectura/foco, comportamiento entre breakpoints y restricciones protegidas. No mutar ni guardar antes de confirmar.
5. Confirmar destino: emitir un comando semántico (ID, contenedor, índice, spans y alcance responsive) con versión de borrador esperada. Validar de forma atómica; las operaciones inválidas no cambian el documento. Explicar la causa y proponer destinos válidos.
6. Guardar borrador, registrar diferencia, mantener selección/foco y habilitar deshacer/rehacer. Cancelar con Escape o botón no modifica el documento.
7. Revisar escritorio/tablet/móvil; defectos corregibles pueden mantenerse como hallazgos en un borrador, pero no bloquear al usuario sin explicación. No aprobar ni liberar con controles obligatorios aplicables fallidos/parciales/pendientes.

| Acción | Comportamiento |
|---|---|
| Mover sección | Reordenar sólo nodos permitidos dentro del contenedor o trasladarlos a otro slot compatible; conservar IDs, bindings y recursos compartidos. |
| Alinear / distribuir | Ajustar alineación, gaps y spans a la escala semántica mediante Grid/Flexbox; mostrar excepciones justificadas. |
| Redimensionar | Asas y controles accesibles para ancho, mínimo/máximo, fracción/spans y altura mínima según contenido; no forzar altura ni posición absoluta. |
| Columnas | Dividir/unir mediante comandos de contenedor; preservar contenido y ordenar de forma lógica. |
| Agrupar / duplicar | Preservar orden, regenerar IDs y remapear referencias internas en copias; no duplicar acciones sensibles automáticamente. |
| Bloquear / ocultar | Marcar una región protegida; ocultar solo decoración o contenido permitido, nunca funciones/controles indispensables ni permisos. Señalar alcance por dispositivo. |
| Responsive | Editar base o breakpoint seleccionado, con herencia visible y opción de reset; cambios estructurales mantienen orden lógico común salvo alternativa accesible y autorización. Revisar medidas intermedias. |

**Restricciones:** el motor rechaza ciclos, slots incompatibles, IDs inválidos, restricciones de componentes, ubicación fuera de áreas admitidas y cambios de contratos protegidos no autorizados. Las guías no convierten SDPN en una grilla rígida: se permiten diseños asimétricos, spans diferentes y excepciones documentadas. El editor distingue orden visual de orden semántico; no usa CSS order para alterar arbitrariamente lecturas o tabulación. Menús/rutas y operaciones existentes se bloquean por contrato, sobre todo en Contemar; el bloqueo no impide experimentar con prototipos independientes de datos ficticios. Una propuesta no aplica cambios al código destino.

**Contrato lógico:** MoveIntent y PlacementCandidate (screenId, selectedNodeIds, targetParentId, targetIndex, breakpoint, placementMode, proposedSpans, warnings, blockingReasons). Una operación se convierte en MoveNode, ResizeNode, AlignNodes, GroupNodes, SplitColumns, DuplicateNode u otra acción del dominio, con expectedDraftVersion; no guardar coordenadas del puntero como layout. Motor calcula candidatos desde el árbol y las medidas del renderer, sin acceso a backend real. Validación y resolución de layout pura; adaptadores de ratón, toque y teclado se limitan a traducir intención.

**Criterios del módulo:** elegir con clic y mover a otra ubicación sin JS/CSS manual; cambiar orden/ancho y conservar contenido; rechazo comprensible a destinos inválidos; navegación teclado y toque; historial reversible; ninguna pérdida de IDs/bindings; vista móvil y desktop coherentes, sin overflow accidental. Prioridad en DSP-03, con casos E2E antes de exportadores.

### 4.3 Constructor de páginas por capas (MVP prioritario)

El editor debe permitir crear una página vacía o partir de una plantilla totalmente editable. Una sección nueva no se limita a campos predeterminados: su contenido puede componerse con cualquier nodo compatible. Menú «Añadir» con búsqueda, categorías, miniaturas y acción «Insertar dentro», «Antes» o «Después» según destino válido; clic/toque y arrastre son alternativas equivalentes. En la presentación, seleccionar la sección o el contenedor y añadir un botón, logo, banner, texto, tabla u otro elemento compatible. Un botón «Nuestros servicios» es una capa independiente: editar etiqueta, destino, tipo de acción, apariencia y estados; cambiarlo por otro contenido no requiere código.

| Categoría | Nodos del catálogo inicial y progresivo | Semántica |
|---|---|---|
| Estructura | Encabezado, navegación, principal, sección, artículo, contenido complementario y pie | header, nav, main, section, article, aside, footer; div solo cuando no haya semántica más adecuada. |
| Identidad | Logo, variante de logotipo, banner/hero, favicon e iconos autorizados | Imagen/texto de marca, enlace a inicio opcional, banner como grupo configurable, no una etiqueta HTML inventada. |
| Contenido | h1–h6, párrafo, enlaces, listas, cita, imagen, figura/leyenda, video autorizado | Jerarquía de títulos, enlaces y medios con nombres y alternativas accesibles. |
| Maquetación | Contenedor bloque, Flexbox y Grid, columnas, separador y secciones | Estructura anidada con restricciones, no coordenadas de pantalla como documento. |
| Interacción | Botones, menús, tarjetas, pestañas, acordeones, galerías, carruseles, diálogos, alertas | Navegación usa enlaces; acciones usan botones. Implementar patrones accesibles antes de habilitar componentes avanzados. |
| Formularios | Formulario, agrupación, label, texto, email, teléfono, fecha, número, textarea, select, radio, checkbox, botón enviar, ayuda/error | form, fieldset/legend, label asociado, controles nativos, tipos y restricciones validados. |
| Tablas | Tabla, caption, thead, tbody, tfoot opcional, tr, th, td; agregar/mover filas, columnas y encabezados con controles especializados | Tabla para datos, nunca para diseño de página. Encabezados asociados, scroll local cuando necesario. |

**Acciones por capa:** seleccionar, editar, renombrar (nombre interno separado de texto público), duplicar, mover dentro/antes/después, agrupar/desagrupar, ocultar/mostrar por dispositivo, bloquear/desbloquear y eliminar. Menú contextual y controles accesibles con nombres. Eliminar una capa simple mediante papelera o tecla cuando no se esté editando texto; mostrar impacto y solicitar confirmación al eliminar un contenedor con hijos, una referencia compartida o bindings. Toda mutación válida queda en historial, con opción de deshacer. No permitir borrar raíz, referencias obligatorias, controles protegidos o partes que rompan un contrato sin resolver primero la dependencia. Eliminación visual no borra archivos originales de medios ni datos externos. Mantener selección/foco en nodo vecino o padre al eliminar. Mostrar ancestros, expandir/colapsar el árbol, estado de bloqueo y visibilidad, búsqueda y selección múltiple compatible.

**Inspector contextual:** Contenido (texto, recurso, destino/acción), Semántica y accesibilidad (tipo, nombre, alt, heading, descripción, relaciones), Distribución (Flexbox/Grid), Apariencia (tokens, fuente, fondo, borde, sombra), Responsive (base/overrides), Estados/efectos, Datos (contratos/mock). Gestionar formulario o tabla mediante edición especializada en panel y lienzo; los hijos admitidos dependen del contrato. No permitir animaciones/estilos que sustituyan estados, validaciones o semántica.

**Flujo:** seleccionar → añadir/reemplazar → previsualizar → confirmar comando → guardar borrador → verificar responsive y accesibilidad → deshacer si necesario. Separar modo edición (seleccionar nodos, no disparar navegación ni envío) de modo vista previa (interacción autorizada con rutas y fixtures, sin envío real). Permitir alternar y simular teclado sin que el editor capture teclas del sitio en preview.

## 5. Sistema visual y perfiles

Los 17 recursos originales quedan trazados en el documento SDPN, no se recrean sus pantallas. DSP aplica sus bases de forma configurable:

- Tokens primitivos: espacio 4/8/12/16/20/24/32/48/64 px, excepciones 6/10 documentadas; escalas de tipo, radios, colores e iconos.
- Tokens semánticos: superficie, texto, texto secundario, borde, primario, texto sobre primario, foco, éxito, advertencia, error, info; gutter, padding y tamaño de controles.
- Tokens por componente: valores heredados y excepciones justificadas.
- Layout: 4, 8 y 12 columnas por rangos SDPN; sidebar 248/64 px y barra 52–56 px como bases, no dimensiones rígidas; margen móvil 16 px, normal 24–32 px.
- Densidades compacta, estándar y cómoda; objetivos táctiles internos de 44–48 px. El contraste y tamaño se comprueban en el contexto de uso.
- Preview: 320, 360, 390, 768, 1024, 1440 px y ancho personalizado; comprobar también valores entre breakpoints y zoom.
- Estados: normal, hover, focus, activo, deshabilitado; carga, vacío, error y éxito cuando corresponda.

**Resolución:** primitivo → semántico → variante del componente → excepción de instancia autorizada. La referencia a un token inexistente o circular es inválida. Permitir variaciones responsive identificadas; cascada base y luego overrides del breakpoint activo. No depender del color como única señal.

| Perfil independiente | Orientación propuesta (no representa los estilos actuales) |
|---|---|
| IntegraStock | ERP, tablas densas, inventario y producción; áreas por categorías, iconos de trabajadores y detalle contextual de estado, siempre sin rediseñar flujo sin autorización. |
| BodegaPro | Gestión industrial; perfil distinto de IntegraStock. |
| Contemar | Preservación estricta de la estructura, rutas y secuencia operativa; nunca reordenar menú automáticamente. |
| Unidad360 | Mobile-first, lectura en terreno, cámara/acciones táctiles simuladas. |
| Linsy | Identidad comercial azul/naranjo y detalles amarillos; Fraunces y Plus Jakarta Sans como preferencias registradas. |
| Piel Serena | Identidad estética, imágenes útiles de servicios y agenda. |
| Vuelvy | Fidelización, variantes Beauty y Gastro propias. |

El Studio no impone una estética común. Las pantallas se modelan por propósito y tarea, con agrupaciones, contenido y jerarquía específicos; revisión humana evita tarjetas redundantes, degradados innecesarios, títulos repetidos, iconos decorativos y patrones repetitivos.

### 5.1 Catálogo evolutivo de temas, librerías y arquitecturas

El usuario podrá buscar y previsualizar una biblioteca, aplicar un tema a un borrador o activar un kit compatible. El catálogo no es un marketplace que instala código automáticamente. Distingue cuatro conceptos:

| Tipo de catálogo | Ejemplos candidatos | Qué incorpora |
|---|---|---|
| Tema | Minimalista profesional, editorial, industrial, comercial, belleza, modo oscuro | Tokens, tipografías, paleta, densidad, bordes, jerarquía y variantes; identidad editable. |
| Librería de estilos | CSS nativo, Bootstrap, Tailwind CSS | Adaptación documentada de grid, utilidades y componentes compatibles. No imponer una librería a todos ni mezclar resets incompatibles. |
| Componentes | Catálogo nativo, componentes React compatibles, Material UI si se justifica | Contratos de variantes, estados, slots, accesibilidad y estilos; versión propia. |
| Kit arquitectónico | HTML estático multipágina, React/TS modular, Vue, Astro, Next.js; otros según necesidad | Reglas de estructura/rutas y adaptador de exportación soportado, no backend automático ni conversión de frameworks. |

La disponibilidad de cualquier nombre de proveedor depende de haber implementado y aprobado su adaptador/kit. Ejemplos: Bootstrap aporta rejilla y componentes; Tailwind aporta utilidades CSS; Material UI aporta componentes React. No afirmar que ya se integraron ni que toda versión es compatible. Evitar dependencias innecesarias según TEC-01; los proyectos existentes mantienen su stack y librerías salvo migración aprobada.

**Contrato del catálogo:** CatalogEntry (id, kind, version, displayName, description, license, provenance, packageRefs, integrityHashes, compatibleFrameworks, supportedComponents, supportedBreakpoints, schemaVersion, adapterId/version, sdpnRuleRefs, validationEvidence, lifecycle). Estado lifecycle: propuesto, en laboratorio, validado, disponible, obsoleto, bloqueado. Tema neutral solo contiene datos y activos permitidos, nunca JS de instalación. Un kit selecciona paquetes/adaptadores compatibles; no instala ni ejecuta instrucciones de archivos importados. Las entradas habilitadas y su versión se fijan por proyecto y revisión. Guardar preview, diferencias y lista de capacidades no soportadas.

**Proceso de alta de una nueva versión/arquitectura/librería:**

1. Registrar necesidad, documentación, licencia, origen verificado, mantenimiento y compatibilidad con stack/TEC/SSC.
2. Implementar adaptador en rama y laboratorio aislados; dependencias mínimas, lockfile, comprobación de vulnerabilidades, secretos, SBOM y procedencia, sin ejecutar paquetes o enlaces aportados por usuarios sin revisión. Recursos locales verificados; no cargar CDN/remotos arbitrarios en preview.
3. Traducir tokens semánticos y layout a la tecnología de destino. Si existe conflicto entre breakpoints, estilos base o componentes, documentar mapeo y evaluar no adoptarla; nunca forzar un tema o un nuevo framework.
4. Probar catálogo y exportación en fixtures representativos: responsive, estados, teclado/lector, contraste, navegación, aislamiento, output reproducible y regresión. El adaptador no se habilita con capacidades obligatorias incompletas.
5. Aprobar entrada/versiones; publicar solo dentro del catálogo DSP con autorización. Notificar actualización disponible, no actualizar proyectos en silencio.
6. Ante cambio de versión, mantener snapshot antiguo e inmutabilidad; clonar a un nuevo borrador, comparar visual y dependencias, validar migración y exportación, permitir revertir. Un proyecto viejo se abre con su versión fijada o indica indisponibilidad; nunca sustituye en segundo plano una versión bloqueada.

Aplicar tema sobre un borrador cambia tokens y componentes compatibles, no contenido, rutas, flujos, roles ni modelos de datos. Mantener la apariencia de la propia marca. La arquitectura del Studio se amplía mediante puertos/adaptadores del núcleo neutral, no modificando cada proyecto ni el backend de las aplicaciones. El catálogo local comienza pequeño: tema configurable nativo y bloques autorizados, después Bootstrap tras DSP-08A; Tailwind/Material UI y nuevos marcos tras su gate. Preferir un único enfoque de estilos por proyecto; combinaciones requieren evidencia explícita.


### 5.2 Inspector de propiedades visuales y paneles de diseño

El panel derecho se adapta al tipo de elemento seleccionado (texto, imagen, botón, sección, tarjeta, formulario, gráfico, navegación). Debe mostrar primero las acciones que la persona necesita: no abrumar con código ni decenas de campos. En escritorio usa pestañas Contenido, Apariencia, Distribución y Estados/efectos; en móvil panel desplegable o pestaña, con lienzo siempre recuperable. Al seleccionar una imagen aparece su panel de imagen; al seleccionar texto, el panel de fuentes. En modo avanzado se muestran valores, unidades, variantes, breakpoints y token/override; ambos modos emplean el mismo documento. Cambiar solo lo seleccionado por defecto, sin modificaciones globales ocultas.

| Panel | Controles iniciales | Opciones avanzadas/expansión |
|---|---|---|
| Tipografía | Selección de familia, búsqueda y preview con texto propio; asignar título, subtítulo, texto, enlace, botón; tamaño, peso, color, alineación | Interlineado, tracking, estilo, decoración, fallbacks, escala responsive, pesos realmente disponibles, alternativas de fuente e importación licenciada. |
| Imágenes | Seleccionar/reemplazar imagen, ancho, alto automático, proporción, ajustar/llenar, encuadre, posición focal, texto alternativo o marcar decorativa | Recorte no destructivo, zoom del encuadre y relación (1:1, 4:3, 16:9, libre segura), variantes responsive, control de calidad/optimización; filtros moderados, capa de contraste. |
| Bordes y esquinas | Recto, redondeado, circular cuando el contenedor es cuadrado, borde visible/oculto, grosor y color | Radio independiente por esquina; lados independientes; estilos sólido, discontinuo y punteado; respetar foco y contraste. |
| Fondos y colores | Paleta de marca, color sólido, imagen, transparente, contraste contextual | Gradientes configurados con pocos stops validados, overlays de contraste, modo oscuro si el perfil lo permite; no usarlos como decoración obligatoria. |
| Sombras y profundidad | Ninguna, sutil, media y elevada; ajustar opacidad | Desplazamiento, desenfoque, expansión y color dentro de rangos; no depender de sombra para identificar estado/foco; no usar múltiples sombras por defecto. |
| Distribución | Padding, margin, gap, ancho, alto mínimo, alineación, grid, columnas y responsive | Spans, min/max, breakpoints con herencia explícita, espacio y tamaño táctil según SDPN. |
| Estados y efectos | Normal, hover, focus-visible, activo, seleccionado, deshabilitado, carga, error y éxito según componente | Variantes, transiciones de color/opacidad/transform, disparadores permitidos, duración, easing, retardo, vista de movimiento reducido y preview de estado. |
| Componentes visuales | Iconos autorizados, botones, badges, tarjetas, separadores y bloques sectoriales, contenido y variantes | Configurar cada contrato sin reemplazar sus acciones o permisos. Iconografía coherente, etiquetas accesibles, no iconos decorativos excesivos. |
| Presets e herencia | Guardar combinación, aplicar a elementos compatibles, copiar estilo, restablecer al tema | Scope explícito instancia/variante/tema, informe de cuántos nodos cambian, overrides por breakpoint y estado; migración a nuevo borrador. |

#### 5.2.1 Gestor de fuentes

- Biblioteca con fuentes seguras/locales, familia, procedencia/licencia, archivos, peso/estilo, cobertura lingüística relevante (incluidos acentos y ñ), estado validado, fallback y recursos realmente disponibles. La familia puede previsualizarse con el contenido del sitio; no prometer todos los pesos de una fuente.
- Permitir cambiar rol global (títulos, párrafos, labels, botones, cifras) o solo elemento seleccionado, con impacto antes de aplicar. Escala y line-height responsivos sin cortar texto; coherencia de jerarquía, zoom y lectura.
- Archivos propios/licenciados WOFF2 preferidos si se autoriza su ingesta, verificar formato, tamaño, procedencia y registro; no descargar desde URLs arbitrarias ni compartir fuentes sin licencia. Mantener fallback y carga que no deje contenido ilegible. Exportar solo recursos permitidos, incluir atribución/licencia según corresponda. Las fuentes de la interfaz del Studio no cambian con las del proyecto.
- Evitar exceso de familias y tamaños; sugerir par tipográfico coherente, no imponer. Avisar contraste, texto que se desborda o falta de variante. El Studio no modifica preferencias del navegador ni tipografía de otras aplicaciones.

#### 5.2.2 Imágenes, bordes y aspecto

Conservar activo original inmutable con hash y referencia. Los cambios de crop, focal point, máscara/corners y encuadre son parámetros no destructivos; el exportador usa CSS o derivado generado y aprobado por formato, no sobrescribe la foto original. Eliminar metadatos sensibles en derivados donde corresponda; validar MIME/píxeles/peso y licencia. Registrar proporción, dimensiones intrínsecas, fallback, alt obligatorio cuando informativa y alt vacío cuando decorativa; no generar contenido ficticio como descripción real sin revisión. Optimizar recursos preservando calidad y proporción, evitar saltos de layout, habilitar carga diferida cuando sea apropiado y no retrasar innecesariamente imagen principal. Exportación conserva originales autorizados solo en editable y los recursos necesarios en frontend. No necesita IA para recortar o aplicar bordes; cualquier futura edición generativa sería opcional y separada.

#### 5.2.3 Movimiento, estados y microinteracciones

Presets discretos de transición de color, borde, opacidad y sombra; entrada con fade o desplazamiento corto cuando aporte contexto; feedback de pulsación o cambio de estado sin simular resultados del backend. Control de duración y curva de aceleración con preset base SDPN 120–200 ms, configurable y justificando excepciones; vista previa por estado (normal/hover/focus/active) y modo sin movimiento. Easing permitido: lineal o presets tipados, curvas numéricas acotadas. Disparadores declarativos: cambio de estado, evento local permitido o entrada visible; no ejecutar JavaScript importado. El hover nunca es la única forma de descubrir contenido o activar acción. El foco debe ser visible incluso durante transiciones; respetar preferencia reduced-motion y evitar parpadeos, movimiento continuo, saltos de contenido, ocultación de datos o distracciones. No usar animación para sustituir seguridad, permiso o mensaje de error. Preservar navegación y orden de lectura. Animaciones más complejas condicionadas a revisión humana, accesibilidad y rendimiento.

#### 5.2.4 Experiencia asistida, aplicación y reversión

1. Seleccionar elemento → ver pestañas pertinentes con controles directos, sliders con valor numérico y entrada accesible, paleta/presets y miniaturas de formas. Previsualizar sin mutar documento para ajustes continuos; confirmar en un comando agrupado coalesciendo el movimiento de slider para deshacer en un paso.
2. Indicar origen: valor del tema, token, variante, breakpoint, estado o excepción local. Restablecer a heredado, comparar antes/después y aplicar estilo a elementos compatibles. No copiar ID, ruta, acción o binding al copiar apariencia. El scope de tema o componente exige confirmación y vista previa de impacto; ningún cambio se propaga a otra aplicación.
3. Sugerencias deterministas de legibilidad, contraste, alineación, escala y coherencia con SDPN, explicadas en español con una corrección opcional que siempre previsualiza; "ajustar al estándar" nunca reescribe contenido/flujo ni aprueba automáticamente. IA opcional posterior no es requisito.
4. El contrato de propiedad declara tipo, unidad y rango, variantes/estados/dispositivos aplicables, tokenRefs, capacidades de exportador y reglas UI; valores se validan en dominio, la UI no acepta CSS/JS arbitrarios. Los efectos o controles no compatibles se identifican y no se anuncian como exportables. El exportador usa valores canónicos y CSS generado de forma segura, conservando el orden de herencia. Los estilos no tienen permisos sobre lógica de negocio.
5. Favoritos y recientes por proyecto, búsqueda de propiedades y ayudas breves; modo experto opcional. Acciones esenciales en un máximo de dos pasos tras selección cuando sea viable, controles táctiles y teclado; no ocultar advertencias ni propiedades esenciales. 

**Criterios de cierre:** abrir proyecto ficticio, seleccionar textos/imágenes/botones; cambiar familias/pesos válidos, radios individuales, borde, focal point/sombra, fondo y transición compatible; comprobar los resultados visuales en varios viewports y estados, restablecer herencia y revertir. Mantener original de imagen, bindings y navegación, sin CDN no autorizado, fuente sin licencia, desbordes, foco invisible ni motion que afecte accesibilidad. Asegurar persistencia de estilos, presets exportables y diagnóstico de propiedades no soportadas.

### 5.3 Diseño de identidad, maquetación y accesibilidad semántica

**Logo, banner e identidad.** Biblioteca de activos por proyecto, con carga de archivos propios/autorizados y validación de MIME, tamaño, dimensiones y licencia. Guardar configuración global de logo principal, variante clara/oscura opcional, favicon, colores de marca y tipos; usar referencias a activos, conservar originales. Insertar logo en cualquier slot compatible, no obligado a estar solo en cabecera; ajustar ancho/máximo, proporción, posición y enlace. Una imagen de logo informativa tiene alt descriptivo de marca; si acompaña texto redundante, gestionar alt/contexto con criterio. Banner como sección editable con fondo (color, imagen o gradiente permitido), imagen, overlay de contraste, títulos, textos, botones o video autorizado, altura según contenido y variantes responsive; no fijar ni bloquear sus capas por defecto. No copiar recursos de otra aplicación al cambiar tema. Ver §5.2 sobre imágenes/fuentes, §9 sobre seguridad.

**Flexbox y CSS Grid reales.** Bloque/flujo normal por defecto; el inspector ofrece Flexbox (dirección, justify, align, wrap, gap, grow/shrink/basis, alineación individual) y Grid (columnas/filas, fracciones, auto-fit/minmax tipado, gaps, alineación y spans). Ancho/alto, min/max, margin/padding, box sizing, overflow y aspecto se validan con unidades permitidas. Breakpoints heredables según SDPN, valores explícitos de base y override; permitir móvil/tablet/escritorio y anchos personalizados. No convertir un diseño en posiciones absolutas para simular maquetación ni invertir arbitrariamente orden visual/DOM. Resizing actualiza propiedades del layout, no solo píxeles del puntero. Generar CSS reproducible mediante el mismo contrato para preview y exportación. Impedir solapamientos accidentales y conservar lectura/foco.

**Formularios desde el lienzo.** Añadir un formulario y sus campos dentro del slot; configurar nombre interno único, label visible asociado, tipo, placeholder opcional (no sustituye label), required, límites, opciones, ayuda, estado disabled/readOnly, mensajes de error comprensibles y botón de envío. Relacionar errores/ayuda con el control. Validación local de ejemplo en preview, sin envío, captura de datos reales ni persistencia de respuestas. Definir contrato declarativo de operación para integración futura; backend real valida de nuevo, aplica permisos, CSRF/antiabuso cuando corresponda, privacidad y retención. No crear envío por el solo hecho de agregar botón. Prevenir formularios anidados y controles sin etiqueta; permitir fieldset/legend en grupos, estado error/success con anuncios apropiados.

**Tablas desde el lienzo.** Diferenciar datos tabulares de mallas de diseño. Configurar caption o nombre contextual; columnas con encabezados, tipos y anchos; filas/celdas estáticas o fixtures; encabezados th y scope pertinente, asociación explícita para estructuras complejas admitidas. Insertar/eliminar/reordenar columnas y filas de forma atómica; conservar relaciones. Merge de celdas solo como capacidad futura tras pruebas estructurales y accesibilidad. Paginación, búsqueda y orden local son opciones declaradas con avisos de disponibilidad; datos remotos solo por contrato. En móvil permitir scroll horizontal localizado con acceso por teclado/lector; nunca cortar contenido ni sustituir nombres de columnas sin alternativa accesible.

**Accesibilidad mínima obligatoria (objetivo SDPN: WCAG 2.2 AA).** Verificar tanto herramienta como páginas construidas: etiquetas y landmarks, jerarquía de encabezados, idioma de documento, título, navegación por teclado, foco visible y retornos de foco, orden de lectura/tabulación, contraste contextual, zoom/reflow, controles táctiles adecuados, texto alternativo, nombres accesibles, mensajes de error comprensibles, estados no solo por color y movimiento reducido. Preferir HTML nativo y ARIA únicamente para completar semántica cuando proceda. No usar tabindex positivo; distinguir enlaces de botones. Controles de auditoría señalan problemas por nodo/ruta, severidad y reparación propuesta, sin prometer certificación automática. Bloquear aprobación ante controles obligatorios aplicables fallidos/pendientes, permitir borradores con hallazgos. Probar con fixtures, teclado, lector de pantalla y zoom, además de pruebas automatizadas parciales.

## 6. Modelo de dominio y contratos

### 6.1 Entidades y agregados

| Objeto | Campos esenciales | Invariante |
|---|---|---|
| Project | id, name, ownerId (cloud), targetId opcional, createdAt, archivedAt | Identidad estable; ningún secreto ni enlace conectado automático. |
| DesignProfile | id, projectId, identity, density, tokenSet, responsiveRules, screenSpecs, componentOverrides | Pertenece a un proyecto; usa SDPN y esquema versionados. |
| TokenSet | primitive, semantic, component | Nombres permitidos, tipos/rangos, dependencias sin ciclos. |
| ScreenSpec | id, type, title, routeLabel, rootNode, sampleFixtureId, protectedFlowRefs, pageMetadata, bindingRefs | Ruta/slug declarativo seguro, no código importado ejecutable; enlaces validados. |
| TechnologyDecision | targetKind, frontend, backendMode, backendStack opcional, targetAdapter, rationale, constraints | La elección no cambia el render neutral; no exige backend ni implica que el adaptador exista. |
| SiteSpec | entryScreenId, pages, navigation, sharedRegions, assetRefs | Varias páginas con IDs estables, enlaces internos válidos, títulos/metadatos y regiones compartidas. |
| BindingSpec | id, screenId, nodeId, fieldOrEvent, operationId, stateMapping | Solo referencia contratos conocidos; sin JS, credenciales, URL arbitraria ni acceso directo a BD. |
| OperationContract | id, purpose, queryOrMutation, inputs, outputs, errors, permissionsRequired, pagination, validation, sourceMode | Contrato sin lógica ejecutable: mock, no conectado, mapeado para integración; exige confirmación del backend real. |
| IntegrationMapping | operationId, destinationRef, apiContractVersion, fieldMap, targetCommit, status, testsRef | Mapeo pendiente por defecto; identifica interfaz real tras auditoría autorizada; sin secretos ni token. |
| LayoutNode | id, type, props, layoutByBreakpoint, children, tokenRefs, locks, minContentConstraints | ID único por pantalla, catálogo permitido, árbol sin ciclos ni hijos ambiguos; preservar IDs y bindings al mover. |
| CatalogEntry / ThemeProfile | id, kind, version, capabilities, provenance, license, compatibility, evidence, tokenOverrides | Entrada verificada, seleccionable solo tras aprobación; tema no ejecutable. |
| CatalogSelection | themeId/version, kitId/version, dependencyRefs, adapterVersion | Fijada en revisión; cambios son nuevo borrador, sin actualización automática. |
| SourceImport | id, projectId, originalHash, sourceFiles, parserVersion, mappings, unsupportedFindings, editMode | Fuente inmutable, sin ejecución; edición solo partes compatibles y trazables. |
| ComponentSpec | type, propSchema, slots, variants, states, accessibilityContract | Registro local confiable; versión fija. |
| VisualStyleSpec | typography, fill, border, radius, shadow, mediaFit, layoutStyle, transition, stateOverrides, breakpointOverrides, tokenRefs | Propiedades tipadas permitidas, nunca CSS/JS arbitrario; unidad/rango y alcance declarados. |
| FontAsset | id, family, faces, weights, styles, format, localeCoverage, fallbackRefs, license, provenance, hash | Recurso verificado/licenciado, selección por proyecto y fallback; sin descargas arbitrarias. |
| MediaAsset / ImagePresentation | originalRef, derivativeRefs, intrinsicSize, crop, focalPoint, fit, aspectRatio, alt, decorative | Original inmutable, derivados aprobados, IDs de proyecto, aspect ratio y accesibilidad validados. |
| StylePreset | id, version, label, applicableTypes, style, tokenRefs, origin | Copia solo apariencia, no acciones, rutas o contratos; tema/preset versionado. |
| MotionSpec | stateTrigger, propertySet, durationMs, easing, delayMs, reducedMotionBehavior | Solo estados/eventos/propiedades permitidos; movimiento reducido y foco visible, no código ejecutable. |
| ReferenceAsset | id, projectId, mime, bytesRef, attribution, notes, hash | Archivo admitido, límites de peso/píxeles, sin metadatos sensibles ni ejecución. |
| Revision | id, projectId, parentRevisionId, schemaVersion, standardVersion, document, digest, createdAt, actor, status derivado | Snapshot inmutable. Documento y digest no cambian después de sellar. |
| ValidationFinding | id, ruleId, scopeRef, result, severity, message, evidenceRef, engineVersion, revisionDigest | Evidencia corresponde exactamente a la revisión validada. |
| Approval | id, revisionId, digest, reviewer, approvedAt, decision, exceptionRefs | Solo revisión sellada; no modifica snapshot ni transfiere autorización. |
| ExportRecord | id, revisionId, digest, packageHash, exportedAt, kind, adapterId, adapterVersion, outputStatus | Paquete trazable; diferenciación de editable, especificación, código de muestra y candidato. No implica implementación ni deploy. |
| AuditEvent | eventId, projectId, revisionId opcional, actor, action, outcome, at | No registra secretos ni documento completo por defecto. |

### 6.2 Estructura del documento portable

```ts
type DesignDocument = {
  schemaVersion: string;
  standardVersion: "SDPN-1.0";
  project: { id: string; name: string; identity: string; density: "compact" | "standard" | "comfortable" };
  technology: TechnologyDecision;
  catalog: CatalogSelection;
  sourceImport?: SourceImportRef;
  site: SiteSpec;
  tokens: TokenSet;
  responsive: ResponsiveRule[];
  screens: ScreenSpec[];
  bindings: BindingSpec[];
  operations: OperationContract[];
  componentOverrides: ComponentOverride[];
  stylePresets: StylePreset[];
  fontAssets: FontAssetRef[];
  mediaAssets: MediaAssetRef[];
  exceptions: DesignException[];
  rules: {
    preserveExistingNavigation: true;
    preserveBusinessFlow: true;
    preservePermissions: true;
    applyToTargetAutomatically: false;
    requireHumanApproval: true;
    allowArbitraryExecutableImports: false;
  };
};
```

Los tipos referenciados se definen en el dominio y se reflejan en un JSON Schema validado en tiempo de ejecución. El objeto anterior es una especificación conceptual, no un archivo TypeScript listo para compilar. El perfil de ejemplo SDPN existente usa `schemaVersion: 0.1.0`, nombres como `screenSpecs` y solo algunas propiedades: se requiere una migración explícita y probada antes de convertirlo a un contrato estable. No perder los datos reconocidos ni aprobar silenciosamente.

### 6.3 Comandos de edición

```text
UpdateToken | UpdateNodeProps | InsertNode | MoveNode | RemoveNode
UpdateBreakpoint | SetComponentOverride | AddException | AddReference
AddScreen | UpdateNavigation | SetTechnology | DeclareOperation | BindElement
ResizeNode | AlignNodes | GroupNodes | SplitColumns | DuplicateNode | LockRegion
SetBreakpointOverride | ResetBreakpointOverride | SelectTheme | SelectKit
SetVisualStyle | ResetStyleToInherited | ApplyStylePreset | SaveStylePreset
AssignFontRole | SetImagePresentation | SetMotionSpec | SetStateOverride
```

Cada comando recibe contexto de proyecto y pantalla, valida precondiciones, retorna nuevo estado o error y genera una acción inversa o snapshot para deshacer/rehacer. El arrastre, el clic en destino o mover con teclado emiten el mismo comando MoveNode; nunca modifican directamente el DOM persistido. Cada operación de composición y catálogo es reversible y valida expectedDraftVersion. Reordenar una pantalla simulada no autoriza cambiar la navegación real. No permitir duplicar IDs; regenerar IDs al duplicar proyecto/pantalla y remapear referencias.

### 6.4 Contrato de árbol JSON (AST) y operaciones del constructor

Se amplía LayoutNode existente, sin crear un segundo árbol paralelo. El núcleo independiente del framework declara unión discriminada por type, esquema y versión, props específicas, semanticTag permitida por contrato, children ordenados y slots, styles tipados, responsiveOverrides, stateOverrides, a11y, assetRefs, bindingRefs y locks. El tipo TS estricto se acompaña de validación en runtime del documento, migraciones de schemaVersion, profundidad/tamaño/cantidad, IDs y relaciones. No se acepta cualquier etiqueta/atributo HTML por texto libre. Ejemplo conceptual de una sección de presentación (fragmento, no documento completo validado):

```json
{
  "id": "hero-01",
  "type": "section",
  "semanticTag": "section",
  "props": {"label": "Presentación"},
  "layout": {"display": "flex", "direction": "column", "gapToken": "space.4"},
  "styles": {"backgroundToken": "color.surface", "paddingToken": "space.8"},
  "children": [
    {"id": "logo-01", "type": "image", "props": {"assetId": "logo-brand", "alt": "Nombre de la empresa"}, "children": []},
    {"id": "title-01", "type": "heading", "props": {"level": 1, "text": "Bienvenidos"}, "children": []},
    {"id": "cta-01", "type": "link", "props": {"text": "Nuestros servicios", "target": {"kind": "internalAnchor", "nodeId": "services"}}, "children": []}
  ]
}
```

Renderizar un enlace a una sección como enlace estilizado, no botón sin navegación. El catálogo valida si un padre puede alojar al hijo, su número, posición, roles y relación de referencias. Añadir nodos CTA, logo y banner no exige incorporarlos al esquema como HTML libre; los presets expanden a elementos estructurados. Un recurso compartido se guarda una sola vez y sus usos son referencias. El texto enriquecido usa un subconjunto de estructura permitido, por ejemplo texto, énfasis y enlaces validados; no HTML arbitrario.

Comandos adicionales: SetLayerLabel, SetLayerVisibility, RemoveSubtree, UngroupNodes, ReplaceNode, SetSemanticProps, SetLayoutMode, SetFlex/GridProperties, InsertFormField, UpdateFieldValidation, RemoveFormField, Insert/Remove/ReorderTableRow/Column, SetCellValue y SetBrandAsset. Son nombres conceptuales; las implementaciones reutilizarán comandos generales cuando no haya regla adicional, y compuestos atómicos si hay dependencias. Mantener ID al editar; reemplazar o eliminar inspecciona enlaces, hijos, bindings, referencias a activos, slots y bloqueos; reparar explícitamente las referencias o rechazar. Undo/redo debe devolver un estado íntegro, preservar vínculos y revertir acciones agrupadas, incluso eliminación de contenedor. No borrar el activo original al retirar su último uso sin flujo separado de gestión de biblioteca. Marcar borrador como sucio y guardar por revisión; sincronizar estado de UI tras acciones reversibles.

## 7. Flujo y estados

```mermaid
flowchart LR
    N[Proyecto] --> B[Borrador editable]
    B --> S[Sellar snapshot]
    S --> R[Revisión SDPN]
    R -->|hallazgo bloqueante| B
    R -->|controles y evidencia| P[Pendiente de aprobación]
    P -->|rechazo / corrección| B
    P -->|aprobación explícita| A[Revisión aprobada]
    A --> E[Exportación aprobada]
    A -->|nuevo cambio| B
```

- El borrador mutable se guarda automáticamente y puede tener historial limitado en memoria. El snapshot es inmutable, con digest de contenido canónico versionado calculado mediante SHA-256.
- La revisión, decisión y revocación se registran aparte; aprobar no edita el snapshot.
- Estados de control: aprobado, parcial, pendiente, fallido, no aplica (justificación). Un obligatorio aplicable pendiente/fallido/parcial bloquea aprobación. Toda excepción necesita justificación y autorización independiente conforme al Stack.
- La edición posterior a cualquier snapshot crea un nuevo borrador; no hereda aprobación.
- La aprobación local es un registro de intención en ese dispositivo, no una identidad autenticada ni firma digital. La futura fase cloud requiere usuario autorizado y evidencia persistente.
- El paquete puede exportarse como borrador marcado, pero no se presenta como listo para implementación. Las acciones posteriores de integración y publicación requieren autorización.

## 8. Persistencia y evolución a cloud

### 8.1 MVP local

Adaptador IndexedDB con stores: projects, drafts, revisions, validationRuns, findings, reviewDecisions, exports, assets, settings. Claves compuestas por projectId donde conviene. Guardar borrador y metadatos de revisión en transacciones. Migraciones IndexedDB versionadas, respaldar/exportar previo a cambios destructivos, manejar cuota agotada y error de autosave visiblemente. Usar control de revisión de borrador para detectar edición simultánea en pestañas: ofrecer recargar, conservar copia o resolver conflicto; no sobrescribir en silencio.

El respaldo portable incluye el sitio completo (pantallas, navegaciones, regiones compartidas, contenido, configuraciones, contratos, activos utilizados y hashes), documentos, snapshots, decisiones y referencias permitidas; restaurar hacia proyecto nuevo por defecto, validar hashes y versión. Autoguardado visible y último guardado manual; exportación de respaldo .zip para descargar y guardar fuera del navegador. El proyecto puede volver a abrirse en el Studio desde este paquete editable, no desde código modificado arbitrariamente. Las exportaciones se registran por revisión y tecnología sin duplicar binarios innecesariamente. El MVP no garantiza recuperación si se pierde el navegador o su almacenamiento, ni ofrece sincronización entre dispositivos.

### 8.2 Backend opcional

En fase autorizada, Postgres privado con tablas:

| Tabla | Claves / relación |
|---|---|
| projects | id PK, owner_id, archived_at |
| project_members | project_id + user_id PK, role; FK |
| project_drafts | project_id PK, document jsonb, lock_version, updated_by |
| project_revisions | id PK, project_id FK, parent_id validado en mismo proyecto, content jsonb, digest |
| validation_runs / findings | run_id y revision_id FK, digest; resultados por regla |
| review_decisions | id, revision_id FK, reviewer_id, digest, outcome, created_at |
| reference_assets | id, project_id, private_object_key, mime, hash |
| export_records | id, revision_id FK, package_hash, kind |
| audit_events | id, project_id, actor_id, action, outcome, created_at |

Usar FK compuestas donde se necesite impedir referencias cruzadas entre proyectos (incluidos padres de revisiones, hallazgos y adjuntos); revisar índices por project_id, revision_id, fecha. Snapshots sellados y eventos relevantes no tienen UPDATE/DELETE ordinario. Borradores con actualización optimista por lock_version; una transacción comprueba versión esperada, permisos y cambios atómicos. La decisión de aprobación verifica digest, última validación pertinente y permisos en servidor. Clave de idempotencia para operaciones de creación/sellado/aprobación; manejo explícito de conflicto 409 o equivalente.

Storage privado segmentado por proyecto, políticas coherentes con la tabla de activos, enlaces temporales y revocación. Autenticación y sesiones en servidor donde corresponda; la clave privilegiada nunca se incluye en el frontend. No se aprovisiona Supabase ni Neon en esta fase de documentación.

## 9. Seguridad, privacidad y permisos

### Roles futuros

| Acción | Propietaria/Admin | Diseñador | Revisor | Lector |
|---|---|---|---|---|
| Administrar miembros/proyecto | Sí, MFA AAL2 | No | No | No |
| Editar borrador y referencias | Sí | Sí | No | No |
| Consultar preview y evidencia | Sí | Sí | Sí | Sí, según acceso |
| Registrar revisión/aprobación | Sí, AAL2 | No | Sí, AAL2, si delegado | No |
| Exportar paquete aprobado | Sí | Según permiso delegado | Según permiso delegado | No |
| Revocar aprobación / archivar | Sí, AAL2 | No | Según política de revocación | No |

Norma conserva aprobación final por defecto. Permisos exactos de delegación y separación de funciones se formalizan antes de habilitar equipo. Ningún rol del Studio concede acceso a una aplicación destino.

### Controles de seguridad

- RLS o autorización equivalente para cada operación y proyecto, incluidas Storage, exportación, referencias indirectas y RPC. Denegar por defecto; probar acceso cruzado, manipulación de IDs, usuarios no asignados y elevación de privilegios.
- MFA TOTP/AAL2 para administración, aprobación, revocación y operaciones sensibles en cloud. El modo local no simula MFA.
- Importación JSON con esquema estricto, tipos y rangos, tamaño, profundidad, cantidad de nodos, rechazo de propiedades peligrosas, ciclos, claves duplicadas y versiones incompatibles. No ejecutar scripts ni permitir HTML/CSS de entrada. Sanitizar textos; renderizar por escape. Valores CSS construidos exclusivamente desde propiedades/valores permitidos.
- Imágenes de fuentes propias/autorizadas y formatos raster admitidos; verificar MIME real y dimensiones, rechazar SVG/HTML activos, eliminar metadatos sensibles cuando proceda y limitar recursos. Referencias remotas no se cargan automáticamente.
- Preview aislada de datos reales y credenciales. Usar renderer controlado y host con política de contenidos restrictiva; si iframe, sandbox y mensajería tipada, origen validado, sin combinación peligrosa de capacidades. Nunca ejecutar contenido de proyectos importados.
- Logs mínimos: actor, acción, proyecto, resultado y correlación; no tokens, credenciales ni payloads sensibles. Protección de secretos y consentimiento para sincronizar referencias.
- SSC obligatorio: inventario de paquetes y licencias, lockfile, revisión de dependencias y extensiones, escaneo de vulnerabilidades y secretos, SBOM, CI con mínimo privilegio y referencias inmutables verificadas. Sin descarga/ejecución de código desde documentos.
- Recuperación: exportación local probada, y en cloud respaldo, restauración ensayada, retención y borrado aprobados; definir RPO/RTO antes de liberar el backend. Eliminar/archivar no debe destruir snapshots de auditoría sin política autorizada.

## 10. Estructura propuesta del repositorio

Proyecto independiente `design-studio-pro`; nombre de repositorio sujeto a aprobación, no creado por este documento.

```text
design-studio-pro/
├── docs/
│   ├── arquitectura.md
│   ├── decisiones/                 # ADR y cambios de alcance
│   ├── sdpn/                       # controles, criterios y evidencia
│   ├── seguridad/
│   └── operacion/
├── src/
│   ├── app/                        # composición, router, shell y dependencias
│   ├── domain/
│   │   ├── projects/
│   │   ├── tokens/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── technology/
│   │   ├── catalog/
│   │   ├── composition/
│   │   ├── visual-styles/
│   │   ├── assets/
│   │   ├── contracts/
│   │   ├── revisions/
│   │   └── review/
│   ├── application/
│   │   ├── use-cases/
│   │   ├── ports/
│   │   └── policies/
│   ├── features/
│   │   ├── projects/
│   │   ├── references/
│   │   ├── token-editor/
│   │   ├── visual-editor/           # select, move, drop, resize, keyboard
│   │   │   ├── canvas/              # host/iframe, guías, selección y mediciones
│   │   │   ├── layers/              # árbol de nodos y acciones contextuales
│   │   │   ├── panels/              # catálogo de elementos y herramientas
│   │   │   ├── dnd/                 # adaptador drag/click/teclado
│   │   │   └── store/               # selección, viewport y sesión; no segunda BD
│   │   ├── forms/                   # constructor de campos semánticos
│   │   ├── tables/                  # constructor de estructura tabular
│   │   ├── brand-assets/            # biblioteca de logo/banner/favicon
│   │   ├── catalog/                 # temas, librerías, kits y versiones
│   │   ├── code-import/             # fase posterior HTML/CSS
│   │   ├── inspector/               # propiedades contextuales y scope
│   │   ├── typography/
│   │   ├── media-editor/
│   │   ├── style-presets/
│   │   ├── motion-editor/
│   │   ├── templates/
│   │   ├── technology-selector/
│   │   ├── functional-bindings/
│   │   ├── responsive/
│   │   ├── audit/
│   │   ├── history/
│   │   └── export/
│   ├── renderer/
│   │   ├── registry/
│   │   ├── layout/
│   │   ├── components/
│   │   ├── semantics/               # mapeo de nodos a HTML permitido
│   │   └── fixtures/
│   ├── infrastructure/
│   │   ├── persistence/
│   │   │   └── indexeddb/
│   │   ├── serialization/
│   │   ├── importers/               # parser y adaptadores compatibles
│   │   ├── catalog-adapters/        # entrada versionada, sin plugins arbitrarios
│   │   ├── exports/
│   │   │   ├── portable/
│   │   │   ├── html-css-js/
│   │   │   └── react-ts/          # solo tras gate del adaptador
│   │   ├── mock-data/
│   │   └── preview-measurement/
│   └── shared/
│       ├── ui/                     # UI del Studio, no la de proyectos destino
│       ├── styles/
│       └── errors/
├── schemas/                        # contratos JSON y migraciones versionadas
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── security/
│   └── visual/
├── public/                         # recursos autorizados
├── .github/workflows/
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── .env.example                   # solo nombres de variables, sin secretos
```

La fase cloud añade `infrastructure/persistence/remote/`, adaptadores de API y migraciones del proveedor elegido. Se empieza por los módulos necesarios del MVP, evitando carpetas vacías y abstracciones sin uso. Interfaces públicas por módulo; impedir ciclos y dependencias de dominio hacia infraestructura. Documentación y comentarios en español. Identificadores técnicos consistentes.

### 10.1 Selección del stack y límites del motor/editor

Mantener la arquitectura modular existente (domain/application/features/renderer/infrastructure/shared). Equivalencia con la propuesta de Norma: core/schema → domain + schemas; core/renderer → renderer; core/code-generator → infrastructure/exports; editor/canvas y panels/dnd → features/visual-editor; editor/history → features/history con comandos de dominio; store → estado de sesión del editor. Las carpetas adicionales se crean solo cuando la funcionalidad se implementa. No duplicar una estructura core/editor paralela ni mezclar código de otras apps.

| Área | Candidato principal | Alternativas y criterio |
|---|---|---|
| Editor | React + Vite + TypeScript strict | Next.js App Router para un publicador futuro que requiera SSR/ISR y SEO o una ruta de publicación integrada justificada; no migrar por defecto. |
| UI del editor | Tailwind CSS y componentes Radix UI/shadcn/ui | Envolver en shared/ui; estilos del editor independientes del documento visual; verificar teclado, foco y accesibilidad real. |
| Documento | AST/JSON Schema + comandos y validadores puros | Dominio no importa React ni SDKs; JSON validado y revisiones versionadas; adaptadores de exportación. |
| Estado | Zustand candidato, selectores estrechos y suscripciones por nodo | Jotai alternativa; no almacenar todo el DOM, ni hacer persistencia directa en paneles. |
| Historial | Patrón Command, snapshots/deltas según tamaño, coalescencia y límite | Zundo candidato evaluable; undo/redo no sustituye el historial durable/approval. |
| Interacción | dnd-kit candidato | Pragmatic Drag and Drop alternativa, con modo seleccionar/colocar accesible; probar anidación, toque y teclado. |
| Texto | Editor simple inicial, TipTap candidato para edición rica | Lexical alternativa; editor enriquecido limitado a subárbol de texto, no autoridad del documento total. |
| Estilos y código | CSS variables/tokens y generador de stylesheet validado | Clases estables y CSS nativo; adaptador Tailwind solo si se implementa la extracción/compilación compatible. |
| Persistencia | IndexedDB local-first, exportación portable | Cloud opcional preaprobado para sincronización, almacenamiento y permisos, no obligatorio para diseños. |
| IA | Adaptador de propuestas estructuradas, Vercel AI SDK candidato | Modelo/proveedor sujeto a decisión explícita, presupuesto y minimización de datos. |
| Colaboración | Yjs (CRDT) candidato posterior | Evaluar Liveblocks/PartyKit y alternativas de transporte; no instalar ni contratar antes de necesidad, amenaza, costes, concurrencia, backup y política de acceso. |

**Aislamiento del lienzo (iframe).** Renderizador de confianza dentro de iframe con sandbox restrictivo, política CSP, sin acceso al almacenamiento/credenciales del host, sin navegación del host, popups ni envío de formularios reales. No combinar capacidades peligrosas en un frame del mismo origen. Si requiere script para selección y medición, únicamente puente propio de confianza; preferir origen separado o sandbox opaco y un canal de mensajería estrictamente validado según el modelo de origen (validar source/canal, handshake y nonce de sesión, schema y revisión; no confiar en mensajes de documentos). El host decide comandos, selección y guardado; el frame reporta intención/medidas y recibe documento validado. No ejecutar scripts, eventos HTML ni CSS arbitrario del usuario, ni cargar recursos/URLs no autorizados. Evitar acceso directo host↔DOM como arquitectura; enviar solo IDs y medidas necesarios, no claves. Probar iframe con anchos reales, DPR y zoom, tamaño intermedio, selección, foco, teclado, eventos adversariales y que los estilos no escapen. Vista limpia no ejecuta código importado ni operaciones reales.

**Flujo de estado:** comando de dominio → validación de invariantes → nuevo documento → historial inverso/delta → actualización de selección/suscripciones → guardado durable → render. Los arrastres/resize usan estado transitorio, confirmación y una entrada del historial; no guardar cada movimiento de puntero. Coalescer edición de texto sin perder cambios, mantener undo/redo por proyecto/sesión, limpiar redo tras nueva mutación, restaurar selección coherente y recuperar tras error de guardado. Sellar revisión durable separada del historial efímero. Evitar actualizaciones de árbol completo innecesarias; medir con fixtures de tamaños definidos y no afirmar rendimiento sin prueba.

**IA y colaboración (posteriores).** IA recibe solo contexto permitido y datos ficticios/mínimos; devuelve propuesta estructurada conforme a schema/version, no código ejecutable ni instrucciones directas a infraestructura. Validar tamaño, catálogo, semántica, permisos, integridad y referencias; mostrar diff, aceptar/rechazar y ejecutar comandos normales si Norma lo aprueba. Registrar origen/propuesta, modelo, revisión, consumo y coste; sin publicación automática. La colaboración en vivo requerirá autorización por proyecto/rol, control de versiones, registro de acciones, identidad de participantes, gestión de presencia y desconexión, conflictos, validación de invariantes tras merge, undo local sin revertir acciones ajenas y restauración; no añadir red ni servicio de terceros al MVP. No asumir que CRDT resuelve restricciones semánticas por sí solo.

## 11. Motor de validación SDPN

La automatización emite hallazgos, pero no certifica automáticamente WCAG 2.2 AA ni reemplaza revisión humana.

| Controles | Comprobaciones propuestas | Evidencia |
|---|---|---|
| UI-01, UI-02, UI-14, UI-15 | Layout válido, grid, dimensiones, escalas, tokens inexistentes, herencia y excepciones | Validación del documento + medidas de DOM + revisión |
| UI-03, UI-04, UI-07 | Legibilidad, contraste texto/fondo y controles, foco, teclado, etiquetas, zoom y lector de pantalla | Pruebas automáticas parciales + pruebas manuales |
| UI-05, UI-08, UI-18 | Registro de componentes, variantes y estados, movimiento reducido | Fixtures, pruebas de interacción |
| UI-06, UI-09, UI-19, UI-21 | Responsive, densidad, blancos, tamaños táctiles, overflow global/local | Capturas, medidas, pruebas a anchos variados y dispositivos |
| UI-10, UI-11, UI-22 | Consistencia de identidad, regresión visual y carga visual | Comparación de capturas del mismo perfil + revisión humana |
| UI-12, UI-20 | Versión, documentación, aprobación de revisión y hash | Metadatos de snapshot, decisiones y manifiesto |
| UI-13 | Preservación de menús, rutas, permisos y flujos | Comparación de contrato protegido; pruebas reales solo en destino autorizado |
| UI-16, UI-17 | KPI, unidades, periodo, leyenda, alertas, filtros, prioridades y lectura | Fixtures + pruebas semánticas e interactivas |

UI-13 se conserva como pendiente de verificación de integración para una aplicación existente cuando no se ha inspeccionado su flujo autorizado; el diseño puede aprobarse únicamente como propuesta visual independiente claramente acotada, sin afirmar esa preservación verificada ni habilitar implementación. Para aprobar un paquete apto para integración, resolver los controles obligatorios pertinentes, incluido UI-13.

## 12. Guardado, exportación e integración con backend

### 12.1 Dos productos complementarios

**Guardar proyecto editable** conserva el documento neutral, todas las páginas, contenido, componentes, tokens, navegación, ajustes responsive, estados, imágenes autorizadas, contratos y versiones. Autoguardado local más guardado manual, snapshots y respaldo portable que se puede reimportar. No confundir con exportación de código. Al abrir uno aprobado y editarlo se crea un borrador nuevo.

**Exportar frontend** produce archivos fuente según una tecnología seleccionada y sus capacidades implementadas, vinculados al ID/digest de la revisión. Un proyecto estático puede exportarse como sitio navegable sin backend si no tiene operaciones remotas; una pantalla de gestión con datos ficticios se exporta como candidato o maqueta conectable, no como aplicación funcional certificada. Exportaciones para otros frameworks inexistentes se bloquean con diagnóstico y alternativa de especificación neutral; no entregar código incompleto como terminado.

El código generado se versiona después en el repositorio destino. No se garantiza una conversión bidireccional entre código modificado manualmente y modelo visual. Si el repositorio contiene cambios posteriores, se compara base, exportación nueva y cambios de destino antes de aplicar un parche revisado; jamás sobreescribir automáticamente archivos, rutas o lógica existentes.

### 12.2 Contrato de exportador

```text
DesignDocument sellado + TechnologyDecision + versión del catálogo
  → validar esquema y capacidades de adapter
  → normalizar representación intermedia (páginas, nodos, tokens, bindings)
  → build frontend (archivos permitidos y recursos)
  → verificar referencias, hashes, estados y manifest
  → pruebas aisladas de código y vista
  → paquete versionado + diagnóstico
```

Interfaz conceptual: `ExportAdapter { id; version; supportedCapabilities; validate(document); generate(document, options); }`. La generación es reproducible; no ejecuta código arbitrario importado. El soporte se declara por componente, variante, estado, diseño responsive, acción y destino. Valores CSS y contenido se escapan; archivos y rutas se validan para impedir path traversal; no pueden incluir credenciales, scripts de usuarios ni dependencias remotas no autorizadas. Solo las plantillas confiables del generador pueden producir JS/TS conocido. No se marca como completa una página con componentes no soportados o acciones no conectadas.

| Adaptador | Alcance inicial | Entregable |
|---|---|---|
| Portable neutral (MVP) | Preservar modelo, activos, revisión, tokens, contratos e informes | ZIP reimportable, JSON, CSS, Markdown |
| HTML/CSS/JS (primer adaptador funcional) | Páginas informativas con navegación, estructura, estilos responsive, acciones locales permitidas; formularios remotos solo con contrato pendiente | HTML semántico por página, CSS compartido, JS local opcional, activos y README; sin dependencia React |
| React/TypeScript (siguiente adaptador prioritario) | Pantallas y componentes acotados, props, estilos, estados y contratos; reutilización supervisada de componentes del destino | TSX, CSS, tipos, mock y especificación de integraciones; sin API inventada |
| Astro, Vue, Next.js, WordPress y otros | Futuro según necesidades y matriz de compatibilidad | Solo después de implementar y probar adaptador; de lo contrario especificación neutral |
| Backend (no es un conversor de diseño visual) | Contratos, necesidades de endpoints/datos, casos de uso y propuesta técnica | Contratos y guía para implementación/integración supervisada, no servicio productivo automático |

### 12.3 Estructura de paquetes de ejemplo

Proyecto editable (un ZIP descargable, independiente del código):

```text
proyecto-editable_<project>_<revision>/
├── manifest.json           # schema, SDPN, proyecto, revisión, digest, hashes
├── design-profile.json     # fuente neutral, páginas, tokens y contratos
├── assets/                 # imágenes y recursos autorizados
├── history/                # snapshots incluidos y decisiones
├── validation-report.md
└── README.md               # importación, restauración y limitaciones
```

Frontend estático (solo adaptador HTML/CSS/JS soportado):

```text
frontend-html_<project>_<revision>/
├── index.html
├── servicios/
│   └── index.html
├── assets/
├── css/
│   ├── tokens.css
│   └── styles.css
├── js/                     # opcional: interacciones locales y seguras
│   └── main.js
├── manifest.json
└── README.md
```

Candidato frontend React/TS para una aplicación (fase posterior):

```text
frontend-react_<project>_<revision>/
├── src/
│   ├── screens/             # pantallas generadas
│   ├── components/          # componentes visuales
│   ├── styles/              # tokens.css y estilos acotados
│   └── contracts/           # interfaces, fixtures mock y puertos
├── integration/
│   ├── operation-contracts.json
│   ├── integration-map.md   # rutas, operaciones, permisos y pendientes
│   └── changes.md
├── assets/
├── manifest.json
├── validation-report.md
├── review.json
└── README.md
```

Todos los paquetes leen la revisión sellada, contienen identificador y versión del adaptador, huella del documento, catálogo, hashes, tecnología, alcance, diagnóstico de capacidades y estado de validación. Un frontend que requiera backend se etiqueta "mock / pendiente de integración" hasta que se verifiquen conexiones y permisos en destino. Un paquete de código fuente exportado no es un ZIP ejecutable universal ni un instalador de backend. La exportación local no equivale a firma de autoridad.

### 12.4 Puente entre frontend y backend

El frontend muestra información, captura entradas y ejecuta interacciones. El backend (si es necesario) implementa autenticar, autorizar, consultar y guardar datos, aplicar reglas, transacciones y auditoría. El contrato define la comunicación; se mantiene independiente del diseño y del lenguaje específico del servidor.

Ejemplo ficticio: pantalla de órdenes de compra de un ERP. La tabla se vincula a una operación lógica `listarOrdenes`; el formulario "Crear orden" a `crearOrden`. Se declaran:

| Contrato | Definición de ejemplo |
|---|---|
| Operación | listarOrdenes (consulta) / crearOrden (mutación) |
| Entrada | Filtros/paginación; datos obligatorios del formulario según reglas autorizadas |
| Salida | Datos tipados, resultado y códigos de error; sin inventar rutas/api reales |
| Estados visuales | Cargando, vacío, error, éxito, sin permiso |
| Validación | Formato y feedback en frontend; validación autoritativa en servidor, integridad y concurrencia |
| Autorización | Roles y alcance por empresa según backend real; no basta ocultar botones |
| Fuente del Studio | Fixture ficticio: nada se guarda en la base real |
| Fuente de destino | Servicio/API existente, confirmado y probado tras autorización |

Al implementar el adaptador de integración se inspeccionan los servicios, modelos y APIs autorizados; se mapean operaciones y campos, se prueba versión del contrato y se usan las credenciales/configuración del destino por mecanismos seguros, no dentro del ZIP ni del diseño. Para una mutación no disponible, se conserva como pendiente; no simular éxito ni hacer escrituras por fuera del flujo. Se verifican respuestas, errores, idempotencia cuando corresponda, roles, MFA/AAL2, aislamiento multiempresa, RLS o equivalente y transacciones. En el Studio se prueba exclusivamente con mocks o fixtures. Los secretos nunca entran al frontend.

### 12.5 Tres caminos según el proyecto

| Camino | Qué se guarda / entrega | Cómo se integra |
|---|---|---|
| Sitio informativo nuevo | Proyecto editable + HTML/CSS/JS y recursos | Si no necesita servidor, se valida como frontend autónomo y se aloja cuando Norma autorice. No inventar BD. |
| App existente, ej. IntegraStock | Proyecto editable + paquete frontend compatible o especificación + mapa de contratos | Lectura previa de repo/API, mantener backend y lógica, adaptar los componentes a su framework y vincular servicios existentes en rama autorizada; preservar rutas, orden, permisos y flujo. |
| App nueva con reservas, cuentas o gestión de datos | Proyecto editable + frontend candidato + contratos y requerimientos backend | Diseñar backend/bd según necesidad y aprobación, implementar API, autenticación, autorizaciones, validaciones, persistencia y pruebas en laboratorio; cambiar mocks por datos del entorno permitido. |

### 12.6 Flujo de liberación y control de cambios

1. Elegir proyecto y tecnología destino, definir páginas, contenido, comportamiento local y necesidades de datos.
2. Crear diseño con fixtures, revisar responsive, accesibilidad, estados y flujos; guardar y sellar una versión.
3. Aprobar como diseño visual; seleccionar exportación neutral o código soportado y verificar ZIP/manifiesto. No tratar aprobación visual como autorización de conexión.
4. Para proyecto existente: autorización y lectura de base exacta (repo/rama/commit), inventario de APIs, componentes, navegación y permisos; mapear y revisar diferencias. Para nuevo: definir si backend es necesario y acordar su propia arquitectura.
5. Solo con autorización específica, aplicar en entorno/branch aislado `feature/...` o equivalente; integrar contratos con servicios autorizados. Preservar lógica, no modificar datos reales ni reemplazar automáticamente archivos.
6. Probar frontend exportado, integración, E2E, acceso autorizado/denegado, roles, identidad, RLS/AAL2, concurrencia, errores, SSC y regresión. Si un botón visible requiere backend, debe estar conectado y probado o identificado como pendiente y bloqueante para liberación funcional.
7. Commit solo tras validar el bloque completo, salvo excepción autorizada; después aprobación independiente de despliegue, preview/staging controlado, plan de reversión y liberación.
8. Registrar el commit destino y la versión de diseño/hashes consumidos para futuras revisiones. No cambiar la fuente visual o el código real automáticamente.

Para IntegraStock, Contemar, Unidad360, Linsy, Piel Serena y Vuelvy no se confiere autorización de cambios con este documento.

### 12.7 Importar HTML/CSS existente y editar visualmente (DSP-04C)

Objetivo: abrir archivos propios/autorizados HTML + CSS + recursos o ZIP, ver la página segura, seleccionar una región, moverla, cambiar estilos y exportar cambios trazables. La importación no equivale a ejecutar el sitio original ni a incorporar su backend. Reutilizar el mismo motor de composición y editor guiado de la sección 4.2.

1. Guardar copia original inmutable con hashes y mapa de archivos; verificar tamaño, tipo, estructura del ZIP (sin rutas de escape, enlaces simbólicos ni bombas de compresión), codificación, y licencias/origen.
2. Parsear HTML y CSS como datos, sin ejecutar o insertar contenido no confiable en el origen del Studio. DOM/AST sanitizado y reglas permitidas; neutralizar scripts, eventos inline, URLs activas/remotas, iframes, objetos, formularios ejecutables y cargas CSS externas. No cargar dependencias de CDN ni enviar datos de importación. Los originales se conservan como bytes, no como archivos ejecutables servidos.
3. Mapear elementos compatibles (secciones, encabezados, textos, contenedores, navegación de muestra, imágenes locales autorizadas; reglas CSS de layout, colores, espacios y tipografías) a nodos/tokens del documento. Mantener trazabilidad del selector/ubicación de origen; no confundir estilos computados con la totalidad del CSS.
4. Emitir informe de cobertura: compatible, parcial o no soportado; probar cascada, especificidad, media queries y recursos. Ante elementos no soportados, mostrar aviso/placeholder seguro, preservar bytes sin ejecutarlos y bloquear exportación completa cuando la fidelidad o flujo no sea verificable. Nunca simular éxito.
5. Editar visualmente o en un editor de código textual restringido al subconjunto HTML/CSS soportado. Cambios compatibles sincronizados a través de comandos y parser; fallos del parser conservan último estado válido. No prometer ida/vuelta perfecta de código arbitrario, ni editar JS/TS o frameworks como si fueran HTML estático.
6. Comparar original sanitizado y modificado, vista desktop/móvil; generar nuevo proyecto o parche acotado de fragmentos compatibles con diff, hashes y diagnóstico. No sobreescribir original; si base destino cambió, detectar divergencia, pedir revisión y bloquear aplicación automática.
7. Código y acciones desconocidas protegidas no deben eliminarse silenciosamente. Su entrega como fuente original de referencia no autoriza ejecución; revisión y validación en laboratorio independiente si se aprueba. Integración real con backend usa contratos y autorización de las secciones 12.4 a 12.6.

**Fases del importador:** HTML/CSS estático básico primero. Detección de clases Bootstrap/otras librerías como diagnóstico, sin asumir semántica. Lectura/edición de un framework específico solo mediante parser/adaptador y pruebas posteriores; JSX, plantillas dinámicas, JavaScript, estilos no soportados y operaciones de negocio quedan fuera del importador inicial. No hay importación automática de repositorios ni modificación de código real. La ida y vuelta garantizada se limita al proyecto neutral editable y a transformaciones compatibles aprobadas.

## 13. Estrategia de pruebas y aceptación

| Bloque | Escenarios mínimos |
|---|---|
| Unitarias | Resolución de tokens y ciclos; layout responsive; comandos reversibles; duplicación de IDs; estado de aprobación y digest; diferencias; exportación determinista; resolución de rutas, bindings y capacidades del adaptador. |
| Integración | Persistencia y migración IndexedDB; restauración tras recarga; cuota/fallo de guardado; conflictos de pestañas; importación de perfil ejemplo válido y entradas malformadas. |
| E2E | Crear dos proyectos; editar uno sin afectar el otro; crear sitio de dos páginas y guardar/reabrir; editar tokens y bloques; deshacer/rehacer; validar responsive/contraste; sellar, exportar y reimportar el editable. Abrir frontend HTML autónomo exportado y comprobar navegación/recursos/estados. |
| Adaptadores e integración funcional | Probar salida de cada tecnología habilitada, compilación cuando aplique, visual equivalente, diagnóstico de funciones no soportadas, no secretos, rutas de archivos seguras; mocks no reportan éxitos de backend. Contratos reales, autenticación, autorización y mutaciones se validan solo en destino autorizado. |
| Composición visual | Seleccionar y mover con clic, teclado y arrastre; mover entre slots, redimensionar, dividir y agrupar; rechazar ciclos, destinos bloqueados y cambios de navegación protegida; deshacer y conservar bindings/orden de lectura; comprobar viewports intermedios. |
| Catálogo evolutivo | Compatibilidad de temas/librerías/kits; versiones fijadas, actualización solo a nuevo borrador, comparación y rollback, reglas de licencias/SSC, sin CDN o paquetes no autorizados; exportación del adaptador validado. |
| Inspector y estilos | Selección contextual, cambios locales/globales confirmados, restablecer herencia, presets sin bindings, validación de rangos/unidades y estados, undo coalescido, persistencia/reexportación. |
| Tipografía y medios | Familias/pesos disponibles, fallbacks, licencias y cobertura ñ/acentos, zoom/texto largo; MIME, tamaño, proporción, alt, original inmutable, foco de recorte, bordes y derivados trazables. |
| Movimiento y efectos | Contraste/foco/teclado en estados, preferencias de movimiento reducido, transiciones reproducibles, sin parpadeo ni dependencia exclusiva de hover, sin errores de rendimiento críticos; exportar solo capacidad aprobada. |
| Importación HTML/CSS | ZIP traversal/bombas, HTML/SVG/eventos/URLs y CSS hostiles, parser errores y cascadas, cobertura/mapeo, bytes originales intactos, edición compatible, diff seguro y preservación de lo no soportado. |
| Visual | Baselines por plantilla, viewport, tema y estado usando fuentes y fixtures estables; revisión de cambios reales, no aceptación automática de toda diferencia. |
| Accesibilidad | Teclado, foco, selección y alternativa al arrastre, zoom, lector de pantalla, contraste contextual, estados no solo color, movimiento reducido. |
| Seguridad | JSON hostil, contaminación de prototipo, imágenes sobredimensionadas/activas, escape de texto, exportaciones permitidas; cloud: RLS, roles, AAL2, acceso cruzado, concurrencia y auditoría. |
| Operación | Fallos controlados, recuperación, backup/restore; medir tiempo de carga, previsualización y respuesta del editor con fixtures representativos y fijar presupuestos antes de liberar. |

**Pruebas adicionales V1.4 y condición de entrega del constructor:**

| Área | Evidencia requerida antes de aprobar el bloque |
|---|---|
| Capas | Crear una sección vacía y otra con logo, título y CTA; insertar otro botón/tabla/formulario dentro; editar, sustituir, duplicar, borrar nodo simple y contenedor, mostrar dependencias, deshacer/rehacer todo, verificar persistencia y foco. |
| Layout | Componer páginas con flujo normal, Flexbox y CSS Grid; cambiar dirección, alineación, gaps, spans y columnas; herencia y override a 320 px, tablet, desktop y anchos intermedios; orden lógico, sin overflow no intencional. |
| Semántica | Revisar DOM del lienzo y exportación (landmarks, headings, enlaces/botones, listas, nombres, idioma y título); impedir jerarquías/hijos incompatibles, formularios anidados y referencias rotas. |
| Formularios | Cada control con label/nombre, ayuda y error accesibles; radio/checkbox agrupados, required y tipos; modo edición no activa; preview con datos ficticios sin solicitud de red; contrato de backend pendiente visible. |
| Tablas | Encabezados, caption/alternativa, asociación de celdas, añadir/quitar/reordenar filas/columnas, recuperación por historial; zoom y scroll local accesible. |
| Identidad | Carga de logo/banner/favicon válidos, variante y alternativa de texto, proporción, contraste, almacenamiento original y referencias; retirar uso sin eliminar activo; rechazo de formatos peligrosos. |
| Canvas | CSS aislado, preview real en tamaños configurados, canales/mensajes hostiles rechazados, no ejecución de contenido aportado, no navegación superior, envío de formularios ni lectura de secretos, selección y teclado en ambos modos. |
| Exportación | Confirmar semántica, estilo, tokens, recursos, formularios/tablas y responsive en HTML/CSS nativo; diagnóstico visible de capacidades no soportadas; probar React/TS en su gate propio. |
| IA / colaboración | Gates separados futuros: propuesta inválida/no autorizada rechazada, presupuesto, privacidad y diff; acceso cruzado, conflictos, undo de edición propia, pérdida de conexión, persistencia, restauración y coste. |

Herramientas propuestas: Vitest para dominio, Testing Library para UI, Playwright para integración de navegador y regresión visual, axe como auxiliar de accesibilidad, ESLint y TypeScript. Validar compatibilidad, licencias y SSC antes de incorporar paquetes.

**Cierre del MVP:** todos los casos de alcance críticos aprobados, controles visuales aplicables con evidencia, sin fallos bloqueantes; documentación y recuperación verificadas. No afirmar que el MVP está certificado hasta ejecutarlo. Cloud tiene su gate adicional.

## 14. Implementación por bloques

| Bloque | Entrega | Gate de avance |
|---|---|---|
| DSP-00 | Aprobación de esta arquitectura y alcance | Identidad independiente, decisiones y límites confirmados |
| DSP-01 | Inventario técnico de prototipo, contrato de migración, repo de laboratorio y base React/TS | Lectura de fuentes autorizada; no romper prototipo, lint/types/build y SSC |
| DSP-02 | Dominio, esquemas, comandos, repositorio IndexedDB | Validación de modelo, migración, persistencia, backup/restore y casos límite |
| DSP-03 | Editor visual guiado: select/pulsar destino, arrastrar, resize, agrupar, grid, bloqueos; inspector principiante/avanzado, temas nativos, tokens, sitio multipágina, catálogo y responsive | Operaciones reversibles por clic/toque/teclado, conservación semántica de flujo, comparación, fixtures, anchos/estados y aislamiento |
| DSP-03A | Paneles visuales básicos de fuentes, imágenes, color, bordes/radios, fondos/sombras, presets rápidos, estados y transiciones discretas | Controles contextuales accesibles, aplicación limitada por scope, estilo persistente/reversible, contraste, fit/alt, herencia y reduced-motion; prioritario antes de exportar. |
| DSP-03B | Paneles ampliados: fuentes propias licenciadas, recorte/focal avanzado, presets versionados, gradiente/efectos guiados, variantes responsive y animación declarativa compatible | Licencias, archivos seguros, originales inmutables, derivados trazables, adaptadores y pruebas de fidelidad, rendimiento, accesibilidad y rollback. Liberar por capacidad antes de anunciarla. |
| DSP-03C | Constructor semántico y capas completas: catálogo, logo/banner/favicon, inserción/eliminación, formularios/tablas, Flexbox/Grid y canvas iframe | Prioritario junto a DSP-03/03A, antes de aprobar MVP y exportar: semántica, edición, validación de hijos, foco, layout responsive, historial íntegro, aislamiento, activos y formularios mock sin red. |
| DSP-03D | Edición inline simple y, por ampliación, editor enriquecido acotado; optimización de estado e interacción | Contratos TS/esquema, texto seguro, teclado y foco, historial agrupado, rendimiento medido, licencias/SSC y exportación fiel. Texto simple es MVP; enriquecido condicionado a gate. |
| DSP-04 | Auditor SDPN, revisiones, evidencia, aprobación, exportable editable y contratos con mocks | Hallazgos automáticos/manuales, inmutabilidad, hashes, recuperación y exportación reproducible |
| DSP-04A | Primer adaptador HTML/CSS/JS nativo para sitios sencillos | Sitio exportado navegable sin React ni backend innecesario; comparación visual, accesibilidad, recursos y seguridad aprobados |
| DSP-04B | Adaptador React/TS acotado + guía de integración con backend | Compilación y pruebas del código exportado, contratos pendientes explícitos; ningún acceso real a destino. Gate posterior a 04A, antes de su primer piloto React. |
| DSP-04C | Importador y editor HTML/CSS/ZIP compatible; mover elementos importados | Base original inmutable, aislamiento, mapeo/diagnóstico, comparación, cambios trazables y salida segura; después de 04A, antes de anunciar importación visual. |
| DSP-05 | Certificación local y preview privado de candidato (autorizado) | Validación integral, pruebas visuales/accesibles y regresión frente a prototipo |
| DSP-06 | Piloto supervisado sobre perfil ficticio de IntegraStock u otro elegido | Entrega de paquete; ninguna intervención en destino sin permiso |
| DSP-07 | Backend cloud/equipo, solo si se aprueba | Seguridad, RLS/AAL2, concurrencia, retención, costos y restauración verificados |
| DSP-08 | Plantillas sectoriales, referencias, adaptadores opcionales y sugerencias IA | Beneficio comprobado; privacidad y aprobación humana; sin automatizar cambios externos |
| DSP-08A | Catálogo de temas y librerías versionado; primer adaptador Bootstrap propuesto | Compatibilidad, SSC, licencia, tokens, componentes, exportación y regresión; no activar sin gate. |
| DSP-08B | Kits de arquitectura/adaptadores adicionales, p. ej. Tailwind, Vue, Astro, Next.js según necesidades | Validación independiente por tecnología, actualización voluntaria y rollback; no prometer compatibilidad universal. |
| DSP-08C | Diseño asistido por IA con propuestas de AST/comandos y revisión humana | Esquema estricto, validación, diff, aprobación, privacidad, cuotas/coste, rollback; no código arbitrario ni auto-publicación. |
| DSP-09 | Colaboración en tiempo real opcional tras cloud y aprobación comercial/técnica | Autorizar proveedor, modelo CRDT/transporte, permisos, privacidad, concurrencia, costos, desconexión, auditoría y restauración; integración probada, no parte del MVP. |

Git: `main` estable, `develop` integración, `feature/*`, `fix/*`, `audit/*` aisladas. PR y evidencia; no commit hasta validar el bloque, ni push/deploy sin el permiso correspondiente. El entorno del prototipo se conserva hasta que el candidato se apruebe; no sustituirlo directamente. CI de acuerdo con SSC: versiones fijadas, lockfile, checkout sin credenciales persistentes, mínimo privilegio.

### Pendientes de decisión

- Confirmar si el MVP profesional será local-first (recomendado) o requiere sincronización cloud desde el inicio.
- Aprobar separadamente creación del repositorio y revisión/migración del prototipo privado.
- Aprobar alcance y ejemplo piloto; comenzar con sitio informativo autónomo y luego un perfil de ERP/gestión ficticio. Producción/agenda, landing avanzada y plantillas sectoriales quedan para ampliación.
- El primer adaptador nativo seguido del React/TS es una prioridad propuesta; importación HTML/CSS compatible tras 04A. Bootstrap es candidato para primera ampliación de librerías, no está instalado; otras opciones dependen de necesidad y gates del catálogo. Antes de integración real se confirma contrato, alcance y repositorio destino.
- Definir necesidades de colaboración, retención y política de respaldo antes de cloud. No se promete plan gratuito permanente ni se han contratado recursos.
- Confirmar candidatos de dependencias concretas (Zustand, dnd-kit, TipTap, Tailwind/Radix/shadcn), versiones, licencias, compatibilidad y aprobación SSC solo después de inventario técnico y gate DSP-01. Next.js queda como opción de publicador SSR/ISR, no requisito inicial del editor. Autorizar implementación y despliegue por separado.
- Aprobar capacidades y criterios del constructor semántico V1.4; priorizar edición de capas, logo/banner, formularios/tablas, Flexbox/Grid y accesibilidad por encima de IA o colaboración. No confundir propuesta de arquitectura con funcionalidades implementadas.

## 15. Referencias internas

- [SDPN 1.0 — arquitectura y trazabilidad de las 17 referencias](https://chatgpt.com/library?file_id=libfile_50031b42cfb881918e2d3c3cb276b1be&account_id=personal).
- [Anexo SDPN oficial del Stack Tecnológico Profesional Norma 1.0](https://chatgpt.com/library?file_id=libfile_3a4080cefd108191a5702a90b682384e&account_id=personal).
- [Perfil visual de ejemplo anterior](https://chatgpt.com/library?file_id=libfile_b05947302c988191827046bbb3241b91&account_id=personal).
- [Prototipo privado existente](https://design-studio-pro.norma-jeldres.chatgpt.site).

**Alcance de la entrega:** diseño arquitectónico objetivo y plan técnico, no código compilable, auditoría de repositorio ni despliegue. No se modificaron aplicaciones, datos, repositorios ni nube.
