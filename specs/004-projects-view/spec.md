# Feature Specification: Vista Editorial de Proyectos & Artefactos de Taller (Atelier Digital)

**Feature Branch**: `004-projects-view`

**Created**: 2026-12-15

**Status**: Draft

**Input**: User description: "Quiero cambiar el aspecto de la vista de /proyectos de la web. Para ello ve al proyecto de Stitch con id 12272469667348468104 y toma el diseño en la screen 'Proyectos & Artefactos de Taller'. Aplica las animaciones de entrada de las secciones como en la página de servicios"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cabecera Editorial, Declaración de Criterio y Navegación Activa (Priority: P1)

Un visitante (fundador, CTO o desarrollador) accede a la vista dedicada `/proyectos` desde la navegación principal del sitio y percibe de inmediato la identidad editorial "Atelier Digital": un índice de artefactos y sistemas con declaración de criterio técnico (fidelidad táctil a 60 FPS, soberanía del dato y longevidad del código fuente), acompañado de las mismas animaciones de entrada progresiva que la vista de Servicios (línea de horizonte de lectura en la parte superior, registro editorial de apertura en la cabecera y revelación al primer desplazamiento en cada sección).

**Why this priority**: Establece la entrada formal a la nueva ruta `/proyectos`, alinea la navegación global del sitio y transmite de inmediato el posicionamiento técnico y la calidad táctil del Atelier.

**Independent Test**: Navegar a `/proyectos` desde la barra superior (escritorio y menú móvil), comprobar que el enlace "Proyectos" aparece marcado como activo, verificar la cabecera completa ("01 / Índice de Artefactos y Sistemas · Víctor Auñón Atelier", titular con énfasis en cursiva "propósito y paciencia" y declaración de criterio) y confirmar que la línea superior de progreso de lectura y la animación de apertura se ejecutan con fluidez y respetan `prefers-reduced-motion`.

**Acceptance Scenarios**:

1. **Given** un visitante se encuentra en cualquier página del sitio, **When** pulsa en el elemento "Proyectos" de la navegación global (escritorio o menú móvil), **Then** accede a la ruta dedicada `/proyectos` con la cabecera y pie de página globales intactos y el elemento "Proyectos" marcado como página activa (`aria-current="page"`).
2. **Given** la vista `/proyectos` termina de cargar, **When** el visitante inspecciona la cabecera editorial, **Then** visualiza la barra de contexto superior ("01 / Índice de Artefactos y Sistemas" · "Víctor Auñón Atelier") con su trazo horizontal de registro animado, el titular principal con "propósito y paciencia" en énfasis tipográfico cursivo y el párrafo de declaración de criterio sobre las tres invariables técnicas.
3. **Given** el visitante desplaza la página hacia abajo, **When** recorre las secciones sucesivas, **Then** una línea fina de horizonte de lectura en la parte superior refleja el progreso del desplazamiento y cada sección principal aparece mediante una revelación de entrada única al entrar en pantalla (o de forma inmediata sin transición cuando `prefers-reduced-motion` está activo).

---

### User Story 2 - Exploración y Filtrado de Casos de Estudio Destacados (Priority: P1)

El visitante utiliza las pestañas minimalistas de filtrado ("Todos los artefactos", "Sistemas y Gráficos Web", "Local-First y Datos", "Herramientas de Autor y Open Source", "Consultoría y Encargo") para explorar los casos de estudio destacados en profundidad: **Kroma Engine**, **Atelier Notes** y **Vectra UI**. Cada ficha editorial presenta metadatos técnicos (categoría, stack, periodo y estado), bloques diferenciados de "Desafío de ingeniería" y "Solución arquitectónica", enlaces de acción, un panel visual o interactivo específico y sus métricas cuantificadas.

**Why this priority**: Es el corazón de la página de proyectos: demuestra rigor arquitectónico con evidencia cuantificada y permite al visitante filtrar rápidamente por el tipo de problema técnico que le interesa.

**Independent Test**: Seleccionar cada una de las 5 pestañas de filtro con ratón y con teclado, comprobar que la pestaña activa actualiza su estado visual y accesible, que el contador refleja fielmente el catálogo, que las fichas visibles coinciden con la categoría elegida (o muestran un estado vacío editorial con acción para restaurar "Todos los artefactos" si la categoría no tiene casos destacados) y que las 3 fichas destacadas muestran sus bloques narrativos, métricas y paneles visuales completos.

**Acceptance Scenarios**:

1. **Given** el visitante carga `/proyectos` en su estado inicial, **When** inspecciona la barra de filtros y la sección de casos de estudio, **Then** la pestaña "Todos los artefactos" está activa con el contador exacto de artefactos del catálogo y se muestran las 3 fichas editoriales completas: Kroma Engine (`graphics`), Atelier Notes (`local-first`) y Vectra UI (`graphics`).
2. **Given** las pestañas de filtro están visibles, **When** el visitante selecciona "Sistemas y Gráficos Web" o "Local-First y Datos" (mediante clic o teclado), **Then** la lista de casos destacados se filtra de forma inmediata mostrando únicamente las fichas correspondientes a esa categoría y actualizando el estado activo accesible del control seleccionado.
3. **Given** el visitante inspecciona la ficha de **Kroma Engine**, **When** revisa ambas columnas, **Then** visualiza la etiqueta "Gráficos de Alto Rendimiento", stack "Rust · WASM · WebGL", periodo "2024 — Presente", estado "En producción", los bloques "Desafío de ingeniería" y "Solución arquitectónica", sus 3 enlaces de acción, el panel de "Telemetría de Frames (60s Sostenidos)" con la gráfica SVG de latencia ("120.0 FPS", "Meta 8.3ms", "Hilo Secundario (Worker)", "Garbage Collection: 0ms") y las 3 métricas (`< 4.2ms`, `-64%`, `120 FPS`).
4. **Given** el visitante inspecciona la ficha de **Atelier Notes**, **When** revisa ambas columnas, **Then** visualiza la etiqueta "Productividad y Arquitectura de Datos", stack "SQLite · CRDTs · Web Crypto", periodo "2023 — 2024", estado "Activo y Open Source", sus bloques de desafío y solución, sus 3 enlaces de acción, la imagen de contexto editorial con etiquetas superpuestas ("Local OPFS Persistence" y "E2EE Peer-to-Peer") y las 3 métricas (`18 ms`, `0 Lock-in`, `100%`).
5. **Given** el visitante inspecciona la ficha de **Vectra UI**, **When** revisa ambas columnas e interactúa con el panel "Demostración de Micro-Interacción" (`Zero-Dep`), **Then** visualiza la etiqueta "Diseño de Sistemas y UI", stack "TypeScript · CSS Moderno · Web Animations API", periodo "2024", estado "Adoptado por Startups", los bloques de desafío y solución, sus 2 enlaces de acción, las 2 métricas (`3.8 KB` frente a `45 KB` tachado y `100/100`) y puede pulsar o activar con teclado los 3 nodos táctiles ("Elastic Spring", "Damped Motion", "Inertial Snap") recibiendo respuesta física de micro-interacción.

---

### User Story 3 - El Laboratorio del Taller: Micro-herramientas y Experimentos Abiertos (Priority: P2)

El visitante descubre la sección "02 / Experimentos y Código Abierto — El Taller de Pruebas", donde se exponen cuatro micro-herramientas y shaders publicados en código abierto (`fast-canvas-recorder`, `minimal-crdt`, `caustic-shader-glsl` y `sqlite-opfs-starter`) en una cuadrícula Bento de 4 columnas, con su etiqueta de tecnología, contador de estrellas, descripción concisa y enlace directo al código fuente o demostración.

**Why this priority**: Complementa los grandes casos de estudio demostrando constancia en la exploración técnica, contribución a código abierto y dominio de bajo nivel (Rust, CRDTs, GLSL, SQLite Wasm).

**Independent Test**: Desplazarse a la sección "02 / Experimentos y Código Abierto", verificar que la sección entra con la animación de revelación al primer desplazamiento y que las 4 tarjetas (`fast-canvas-recorder`, `minimal-crdt`, `caustic-shader-glsl`, `sqlite-opfs-starter`) muestran su stack, contador de estrellas, título monoespaciado, descripción y enlace funcional en 4 columnas (escritorio), 2 columnas (tableta) y 1 columna (móvil).

**Acceptance Scenarios**:

1. **Given** el visitante llega a la sección "02 / Experimentos y Código Abierto", **When** inspecciona la cabecera de sección y la cuadrícula Bento, **Then** visualiza el subtítulo "El Taller de Pruebas", el titular "Micro-herramientas de autor y shaders", la entradilla sobre licencia MIT y las 4 tarjetas de micro-herramientas con su etiqueta tecnológica, recuento de estrellas, nombre monoespaciado, descripción y acción de enlace.
2. **Given** el visitante selecciona el filtro "Herramientas de Autor y Open Source" en la cabecera, **When** revisa la vista filtrada, **Then** puede acceder directamente a los artefactos de código abierto sin quedar ante una pantalla confusa ni vacía sin orientación.
3. **Given** el visitante pasa el cursor o enfoca con teclado cualquiera de las tarjetas de casos de estudio o micro-herramientas, **When** interactúa con ellas, **Then** las tarjetas responden con la coreografía de elevación sobria del Atelier (sin desplazar el diseño circundante y respetando `prefers-reduced-motion`).

---

### User Story 4 - Puente de Conversión para Clientes y Fundadores (Priority: P2)

Al final de la página, el visitante interesado en contratar este nivel de ingeniería encuentra el bloque "Colaboración de Alto Impacto — ¿Tienes un producto que exige este nivel de rendimiento y rigor?", con la disponibilidad vigente del Atelier, un botón principal hacia la vista de Servicios (`/services`), un botón secundario para agendar una llamada técnica de 20 minutos (`/contact` o enlace externo validado) y la nota de confianza ("Trato directo de ingeniero a fundador · Acuerdo NDA previo").

**Why this priority**: Conecta directamente la demostración de capacidad técnica con la conversión comercial hacia `/services` y `/contact`, cerrando el recorrido editorial del sitio.

**Independent Test**: Desplazarse al bloque final de colaboración, verificar la revelación de entrada, comprobar que "Consultar servicios y modelos de trabajo" navega a `/services` y que "Agendar llamada técnica de 20 min" navega a `/contact` (o URL externa segura configurada), sin enlaces muertos.

**Acceptance Scenarios**:

1. **Given** el visitante alcanza el bloque final "Colaboración de Alto Impacto", **When** inspecciona su contenido, **Then** visualiza la etiqueta superior junto al indicador de disponibilidad actual, el titular "¿Tienes un producto que exige este nivel de rendimiento y rigor?", el párrafo de propuesta de colaboración y el pie "Trato directo de ingeniero a fundador · Acuerdo NDA previo".
2. **Given** el visitante desea explorar modelos de contratación o iniciar contacto, **When** pulsa "Consultar servicios y modelos de trabajo" o "Agendar llamada técnica de 20 min", **Then** navega respectivamente a `/services` o a `/contact` (o a la URL externa `https://` validada si está configurada) sin errores ni enlaces rotos.

---

### Resilience Acceptance Scenarios

1. **Given** se produce un fallo de lectura o validación crítica al cargar el catálogo de proyectos, **When** un visitante accede a `/proyectos`, **Then** la vista muestra un estado de error editorial controlado con mensaje comprensible, acción de reintento y enlace de respaldo a `/contact`, sin pantallas en blanco ni exposición de trazas técnicas internas.
2. **Given** el visitante selecciona una categoría de filtro que actualmente no tiene casos de estudio destacados (por ejemplo, "Consultoría y Encargo" o "Herramientas de Autor y Open Source" en la sección de casos destacados), **When** se aplica el filtro, **Then** la vista presenta un estado vacío editorial claro con un botón "Ver todos los artefactos" que restablece el filtro a `all` (y orienta hacia la sección de Taller o Servicios según corresponda), evitando bloques colapsados sin explicación.
3. **Given** la imagen editorial de **Atelier Notes** no está disponible o falla su carga de red, **When** se renderiza la ficha del proyecto, **Then** el contenedor mantiene sus dimensiones exactas (`CLS = 0`) mostrando una superficie editorial de respaldo con las etiquetas "Local OPFS Persistence" y "E2EE Peer-to-Peer" plenamente legibles y sin icono de imagen rota.
4. **Given** cualquier enlace de acción de proyecto, micro-herramienta o reserva de llamada contiene una URL malformada o un esquema inseguro (`javascript:`, `data:`, etc.), **When** el dominio valida el catálogo, **Then** rechaza el esquema inseguro aplicando validación estricta de URLs (solo rutas relativas internas válidas o URLs `https://`) o degradando al respaldo seguro correspondiente.

---

### Edge Cases & Resilience Scenarios

- **Categorías de filtro sin casos de estudio destacados**: Si una pestaña de filtro activa devuelve 0 casos destacados, se muestra un estado vacío editorial sobrio con botón de restablecimiento a "Todos los artefactos" y mensaje contextual útil, sin dejar un vacío abrupto ni ocultar la barra de filtros.
- **Coherencia del contador en "Todos los artefactos"**: El distintivo numérico de la pestaña "Todos los artefactos" se calcula dinámicamente a partir del número real de artefactos del catálogo (casos de estudio destacados + micro-herramientas del taller) para evitar discrepancias entre el contador y el contenido mostrado.
- **Imagen editorial de proyecto no disponible**: Si falla la carga de la imagen de Atelier Notes, se renderiza un respaldo visual sobrio del sistema de superficies preservando la altura y proporción exactas del contenedor sin saltos de diseño.
- **Preferencia de movimiento reducido (`prefers-reduced-motion`)**: Cuando el usuario activa reducción de movimiento en su sistema operativo, las animaciones de entrada de secciones (`ScrollReveal`), el trazo de registro en la cabecera, la línea de progreso de lectura, la elevación al pasar el cursor y la respuesta física de los nodos del sandbox de Vectra UI se desactivan o se muestran en su estado final de forma instantánea.
- **Accesibilidad en controles interactivos**: Las pestañas de filtro, los 3 nodos interactivos del simulador táctil de Vectra UI y todos los enlaces de acción son operables mediante teclado (`Tab`, `Enter`, `Espacio`), presentan indicador de foco visible y cumplen contraste WCAG AA.
- **Adaptabilidad sin desbordamiento horizontal**: En móvil (375 px), tableta (768 px) y escritorio (1280 px+), las fichas de 12 columnas, las métricas cuantificadas (3 o 2 columnas), la gráfica SVG de telemetría, el sandbox de 3 nodos y la cuadrícula Bento de 4 micro-herramientas se adaptan limpiamente con `0 px` de desbordamiento horizontal.
- **Validación estricta de invariantes de dominio**: El dominio valida esquemas de URL seguros (rutas internas `/` o `https://`), textos obligatorios no vacíos, cardinalidad consistente de secciones (5 pestañas de filtro, 3 casos de estudio destacados con sus bloques de desafío/solución y métricas, 4 micro-herramientas del taller con contador de estrellas no negativo y 1 bloque puente de colaboración) y omite limpiamente atributos opcionales ausentes.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST ofrecer una vista editorial dedicada de Proyectos & Artefactos de Taller accesible en la ruta `/proyectos`, reutilizando la cabecera y el pie de página globales bajo la identidad visual "Atelier Digital".
- **FR-002**: La navegación global del sitio (escritorio y menú móvil) MUST dirigir el elemento "Proyectos" a `/proyectos` en lugar de al ancla `/#proyectos`, marcándolo como página activa (`aria-current="page"`) cuando el visitante se encuentre en `/proyectos`.
- **FR-003**: La vista MUST aplicar el mismo lenguaje de animaciones de entrada que la página de Servicios: barra superior de horizonte de lectura ligada al progreso de desplazamiento, animación de apertura editorial en la cabecera (trazo horizontal de registro y foco tipográfico en el énfasis en cursiva) y revelación progresiva única al entrar en pantalla en cada sección subsiguiente, respetando siempre `prefers-reduced-motion`.
- **FR-004**: La cabecera editorial MUST mostrar la barra superior de contexto ("01 / Índice de Artefactos y Sistemas" y "Víctor Auñón Atelier"), el titular principal con "propósito y paciencia" en cursiva de acento, el párrafo de declaración de criterio técnico y la barra de 5 pestañas de filtrado ("Todos los artefactos" con contador dinámico real, "Sistemas y Gráficos Web", "Local-First y Datos", "Herramientas de Autor y Open Source" y "Consultoría y Encargo").
- **FR-005**: La barra de pestañas de filtrado MUST permitir filtrar interactivamente los artefactos por categoría mediante puntero y teclado, manteniendo estado activo visual y semántico claro, y presentando un estado vacío editorial con acción para restaurar "Todos los artefactos" cuando una categoría no cuente con casos de estudio destacados.
- **FR-006**: La vista MUST presentar la sección de Casos de Estudio Destacados con las 3 fichas editoriales completas:
  - **Kroma Engine** (`graphics`): metadatos, Desafío de ingeniería, Solución arquitectónica, 3 acciones, panel visual SVG de Telemetría de Frames (`120.0 FPS`, `Meta 8.3ms`, `Hilo Secundario (Worker)`, `Garbage Collection: 0ms`) y 3 métricas cuantificadas (`< 4.2ms`, `-64%`, `120 FPS`).
  - **Atelier Notes** (`local-first`): metadatos, Desafío de ingeniería, Solución arquitectónica, 3 acciones, panel visual editorial con imagen (y respaldo sin saltos de diseño si falla) junto a las etiquetas `Local OPFS Persistence` y `E2EE Peer-to-Peer`, y 3 métricas cuantificadas (`18 ms`, `0 Lock-in`, `100%`).
  - **Vectra UI** (`graphics`): metadatos, Desafío de ingeniería, Solución arquitectónica, 2 acciones, panel interactivo "Demostración de Micro-Interacción" (`Zero-Dep`) con los 3 nodos táctiles operables por ratón y teclado (`Elastic Spring`, `Damped Motion`, `Inertial Snap`) y 2 métricas cuantificadas (`3.8 KB` frente a `45 KB` tachado y `100/100`).
- **FR-007**: La vista MUST incluir la sección "02 / Experimentos y Código Abierto — El Taller de Pruebas" ("Micro-herramientas de autor y shaders") con una cuadrícula Bento adaptable de 4 tarjetas de código abierto (`fast-canvas-recorder`, `minimal-crdt`, `caustic-shader-glsl` y `sqlite-opfs-starter`), cada una con etiqueta de stack, recuento de estrellas, nombre monoespaciado, descripción y enlace funcional.
- **FR-008**: La vista MUST cerrar con el bloque "Puente para Clientes y Fundadores" ("Colaboración de Alto Impacto"), mostrando la disponibilidad vigente del Atelier, el titular "¿Tienes un producto que exige este nivel de rendimiento y rigor?", la descripción de colaboración, el botón principal "Consultar servicios y modelos de trabajo" enlazado a `/services`, el botón secundario "Agendar llamada técnica de 20 min" enlazado por defecto a `/contact` (o a una URL externa `https://` validada si está configurada) y la nota de confianza ("Trato directo de ingeniero a fundador · Acuerdo NDA previo").
- **FR-009**: Todos los enlaces de acción de casos de estudio, micro-herramientas y bloque de colaboración MUST ser destinos válidos (rutas internas existentes o URLs `https://` seguras validadas por dominio), sin enlaces muertos `#` ni esquemas inseguros.
- **FR-010**: Todos los datos estructurados de la vista MUST gestionarse desde un modelo de dominio centralizado con validación determinista de invariantes (categorías permitidas, textos obligatorios no vacíos, URLs seguras, estrellas no negativas y consistencia de métricas) y con manejo de errores controlado que presente un estado editorial degradado con reintento y enlace a `/contact` ante fallos críticos.
- **FR-011**: La vista MUST garantizar accesibilidad WCAG AA (contraste, semántica de encabezados, estados ARIA en filtros y controles táctiles, foco visible en navegación por teclado), estabilidad visual sin saltos de diseño y cero desbordamientos horizontales en móvil, tableta y escritorio.

### Architectural Boundaries

La implementación de esta funcionalidad MUST organizarse como un vertical slice autocontenido bajo Clean Architecture con dependencia estrictamente unidireccional:

- **Domain (`domain/`)**: Entidades puras, objetos de valor e invariantes del catálogo de proyectos y taller (`ProjectCategory`, `ProjectFilterTab`, `FeaturedProject`, `ProjectMetric`, `ProjectActionLink`, `WorkshopTool`, `CollaborationBridge`, `ProjectsViewModel`), validación estricta de URLs/categorías y reglas de filtrado puro. Sin dependencias de aplicación, infraestructura, interfaz de usuario ni framework de enrutamiento.
- **Application (`application/`)**: Casos de uso (obtención y validación de la vista completa de proyectos) y puertos de repositorio/configuración (interfaces) desacoplados de fuentes concretas y de la UI.
- **Infrastructure (`infrastructure/`)**: Adaptadores que implementan los puertos de repositorio (catálogo estructurado de proyectos y micro-herramientas, lectura de configuración tipada centralizada para URLs opcionales de agenda y mapeo de errores tipados).
- **UI & Delivery (`ui/` y capa fina de enrutamiento)**: Componentes presentacionales atómicos (un componente por archivo), reutilización de las primitivas compartidas de movimiento del Atelier (`ReadingHorizon` y `ScrollReveal` en `components/ui/`) y una ruta de entrega delgada (`/proyectos`) que únicamente invoca el caso de uso de aplicación y gestiona carga y error editorial. Ningún componente UI ni capa de dominio puede acceder directamente a variables de entorno.

### Key Entities *(include if feature involves data)*

- **ProjectFilterTab**: Pestaña de categoría de filtrado (`all`, `graphics`, `local-first`, `open-source`, `consulting`) con identificador, etiqueta visible y contador opcional dinámico.
- **FeaturedProject**: Caso de estudio editorial en profundidad con identificador, categoría, etiqueta de disciplina, stack técnico, periodo, estado operativo con tono semántico, título, bloque de desafío de ingeniería, bloque de solución arquitectónica, lista de enlaces de acción, variante de panel visual (telemetría SVG, imagen editorial con etiquetas o sandbox interactivo de microfísica) y métricas cuantificadas.
- **ProjectMetric**: Métrica cuantificada de impacto con valor principal, valor anterior tachado opcional (p. ej. `45 KB`), etiqueta descriptiva y tono semántico.
- **WorkshopTool**: Micro-herramienta o experimento de código abierto del Taller con identificador, categoría, etiqueta de stack, recuento de estrellas, nombre monoespaciado, descripción y enlace de repositorio o demostración.
- **CollaborationBridge**: Bloque final de puente comercial con etiqueta de contexto, disponibilidad vigente, titular, descripción, acción principal (`/services`), acción secundaria (`/contact` o URL externa segura) y nota de confianza.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un visitante puede acceder a `/proyectos` desde la navegación global en 1 clic, identificar los 3 casos de estudio destacados y filtrar por categoría en menos de 10 segundos.
- **SC-002**: El 100% de las 4 grandes áreas definidas en la pantalla de referencia "Proyectos & Artefactos de Taller" (cabecera con filtros, 3 casos de estudio con sus paneles visuales/interactivos y métricas, cuadrícula Bento de 4 micro-herramientas y bloque puente para clientes) están presentes y fieles en jerarquía visual y contenido.
- **SC-003**: El 100% de las secciones bajo la cabecera presentan la animación de entrada progresiva equivalente a la página de Servicios junto al horizonte de lectura superior, y el 100% de dichas animaciones respetan `prefers-reduced-motion`.
- **SC-004**: El 100% de los controles interactivos (5 pestañas de filtro, 3 nodos táctiles del sandbox de Vectra UI, enlaces de proyectos/micro-herramientas y botones del bloque puente) funcionan sin enlaces muertos y son completamente operables con teclado y lectores de pantalla.
- **SC-005**: La vista alcanza 0 errores críticos de accesibilidad y 0 desbordamientos horizontales en móvil (375 px), tableta (768 px) y escritorio (1280 px y superiores).

## Assumptions

- **Ruta en español (`/proyectos`)**: Se adopta exactamente `/proyectos` tal como solicitó el usuario, actualizando el enlace "Proyectos" de la navegación global (`/#proyectos` → `/proyectos`). El ancla `#proyectos` dentro de la portada puede seguir existiendo como sección resumen de artículos de proyectos sin conflicto.
- **Contador dinámico de "Todos los artefactos"**: Aunque el prototipo de Stitch muestra el número fijo `9`, la vista mostrará el recuento real calculado desde el catálogo activo (3 casos de estudio + 4 micro-herramientas = 7) para mantener coherencia de datos; si se añaden más proyectos en el futuro, el contador se actualizará automáticamente.
- **Ventana de disponibilidad en el bloque puente**: En lugar de la fecha fija pasada del prototipo ("Disponibilidad Q2 / Q3 2025"), el bloque puente mostrará una disponibilidad vigente y actualizable desde el modelo de datos (coherente con el estado del Atelier en `/services`).
- **Destinos de enlaces que figuran como `#` en Stitch**: Los enlaces de acción de cada caso de estudio y micro-herramienta se mapearán a rutas internas existentes del sitio (por ejemplo, ensayos técnicos en `/posts/...` cuando aplique) o a URLs `https://` reales/verificables (por ejemplo, perfil/repositorios de GitHub o demostraciones), eliminando cualquier enlace muerto `#`.
- **Consistencia de movimiento con `/services`**: Se reutilizarán las primitivas compartidas de movimiento ya existentes en el proyecto (horizonte de lectura superior y revelación única al primer desplazamiento, más los estilos editoriales de apertura de cabecera y elevación sobria de tarjetas) para garantizar coherencia total entre `/services` y `/proyectos`.
