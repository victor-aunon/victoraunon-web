# Feature Specification: Vista Editorial de Detalle de Artículo (Atelier Digital)

**Feature Branch**: `002-post-detail-view`

**Created**: 2026-12-14

**Status**: Draft

**Input**: User description: "Quiero cambiar el aspecto de la vista de post de la web. Para ello ve al proyecto de Stitch con id 12272469667348468104 en la screen 'Artículo: Pipeline de Render sin Frameworks'. Puedes crear un post con datos ficticios para tener suficiente detalle y contenido para esa vista"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cabecera Editorial, Metadatos y Acciones de Lectura (Priority: P1)

Un lector abre cualquier artículo de la web y experimenta una cabecera editorial coherente con el sistema de diseño "Atelier Digital": enlace de retorno al listado de artículos, insignia de categoría y número opcional de cuaderno de taller, titular principal en tipografía serif con soporte para frase enfatizada en cursiva, entradilla explicativa y barra de metadatos con la ficha del autor, fecha de publicación, tiempo estimado de lectura y acción para compartir el enlace.

**Why this priority**: La cabecera establece inmediatamente el tono editorial, el contexto del ensayo y la identidad del autor antes de entrar en la lectura técnica, y es el primer punto de contacto en todas las páginas de artículo.

**Independent Test**: Abrir la vista de un artículo en escritorio y móvil, comprobar la presencia y legibilidad del enlace de vuelta, categoría, titular, entradilla, datos del autor, fecha, tiempo de lectura y pulsar el botón "Compartir" para verificar que el enlace se copia con confirmación visual inmediata.

**Acceptance Scenarios**:

1. **Given** un visitante abre la página de un artículo publicado, **When** la vista termina de cargar, **Then** visualiza el enlace "Volver a todos los artículos" (dirigido al listado de artículos del sitio), la etiqueta de categoría del artículo (y el identificador de cuaderno si está definido), el titular principal con jerarquía editorial y el párrafo introductorio.
2. **Given** el artículo muestra la barra de metadatos, **When** el visitante la inspecciona, **Then** ve el avatar (o sus iniciales de respaldo si la imagen no está disponible), nombre y rol del autor, la fecha de publicación legible y el tiempo estimado de lectura.
3. **Given** un visitante desea compartir el artículo, **When** pulsa el botón "Compartir", **Then** la dirección actual del artículo se copia al portapapeles y el control muestra una confirmación accesible (`aria-live`) con el texto "¡Enlace copiado!" que vuelve a su estado inicial tras 2 segundos.
4. **Given** un visitante navega desde móvil o teclado, **When** interactúa con el enlace de retorno o el botón de compartir, **Then** todos los controles son accesibles por teclado, mantienen alto contraste y no generan desbordamiento horizontal.
5. **Given** un visitante solicita una ruta de artículo con un slug inexistente o malformado, **When** el sistema resuelve la petición, **Then** responde con un estado editorial de artículo no encontrado (404) que ofrece un enlace directo para volver al listado de artículos sin errores no controlados.

---

### User Story 2 - Lectura Asimétrica con Sumario Fijo y Prosa Técnica Enriquecida (Priority: P1)

Mientras recorre el cuerpo del artículo, el lector dispone de una disposición editorial asimétrica en escritorio con un sumario lateral fijo ("Sumario del Ensayo") que lista las secciones numeradas del texto y permite saltar directamente a cualquiera de ellas, junto a una columna principal de lectura optimizada para textos técnicos largos con encabezados numerados, citas destacadas, bloques de código copiables, notas de campo, paneles comparativos de métricas y tarjeta opcional del repositorio asociado.

**Why this priority**: El núcleo de valor de un artículo técnico es una experiencia de lectura clara, navegable y enriquecida que permita consumir prosa larga, ejemplos de código y evidencia cuantitativa sin fatiga visual.

**Independent Test**: Abrir un artículo largo con múltiples secciones, navegar entre apartados usando el sumario lateral, comprobar la presencia de citas destacadas, bloques de código con botón de copia, notas de campo, comparativas de métricas y verificar la adaptación fluida a una sola columna en móvil.

**Acceptance Scenarios**:

1. **Given** un artículo contiene múltiples secciones principales, **When** el lector visualiza la página en escritorio y pulsa una entrada del sumario, **Then** aparece un panel lateral fijo con el título "Sumario del Ensayo", el recuento de secciones y enlaces numerados (`01`, `02`, ...) que desplazan suavemente hacia cada apartado con margen superior suficiente para que la cabecera fija no oculte el encabezado.
2. **Given** un artículo declara un repositorio complementario con URL válida (`http://` o `https://`), **When** el lector consulta el sumario lateral, **Then** ve el bloque "REPOSITORIO DEL PATRÓN" con el nombre del repositorio y un enlace externo seguro directo para abrirlo.
3. **Given** el cuerpo del artículo incluye bloques de código, **When** el lector pulsa "Copiar código" en la cabecera de un bloque, **Then** el contenido exacto del fragmento se copia al portapapeles y el botón confirma la acción de forma accesible ("Copiado") volviendo a "Copiar código" tras 2 segundos.
4. **Given** el cuerpo del artículo contiene elementos editoriales enriquecidos (citas destacadas, notas de campo con icono y paneles de métricas comparativas con valor nuevo frente a valor anterior tachado), **When** la página se renderiza, **Then** cada bloque mantiene su jerarquía visual propia del estilo "Atelier Digital" y resulta legible en escritorio, tableta y móvil.
5. **Given** un artículo incluye un esquema visual destacado de arquitectura o imagen de portada, **When** el lector recorre la zona entre la cabecera y el cuerpo, **Then** el bloque visual destacado se presenta enmarcado con leyenda descriptiva y se adapta sin recortes ni desbordamiento en pantallas estrechas.

---

### User Story 3 - Barra de Compartir en Redes Sociales, Lecturas Recomendadas y Llamada a Consultoría (Priority: P2)

Al finalizar la lectura, el visitante encuentra una barra editorial para compartir el artículo en redes sociales (X, LinkedIn, WhatsApp, Telegram y copia directa del enlace) con iconos monocromos finos en sintonía con la estética *Atelier Digital*, una sección "Cuaderno de Taller" con hasta dos lecturas recomendadas para continuar explorando el sitio, y un bloque de consulta orientado a fundadores y equipos técnicos con acceso directo al contacto.

**Why this priority**: Convierte el final de la lectura en difusión orgánica (compartir en redes), continuidad editorial (retención hacia otros ensayos) y oportunidad de contacto profesional, completando el ritmo narrativo de la pantalla de referencia.

**Independent Test**: Desplazarse hasta el final de un artículo, comprobar los botones de compartir en redes sociales (X, LinkedIn, WhatsApp, Telegram y copiar enlace) con sus iconos acordes a la paleta *Atelier Digital*, verificar que las tarjetas de lecturas recomendadas no incluyen el artículo actual y navegan correctamente a otros ensayos, y validar que el botón de consultoría dirige al flujo de contacto.

**Acceptance Scenarios**:

1. **Given** el lector llega al final de la columna de prosa, **When** inspecciona la barra de cierre del artículo, **Then** ve la invitación para compartir el ensayo junto con botones accesibles con iconos monocromos coherentes con la estética *Atelier Digital* para compartir en X, LinkedIn, WhatsApp y Telegram (enlaces `https://` seguros con el título y URL del artículo correctamente codificados, abiertos en pestaña externa con `rel="noopener noreferrer"`) y un botón para copiar el enlace con confirmación visual accesible (`aria-live`) durante 2 segundos.
2. **Given** existen otros artículos publicados en la web, **When** el lector alcanza la sección "Cuaderno de Taller — Lecturas recomendadas para continuar", **Then** visualiza hasta 2 tarjetas de otros artículos (excluyendo el artículo actual) con categoría, fecha, título, extracto acotado, tiempo de lectura y enlace "Leer ensayo →", además del acceso "Explorar todos los ensayos".
3. **Given** el lector alcanza el bloque inferior "Para Fundadores y Equipos Técnicos", **When** pulsa "Hablemos de tu proyecto", **Then** navega directamente hacia la ruta de contacto del sitio (`/contact`).

---

### User Story 4 - Artículo de Muestra Completo con Datos Ficticios de Referencia (Priority: P2)

Un desarrollador o revisor abre la web en local y dispone de un artículo ficticio completo y realista inspirado en *"Construyendo un pipeline de render sin frameworks: del canvas al buffer"* que ejercita todos los elementos de la vista rediseñada (esquema de arquitectura de 3 etapas, 5 secciones numeradas, cita destacada, 2 bloques de código con nombre de archivo, nota de campo, comparativa de 3 métricas y referencia de repositorio) para validar visual y funcionalmente toda la experiencia.

**Why this priority**: Permite inspeccionar y demostrar la vista de detalle al máximo nivel de riqueza desde el primer momento, tal como solicitó el usuario, sin depender de contenido incompleto.

**Independent Test**: Navegar al artículo ficticio recién generado desde la home o por su ruta directa y comprobar que cada una de las 5 secciones, el diagrama esquemático, los bloques de código copiables, la nota de campo, las métricas comparativas, el repositorio en el sumario y las lecturas recomendadas se muestran con datos coherentes.

**Acceptance Scenarios**:

1. **Given** el entorno local tiene los artículos de muestra disponibles, **When** se abre el artículo *"Construyendo un pipeline de render sin frameworks: del canvas al buffer"*, **Then** se renderiza con sus metadatos completos (categoría, número de cuaderno, fecha, tiempo de lectura, repositorio asociado), el esquema visual de arquitectura de 3 pasos y las 5 secciones numeradas.
2. **Given** el artículo ficticio se muestra en la vista de detalle, **When** el usuario interactúa con el sumario, los botones de copia de código y el botón de compartir, **Then** todas las interacciones funcionan de forma completa y sin contenido de relleno genérico ("Lorem ipsum").
3. **Given** existen artículos previos en el sitio con formato tradicional, **When** se abre cualquiera de esos artículos existentes, **Then** también se benefician automáticamente de la nueva vista editorial "Atelier Digital" sin romperse por ausencia de metadatos opcionales.

---

### Edge Cases & Resilience Scenarios

- **Slug inexistente o malformado (404)**: Si el visitante accede a un slug que no corresponde a ningún artículo publicado o contiene formato inválido, el sistema presenta una vista controlada de recurso no encontrado (404) con mensaje claro y enlace de retorno al catálogo de artículos.
- **Fallo de almacenamiento o fuente de contenido corrupta**: Si la capa de obtención de artículos falla por error de lectura/red o devuelve un registro con campos obligatorios ausentes (título, slug o cuerpo vacío), la vista captura el fallo en un límite de error (error boundary) y muestra un estado degradado recuperable con acción de reintento o retorno al inicio, sin exponer trazas técnicas internas.
- **Artículos existentes sin metadatos opcionales**: Cuando un artículo no define número de cuaderno, esquema de arquitectura o enlace de repositorio, esos bloques opcionales se omiten limpiamente sin dejar huecos vacíos ni errores visuales.
- **Artículos cortos sin encabezados de sección**: Si un artículo no tiene encabezados de nivel 2 suficientes para construir un sumario útil (0 encabezados), el sumario lateral se oculta de forma limpia permitiendo que la columna de lectura mantenga una proporción cómoda y centrada.
- **Sin otros artículos disponibles para recomendaciones**: Si solo existe un artículo publicado, la sección de lecturas recomendadas se oculta limpiamente en lugar de mostrar una cuadrícula vacía o recomendar el mismo artículo.
- **Avatar del autor ausente o imagen rota**: Si la URL del avatar no está definida o falla al cargar, se renderiza un distintivo tipográfico con las iniciales del autor manteniendo las dimensiones del bloque sin iconos de imagen rota ni saltos de diseño.
- **Límites de validación de metadatos y enlaces externos**: Las URLs externas (como el enlace de repositorio) deben validarse contra esquemas seguros (`http://` o `https://`), descartando enlaces malformados o inseguros (`javascript:`). Los enlaces de compartir en redes sociales deben construirse con codificación URL segura sobre la URL canónica y título del artículo. Si un esquema de arquitectura se declara con 0 etapas, el bloque visual se omite limpiamente. El listado de lecturas recomendadas se acota estrictamente al rango `[0..2]` y nunca incluye el slug del artículo actual.
- **Bloques de código muy anchos o tablas extensas en móvil**: El contenido ancho permite desplazamiento horizontal contenido dentro de su propio marco sin provocar scroll horizontal en la página completa.
- **Acceso al portapapeles restringido**: Si el navegador bloquea la escritura directa en el portapapeles al pulsar "Compartir" o "Copiar código", el sistema evita fallos silenciosos, intenta el mecanismo de respaldo seguro o muestra un aviso visible no bloqueante ("No se pudo copiar automáticamente") durante 3 segundos.
- **Estados de carga y estabilidad visual**: En cargas diferidas o transiciones de ruta, la vista preserva proporciones reservadas (esqueleto o renderizado estático/SSR) evitando saltos bruscos de diseño (CLS).
- **Preferencia de movimiento reducido**: Los usuarios con reducción de movimiento activada experimentan transiciones instantáneas o mínimas al desplazarse desde el sumario o interactuar con enlaces y tarjetas.

**Resilience Acceptance Scenarios**:

1. **Given** la fuente de contenido de artículos devuelve un error de lectura o datos obligatorios corruptos, **When** un visitante intenta abrir un artículo, **Then** la aplicación muestra un estado de error editorial controlado con opción de volver al listado de artículos y sin pantalla en blanco ni trazas internas.
2. **Given** el navegador deniega el permiso de escritura al portapapeles, **When** el visitante pulsa "Compartir" o "Copiar código", **Then** el botón informa de forma accesible que no se pudo copiar automáticamente sin lanzar excepciones no capturadas.
3. **Given** un artículo incluye una URL de repositorio con esquema inseguro o malformado, **When** se normaliza la entidad del artículo para su renderizado, **Then** el enlace inválido se descarta y la tarjeta de repositorio no se muestra.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST rediseñar la vista de detalle de artículo siguiendo la identidad visual "Atelier Digital" y la estructura editorial de la pantalla de referencia *"Artículo: Pipeline de Render sin Frameworks"*, reutilizando la cabecera y el pie de página globales del sitio.
- **FR-002**: La cabecera del artículo MUST mostrar un enlace de retorno al listado de artículos ("Volver a todos los artículos"), una etiqueta de categoría (y número de cuaderno opcional), el titular principal con soporte para énfasis tipográfico en cursiva, el resumen/entradilla y una barra de metadatos con autor (avatar, nombre y rol), fecha de publicación formateada, tiempo de lectura estimado y botón "Compartir".
- **FR-003**: El botón "Compartir" MUST copiar la URL canónica/actual del artículo al portapapeles y mostrar confirmación visual accesible ("¡Enlace copiado!") con retorno automático al estado normal.
- **FR-004**: El sistema MUST soportar un bloque visual destacado opcional entre la cabecera y el cuerpo del artículo capaz de presentar un diagrama esquemático estructurado de arquitectura (título, versión, etapas con métricas y leyenda inferior) o una imagen destacada de portada, omitiéndose limpiamente cuando el artículo no lo incluye.
- **FR-005**: El cuerpo del artículo MUST presentar una disposición editorial de dos columnas en escritorio (sumario lateral fijo + columna de prosa) que se reorganiza de forma fluida en pantallas estrechas sin desbordamiento horizontal.
- **FR-006**: El sumario lateral ("Sumario del Ensayo") MUST generarse a partir de las secciones principales del artículo, mostrar el total de secciones, numerar cada entrada (`01`, `02`, ...) y permitir navegar directamente a cada sección del texto; además MUST mostrar la tarjeta "REPOSITORIO DEL PATRÓN" cuando el artículo incluya metadatos de repositorio.
- **FR-007**: La columna de lectura MUST soportar con estilo editorial coherente todos los elementos de prosa técnica presentes en la referencia: encabezados numerados, párrafos de entrada y cuerpo, código en línea, citas destacadas con borde de acento, bloques de código con cabecera de archivo y botón "Copiar código" con confirmación ("Copiado"), notas de campo destacadas y paneles comparativos de métricas (valor nuevo, valor previo tachado y mejora).
- **FR-008**: Al concluir la prosa, la vista MUST mostrar una barra editorial de compartir en redes sociales con invitación clara y botones accesibles con iconos monocromos finos en sintonía con la paleta *Atelier Digital* para compartir el artículo en X, LinkedIn, WhatsApp y Telegram (generando enlaces de intención de compartido `https://` seguros con título y URL codificados) junto a un botón de copiar enlace con confirmación accesible.
- **FR-009**: La vista MUST incluir la sección "Cuaderno de Taller — Lecturas recomendadas para continuar" con hasta 2 tarjetas de otros artículos publicados (excluyendo el artículo actual) y un enlace hacia el catálogo completo de artículos.
- **FR-010**: La vista MUST incluir el bloque inferior de consultoría ("Para Fundadores y Equipos Técnicos") con llamada a la acción ("Hablemos de tu proyecto") dirigida a la ruta de contacto del sitio.
- **FR-011**: El sistema MUST incluir un artículo ficticio completo y realista basado en *"Construyendo un pipeline de render sin frameworks: del canvas al buffer"* (con 5 secciones, esquema visual de arquitectura, cita destacada, 2 bloques de código, nota de campo, panel comparativo de 3 métricas y repositorio asociado) para disponer de contenido rico y verificable en la vista de artículo.
- **FR-012**: Todos los artículos existentes del sitio MUST seguir siendo accesibles en sus rutas actuales y renderizarse correctamente bajo la nueva vista sin requerir migración obligatoria de metadatos opcionales.
- **FR-013**: El sistema MUST manejar de forma explícita y controlada los slugs inexistentes o malformados (estado editorial 404 con enlace de retorno) y los fallos de lectura de la fuente de contenido (estado de error recuperable mediante límite de error, sin exponer trazas técnicas).
- **FR-014**: El sistema MUST validar las invariantes de entrada y metadatos antes del renderizado: exigir título, slug y cuerpo no vacíos; aceptar únicamente esquemas URL seguros (`http://` o `https://`) en enlaces externos de repositorio; codificar de forma segura la URL canónica y el título en los enlaces de compartir en redes sociales; acotar las lecturas recomendadas a un máximo de 2 excluyendo el artículo actual; y proveer un respaldo tipográfico (iniciales) cuando el avatar del autor no esté disponible.

### Architectural Boundaries

La implementación de esta funcionalidad MUST respetar estrictamente los límites de Clean Architecture y organización por vertical slice (`src/features/<slice>/`), manteniendo la especificación desacoplada de detalles concretos de infraestructura o framework:

- **Domain (`domain/`)**: Contiene exclusivamente entidades puras del dominio (`Artículo Editorial Detallado`, `Entrada de Sumario`, `Bloque de Evidencia Editorial`, `Lectura Recomendada`) y reglas/invariantes puras (validación de campos obligatorios y URLs seguras, generación determinista del sumario a partir de secciones, selección y acotado `[0..2]` de lecturas recomendadas excluyendo el artículo actual). Cero dependencias externas, de UI o de infraestructura.
- **Application (`application/`)**: Define los casos de uso (por ejemplo, obtener el detalle completo de un artículo por slug junto a su sumario y recomendaciones) y los puertos/contratos de repositorio (interfaces abstractas) que desacoplan la lógica de aplicación del origen real de los artículos. Depende únicamente de `domain/`.
- **Infrastructure (`infrastructure/`)**: Implementa los adaptadores concretos del puerto de repositorio (lectura de artículos existentes y del artículo de muestra), mapeando datos externos a entidades de dominio validadas y traduciendo fallos de lectura/almacenamiento a errores tipados de aplicación/dominio.
- **UI & Delivery (`ui/` y capa de rutas del framework)**: Componentes presentacionales atómicos (un componente por archivo) que reciben contratos de vista listos para renderizar, más una capa de enrutamiento delgada que invoca los casos de uso de `application/` y traduce los resultados (`Ok`, `NotFound`, `StorageError`) a la respuesta visual correspondiente. Prohibido acceder directamente a infraestructura o variables de entorno desde componentes de UI.

### Key Entities

- **Artículo Editorial Detallado**: Representa un ensayo o guía técnica completa con título (y frase destacada opcional), slug, fecha de publicación, extracto/entradilla, categoría, tiempo de lectura, autor (nombre, rol y avatar), cuerpo estructurado en secciones, y metadatos enriquecidos opcionales (número de cuaderno de taller, esquema visual de arquitectura o portada y repositorio complementario).
- **Entrada de Sumario (TOC)**: Elemento navegable derivado de cada sección principal del artículo, compuesto por índice ordinal formateado (`01`, `02`, ...), título de sección e identificador de ancla.
- **Bloque de Evidencia Editorial**: Elemento visual incrustado en el cuerpo del artículo para elevar la comprensión técnica — cita destacada, fragmento de código copiable con nombre de archivo, nota de campo o panel comparativo de métricas (etiqueta, valor optimizado, valor de referencia y resumen de mejora).
- **Lectura Recomendada**: Resumen enlazable de otro artículo publicado (categoría, fecha, título, extracto breve y tiempo de lectura) seleccionado para fomentar la continuidad de lectura.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las secciones definidas en la pantalla de referencia *"Artículo: Pipeline de Render sin Frameworks"* (cabecera con metadatos y compartir, visual destacado de arquitectura, sumario lateral fijo con tarjeta de repositorio, prosa enriquecida con citas/código/notas/métricas, barra de compartir en redes sociales, lecturas recomendadas y CTA de consultoría) se renderizan correctamente en escritorio (1280px+), tableta (768px) y móvil (375px) con 0 píxeles de desbordamiento horizontal.
- **SC-002**: Un lector puede saltar a cualquier sección del artículo de muestra mediante el sumario en 1 clic, copiar cualquier bloque de código o el enlace del artículo en 1 clic con confirmación visible inmediata, y navegar a una lectura recomendada en 1 clic.
- **SC-003**: El artículo ficticio de referencia contiene 5 secciones completas con contenido técnico realista en español, 1 esquema de arquitectura de 3 etapas, al menos 2 bloques de código copiables, 1 cita destacada, 1 nota de campo y 1 comparativa de 3 métricas sin texto de relleno genérico.
- **SC-004**: Todos los textos, metadatos, bloques de código, insignias y controles interactivos cumplen con contraste accesible WCAG AA y navegación completa por teclado, con 0 errores críticos o graves de accesibilidad.
- **SC-005**: El 100% de los artículos previamente existentes en el sitio continúan abriéndose y mostrándose sin errores ni regresiones en las pruebas automatizadas del proyecto.

## Assumptions

- La vista de detalle de artículo hereda el sistema de diseño "Atelier Digital" (modo oscuro, paleta cálida pizarra/ocre/salvia y familia tipográfica Newsreader, Epilogue y JetBrains Mono) y la cabecera/pie globales ya establecidos en la feature `001-atelier-digital-home`.
- Por preferencia explícita del usuario, el bloque inferior de cierre de prosa (que en la pantalla original de Stitch mostraba enlaces de discusión en GitHub/X) se sustituye por botones de compartir el artículo en redes sociales (X, LinkedIn, WhatsApp, Telegram y copia de enlace) con iconos monocromos finos acordes a la estética *Atelier Digital*, sin widgets de comentarios de terceros.
- El artículo ficticio se integrará junto al conjunto de artículos de muestra/semilla existentes para que pueda abrirse de inmediato en desarrollo sin interferir con futuros artículos reales del autor.
- Las recomendaciones de "Cuaderno de Taller" se seleccionan automáticamente a partir de los demás artículos publicados disponibles (priorizando afinidad de categoría o fecha más reciente) sin necesidad de curación manual obligatoria.
- El texto del CTA de consultoría ("Hablemos de tu proyecto") enlaza al flujo de contacto existente de la web (`/contact`).
