# Feature Specification: Vista Editorial de Servicios y Tarifas (Atelier Digital)

**Feature Branch**: `003-services-view`

**Created**: 2026-12-15

**Status**: Draft

**Input**: User description: "Quiero cambiar el aspecto de la vista de mis servicios de la web. Para ello ve al proyecto de Stitch con id 12272469667348468104 en la screen 'Servicios y Tarifas'"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Cabecera Editorial, Disponibilidad en Vivo y Principios de Trabajo (Priority: P1)

Un fundador, CTO o responsable técnico accede a la vista de Servicios desde la navegación principal o desde la portada del sitio y percibe de inmediato la propuesta de valor bajo la identidad editorial "Atelier Digital": una cabecera con contexto de consultoría y referencia de tarifario, titular principal con énfasis tipográfico, entradilla directa de ingeniero a fundador, una tarjeta de estado de disponibilidad del Atelier con garantías operativas (tiempo de respuesta y opción de confidencialidad) y la sección de los tres pilares fundacionales que explican el modelo de trabajo.

**Why this priority**: Establece la diferenciación frente a agencias tradicionales, comunica la disponibilidad real y fija la confianza inicial antes de que el visitante evalúe las modalidades de contratación.

**Independent Test**: Abrir la vista de servicios en escritorio y móvil, comprobar que la cabecera editorial, la tarjeta de estado de disponibilidad con sus garantías operativas y los tres pilares fundacionales se muestran completos, legibles y coherentes con el sistema visual del sitio, y verificar que la navegación principal resalta la sección activa.

**Acceptance Scenarios**:

1. **Given** un visitante navega desde cualquier página del sitio o desde el bloque de servicios de la portada, **When** pulsa en el enlace de Servicios o en "Ver servicios y disponibilidad", **Then** accede a la vista dedicada de Servicios y Tarifas con la cabecera y pie de página globales del sitio intactos y el elemento "Servicios" marcado como sección activa.
2. **Given** la vista de Servicios termina de cargar, **When** el visitante inspecciona la sección de apertura, **Then** visualiza la barra superior de contexto ("Para Clientes & Fundadores — Oferta de Consultoría" y "Tarifario & Modalidades N° 03"), el titular principal con énfasis en cursiva, la entradilla descriptiva y la tarjeta de disponibilidad ("Estado del Atelier") con el indicador de disponibilidad actual (`disponible`, `limitado` o `completo`), el compromiso de respuesta inicial ("< 24h laborables") y la mención al acuerdo NDA previo.
3. **Given** el visitante continúa hacia la sección "01 / Principios Fundacionales — Por qué este modelo de trabajo", **When** recorre los pilares en escritorio y móvil, **Then** visualiza los 3 pilares ("Trato directo de ingeniero a fundador", "Código como activo duradero" y "Rendimiento tangible & táctil") con su icono, descripción y etiqueta de cierre correspondiente, organizados en 3 columnas en escritorio y apilados sin desbordamiento horizontal en móvil.

---

### User Story 2 - Exploración y Selección de Modalidades de Contratación (Priority: P1)

El visitante compara las cuatro modalidades de contratación transparente ("Auditoría & Optimización", "Sprint de Arquitectura & Prototipado", "Acompañamiento Técnico & Fractional Lead" y "AI Partner & Automatización Pragmática"), identifica con claridad la modalidad más demandada, revisa los cuatro entregables concretos de cada opción y puede saltar directamente a la sección de contacto desde cualquiera de las tarjetas.

**Why this priority**: Es el núcleo comercial de la página: permite al cliente potencial entender rápidamente qué servicios se ofrecen, qué incluye exactamente cada modalidad y cómo dar el siguiente paso.

**Independent Test**: Recorrer la sección "02 / Tarifas Transparentes — Modelos de Contratación", verificar las 4 tarjetas con sus etiquetas de modalidad (A, B, C, D), la distinción visual de la Modalidad B ("Modalidad más demandada"), los 4 entregables por tarjeta y comprobar que cada botón de acción desplaza suavemente hacia la sección de contacto directa de la página.

**Acceptance Scenarios**:

1. **Given** un visitante llega a la sección "02 / Tarifas Transparentes — Modelos de Contratación", **When** inspecciona la parrilla de servicios, **Then** visualiza el texto introductorio de precios cerrados y las 4 modalidades (A: Auditoría & Optimización, B: Sprint de Arquitectura & Prototipado, C: Acompañamiento Técnico & Fractional Lead, D: AI Partner & Automatización Pragmática) en una distribución adaptable (4 columnas en escritorio ancho, 2 en tableta y 1 en móvil).
2. **Given** las 4 modalidades están visibles, **When** el visitante compara la jerarquía visual entre tarjetas, **Then** la Modalidad B destaca de forma inequívoca con el distintivo superior "Modalidad más demandada", mayor elevación visual y botón de acción con acento principal.
3. **Given** el visitante decide interesarse por una modalidad concreta, **When** pulsa el botón de acción de cualquiera de las 4 tarjetas ("Solicitar Auditoría", "Reservar Sprint de Arquitectura", "Consultar Disponibilidad" o "Solicitar AI Partner"), **Then** la vista desplaza suavemente hacia el ancla del bloque de contacto directo al final de la página (o de forma instantánea si `prefers-reduced-motion` está activo) con compensación de margen superior suficiente para dejar el titular completamente visible bajo la cabecera fija.

---

### User Story 3 - Metodología de Ejecución, Criterios de Encaje y Preguntas Frecuentes (Priority: P2)

Antes de escribir o agendar una llamada, el cliente potencial entiende exactamente cómo será el proceso de trabajo en cuatro etapas cronológicas ("Filtro de Ajuste", "Propuesta Cerrada", "Ejecución & Demos" y "Entrega & Soporte"), evalúa de forma honesta si su proyecto encaja mediante una comparativa simétrica ("Encajamos a la perfección si:" frente a "No soy tu opción ideal si:") y resuelve sus dudas operativas habituales mediante un bloque desplegable de preguntas frecuentes.

**Why this priority**: Reduce la fricción previa al contacto y filtra consultas no alineadas, ahorrando tiempo tanto al fundador como al consultor.

**Independent Test**: Verificar las 4 etapas numeradas con su métrica de duración/cadencia, comprobar la comparativa de 2 columnas con 4 criterios positivos y 4 criterios negativos, y probar la expansión y contracción de las 5 preguntas frecuentes tanto con ratón/tacto como con teclado.

**Acceptance Scenarios**:

1. **Given** el visitante recorre la sección "03 / Metodología de Ejecución — Qué esperar al trabajar conmigo", **When** revisa el proceso, **Then** visualiza 4 tarjetas numeradas (`01` a `04`) con título, descripción y pie de duración/cadencia ("DURACIÓN: 30 MINUTOS", "PLAZO: 48 HORAS", "CADENCIA: SEMANAL", "GARANTÍA: 30 DÍAS").
2. **Given** el visitante alcanza la sección "04 / Calificación de Interés — Criterios de Selección Mutua", **When** inspecciona las columnas de encaje, **Then** distingue visualmente la columna afirmativa ("Encajamos a la perfección si:", con indicador positivo y 4 puntos numerados) frente a la columna de descarte ("No soy tu opción ideal si:", con indicador de alerta y 4 puntos numerados).
3. **Given** el visitante consulta la sección "05 / Claridad Operativa — Preguntas Frecuentes" (con las 5 preguntas inicialmente contraídas por defecto), **When** pulsa o activa con teclado (`Enter` o `Espacio`) cualquiera de las 5 preguntas (forma de pago, propiedad intelectual, integración con equipos, ampliaciones de alcance y enfoque de AI Partner), **Then** la respuesta correspondiente se despliega o contrae de forma independiente, con rotación del indicador visual y estado accesible actualizado (`aria-expanded` y asociación `aria-controls`).

---

### User Story 4 - Bloque de Contacto Directo y Sello Editorial del Autor (Priority: P2)

Al concluir la página, el visitante encuentra un bloque de cierre ("Atelier Directo — Conversemos sobre tu visión técnica.") que ofrece vías directas e inmediatas para iniciar conversación (correo electrónico oficial y acceso para agendar una llamada de 20 minutos), junto a las condiciones administrativas clave (facturación en la UE, divisas aceptadas y firma de NDA) y una tarjeta de presentación humana del autor con su fotografía, rol, cita editorial, zona horaria base y estado de disponibilidad.

**Why this priority**: Convierte el interés generado a lo largo de la página en una conversación real y refuerza el posicionamiento de trato directo y personal.

**Independent Test**: Desplazarse hasta el bloque final de contacto, verificar que el botón de correo electrónico apunta a la dirección oficial del sitio, que el botón "Agendar llamada de 20 min" conduce a un destino funcional de contacto/agenda sin enlaces muertos, y comprobar la presencia y legibilidad de la tarjeta de autor con respaldo visual si falla la imagen.

**Acceptance Scenarios**:

1. **Given** el visitante llega al bloque final de contacto directo, **When** inspecciona las acciones disponibles, **Then** visualiza el botón principal de correo electrónico directo (`mailto:hola@victoraunon.com`), el botón secundario "Agendar llamada de 20 min" dirigido por defecto a `/contact` (o a una URL externa `https://` validada si está configurada), y las notas operativas ("Facturación directa en la UE", "Pagos en EUR / USD / Stablecoins", "Firma de NDA estándar").
2. **Given** el visitante observa la tarjeta de sello personal del autor, **When** la página se renderiza, **Then** muestra la fotografía de Víctor Auñón (o un distintivo tipográfico con sus iniciales si la imagen no está disponible), su nombre, el subtítulo "Ingeniero & Consultor Principal", su cita editorial, la ubicación "BASE: ESPAÑA (CET)" y el estado de disponibilidad sincronizado con la cabecera.
3. **Given** el visitante utiliza navegación por teclado o lector de pantalla en toda la vista, **When** recorre los enlaces, botones y preguntas frecuentes, **Then** cada elemento interactivo presenta foco visible, contraste suficiente y orden de tabulación lógico.

---

### Resilience Acceptance Scenarios

1. **Given** se produce un fallo de lectura, almacenamiento o validación crítica al cargar el catálogo de servicios, **When** un visitante accede a `/services`, **Then** la vista presenta un estado de error editorial controlado con mensaje comprensible, opción de reintento y enlace de respaldo a `/contact`, sin pantallas en blanco ni exposición de trazas técnicas internas.
2. **Given** la fotografía de perfil del autor no está disponible o falla su carga de red, **When** se renderiza la tarjeta de sello personal en el bloque de contacto directo, **Then** se muestra un distintivo tipográfico limpio con las iniciales del autor (`VA`) manteniendo las dimensiones exactas del contenedor (sin desplazamiento de diseño ni icono de imagen rota).
3. **Given** la configuración del enlace externo para agendar llamada contiene una URL malformada o un esquema inseguro (como `javascript:` o `data:`), **When** el dominio valida el perfil de contacto, **Then** rechaza la URL insegura y redirige de forma segura el botón "Agendar llamada de 20 min" al destino interno por defecto (`/contact`).
4. **Given** el estado de disponibilidad del consultor cambia a `limitado` o `completo` en la fuente de datos única, **When** el visitante inspecciona tanto la tarjeta "Estado del Atelier" de la cabecera como la tarjeta de sello personal al final de la página, **Then** ambos bloques reflejan exactamente el mismo estado y tono semántico (desactivando la animación de pulso en estado `completo`), manteniendo activas las vías de contacto para consultas futuras o lista de espera.

---

### Edge Cases & Resilience Scenarios

- **Fotografía del autor no disponible o fallo de carga**: Si la imagen de perfil en la tarjeta de sello editorial falla al cargar o no está disponible, se muestra un respaldo tipográfico limpio con las iniciales del autor (`VA`) manteniendo las dimensiones exactas del contenedor sin iconos de imagen rota ni saltos de diseño (`CLS = 0`).
- **Cambio de estado de disponibilidad (`disponible` / `limitado` / `completo`)**: Si el consultor pasa de disponible a disponibilidad limitada o agenda completa, tanto la tarjeta "Estado del Atelier" de la cabecera como el indicador de estado de la tarjeta de sello editorial reflejan el mismo estado coherente y tono semántico desde una única fuente de datos; en estado `completo` la animación de pulso se desactiva y los CTA de contacto permanecen disponibles para lista de espera.
- **Navegación a anclas internas bajo cabecera fija**: Al pulsar el botón de cualquier modalidad para desplazarse hacia la sección de contacto directo, el desplazamiento mantiene una compensación de margen superior suficiente para que la cabecera fija no tape el título de la sección.
- **Pantallas estrechas y textos largos en la parrilla de 4 modalidades**: En dispositivos móviles (375 px) y tabletas (768 px), las 4 tarjetas de modalidades, las 4 etapas de metodología y las 2 columnas de criterios se adaptan sin provocar desplazamiento horizontal de la página (`0 px` overflow) ni truncar entregables.
- **Preferencia de movimiento reducido (`prefers-reduced-motion`)**: Cuando el usuario tiene activada la preferencia de reducción de movimiento del sistema, las animaciones de pulso en los indicadores de disponibilidad, transiciones de despliegue de preguntas frecuentes y desplazamientos suaves se desactivan o ejecutan de forma instantánea respetando la accesibilidad.
- **Fallo de carga, almacenamiento o datos corruptos del catálogo de servicios**: Si la fuente de datos de servicios falla al leer o incumple las invariantes obligatorias de dominio, un límite de error controlado presenta un estado editorial degradado con opción de reintento y enlace de respaldo a `/contact`, sin pantallas en blanco ni detalles técnicos internos.
- **Validación estricta de URLs y correo electrónico**: El enlace de reserva de llamada únicamente acepta rutas internas relativas válidas (por defecto `/contact`) o URLs externas con esquema `https://`; cualquier esquema inseguro (`javascript:`, `data:`, `http://` no seguro) o cadena malformada es rechazada por validación de dominio con respaldo seguro a `/contact`. El correo oficial debe cumplir validación de formato válido.
- **Invariantes de cardinalidad y campos opcionales vacíos**: El dominio exige exactamente 3 pilares fundacionales, 4 modalidades de servicio (con 4 entregables no vacíos cada una y como máximo 1 modalidad destacada), 4 etapas de ejecución, 2 grupos de criterios de encaje (4 positivos y 4 negativos) y 5 preguntas frecuentes con pregunta y respuesta no vacías. Los campos opcionales ausentes (como insignia de modalidad no destacada o enlace externo de agenda) se omiten limpiamente sin huecos visuales.
- **Estabilidad de diseño y carga (CLS)**: Los contenedores de retrato, indicadores de estado y acordeón de preguntas frecuentes reservan dimensiones estables para evitar desplazamientos acumulativos de diseño durante la carga o interacción.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST ofrecer una vista dedicada de Servicios y Tarifas accesible desde la ruta principal de servicios del sitio, reutilizando la cabecera y el pie de página globales bajo la identidad visual "Atelier Digital".
- **FR-002**: La navegación global del sitio (escritorio y menú móvil) y la llamada a la acción principal del bloque de servicios en la portada ("Ver servicios y disponibilidad") MUST enlazar a la nueva vista dedicada de Servicios, mostrando estado activo en el enlace de navegación cuando el visitante se encuentra en dicha vista.
- **FR-003**: La cabecera editorial de la vista MUST incluir la barra superior de contexto ("Para Clientes & Fundadores — Oferta de Consultoría" y "Tarifario & Modalidades N° 03"), el titular principal con énfasis tipográfico en cursiva, el párrafo introductorio y la tarjeta "Estado del Atelier" con estado de disponibilidad actual y las dos garantías operativas ("Respuesta inicial: < 24h laborables" y "Acuerdo NDA previo disponible").
- **FR-004**: La vista MUST presentar la sección "01 / Principios Fundacionales — Por qué este modelo de trabajo" con los 3 pilares de artesanía (trato directo, código como activo duradero y rendimiento tangible), incluyendo icono, titular, descripción y etiqueta inferior en cada tarjeta.
- **FR-005**: La vista MUST presentar la sección "02 / Tarifas Transparentes — Modelos de Contratación" con las 4 modalidades de servicio (Modalidad A: Auditoría & Optimización, Modalidad B: Sprint de Arquitectura & Prototipado, Modalidad C: Acompañamiento Técnico & Fractional Lead, Modalidad D: AI Partner & Automatización Pragmática), cada una con 4 entregables concretos y un botón de acción dirigido a la sección de contacto directo.
- **FR-006**: La Modalidad B ("Sprint de Arquitectura & Prototipado") MUST destacarse visualmente como opción recomendada mediante la etiqueta superior "Modalidad más demandada", mayor jerarquía visual de superficie y botón de acción con acento principal.
- **FR-007**: La vista MUST incluir la sección "03 / Metodología de Ejecución — Qué esperar al trabajar conmigo" con las 4 etapas numeradas (`01` Filtro de Ajuste, `02` Propuesta Cerrada, `03` Ejecución & Demos, `04` Entrega & Soporte) y su indicación de duración, plazo, cadencia o garantía.
- **FR-008**: La vista MUST incluir la sección "04 / Calificación de Interés — Criterios de Selección Mutua" con una comparativa en dos bloques diferenciados visualmente: 4 criterios de encaje positivo ("Encajamos a la perfección si:") y 4 criterios de descarte ("No soy tu opción ideal si:").
- **FR-009**: La vista MUST incluir la sección "05 / Claridad Operativa — Preguntas Frecuentes" con las 5 preguntas y respuestas operativas (forma de pago, propiedad intelectual, integración con equipos, ampliaciones de alcance y enfoque de AI Partner) presentadas como elementos desplegables accesibles por puntero y teclado.
- **FR-010**: La vista MUST cerrar con el bloque "Atelier Directo — Conversemos sobre tu visión técnica." compuesto por la invitación al contacto, botón principal de correo electrónico dirigido a la dirección oficial del sitio (`mailto:hola@victoraunon.com`), botón secundario "Agendar llamada de 20 min" dirigido por defecto a `/contact` (o a una URL externa `https://` validada cuando esté configurada), notas de facturación/NDA y la tarjeta de sello personal de Víctor Auñón con fotografía (y respaldo por iniciales `VA`), rol, cita editorial, ubicación base y estado de disponibilidad sincronizado.
- **FR-011**: Todos los elementos de contenido estructurado de la vista (estado de disponibilidad, pilares, modalidades, etapas de metodología, criterios de encaje, preguntas frecuentes y datos de contacto/autor) MUST definirse mediante un modelo de dominio claro y centralizado que mantenga consistencia entre secciones y valide invariantes deterministas: formato válido de correo, esquema seguro (`https://` o ruta relativa `/contact`) para reserva de llamada, colecciones no vacías con cardinalidad esperada (3 pilares, 4 modalidades con 4 entregables y máximo 1 destacada, 4 etapas, 2 grupos de 4 criterios y 5 preguntas frecuentes) y estado de disponibilidad perteneciente al conjunto `{disponible, limitado, completo}`.
- **FR-012**: La vista MUST respetar las preferencias de accesibilidad y movimiento reducido del usuario (`prefers-reduced-motion`), garantizar contraste legible (WCAG AA) en todos los textos y controles, mantener estabilidad visual sin saltos de diseño y ofrecer una experiencia sin desbordamiento horizontal en móvil, tableta y escritorio.
- **FR-013**: Ante un fallo de carga, almacenamiento o validación crítica del catálogo de servicios, la vista MUST capturar el error de forma controlada y mostrar un estado editorial degradado con opción de reintento y enlace directo a `/contact`, sin pantallas en blanco ni exposición de detalles técnicos internos.
- **FR-014**: Si la imagen de retrato del autor no está disponible o falla su carga, la tarjeta de sello personal MUST renderizar un distintivo tipográfico con las iniciales del autor preservando las dimensiones exactas del contenedor para evitar iconos rotos o saltos de diseño.

### Architectural Boundaries

La implementación de esta funcionalidad MUST organizarse como un vertical slice autocontenido siguiendo Clean Architecture con dependencia estrictamente unidireccional:

- **Domain (`domain/`)**: Entidades puras, objetos de valor e invariantes del catálogo de servicios (`AtelierAvailability`, `CraftsmanshipPillar`, `ServiceModality`, `ExecutionStep`, `FitCriterionGroup`, `FaqEntry`, `DirectContactProfile`), validación de esquemas URL/email y reglas de cardinalidad. Sin dependencias de aplicación, infraestructura, interfaz de usuario ni framework de enrutamiento.
- **Application (`application/`)**: Casos de uso (p. ej. obtención y validación de la vista completa de servicios) y puertos de repositorio/configuración (interfaces) sin acoplamiento a fuentes de datos concretas ni componentes visuales.
- **Infrastructure (`infrastructure/`)**: Adaptadores que implementan los puertos de repositorio (catálogo estructurado de servicios, lectura de configuración tipada centralizada para enlaces opcionales de agenda y mapeo de errores tipados), sin filtrar detalles de transporte o almacenamiento hacia el dominio o la UI.
- **UI & Delivery (`ui/` y capa fina de enrutamiento)**: Componentes presentacionales atómicos (un componente por archivo), controles accesibles de acordeón y navegación de anclas, y una ruta de entrega delgada (`/services`) que únicamente invoca el caso de uso de aplicación y gestiona el estado de error editorial. Ningún componente UI ni capa de dominio puede leer variables de entorno directamente; toda configuración opcional debe provenir de la configuración tipada centralizada.

### Key Entities *(include if feature involves data)*

- **AtelierAvailability**: Representa el estado operativo actual del consultor: indicador de disponibilidad (disponible / limitado / completo), mensaje descriptivo de ventana temporal, etiqueta resumida para la tarjeta de autor, tiempo de respuesta inicial y disponibilidad de NDA.
- **CraftsmanshipPillar**: Representa cada principio fundacional del modelo de trabajo: identificador, icono semántico, título, descripción y etiqueta de cierre.
- **ServiceModality**: Representa una modalidad de contratación: código de modalidad (A–D), título, resumen de encaje, indicador de modalidad destacada con texto de insignia opcional, lista de entregables concretos y texto de llamada a la acción.
- **ExecutionStep**: Representa una etapa de la metodología de ejecución: número de orden (`01`–`04`), título, descripción y etiqueta de duración/cadencia/garantía.
- **FitCriterionGroup**: Representa las dos listas de selección mutua (positiva y negativa), cada una con su título, tono semántico y elementos numerados.
- **FaqEntry**: Representa una pregunta frecuente operativa: identificador, pregunta, respuesta y estado inicial de apertura.
- **DirectContactProfile**: Representa la información de contacto y el sello editorial del autor: dirección de correo oficial, destino de reserva de llamada, condiciones administrativas, nombre, rol, cita editorial, ubicación/zona horaria e imagen de retrato con iniciales de respaldo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un visitante puede acceder a la vista de Servicios desde la navegación principal o la portada en 1 clic y comprender las 4 modalidades de contratación y la disponibilidad actual en menos de 60 segundos.
- **SC-002**: El 100% de las 7 secciones editoriales definidas en la pantalla de referencia "Servicios y Tarifas" (cabecera y disponibilidad, principios, modalidades, metodología, criterios de encaje, preguntas frecuentes y contacto directo con sello de autor) están presentes y fieles en jerarquía visual y contenido.
- **SC-003**: El 100% de los controles interactivos (botones de modalidades hacia contacto, 5 preguntas frecuentes desplegables, correo directo y enlace para agendar llamada) funcionan sin enlaces muertos y son completamente operables mediante teclado y lectores de pantalla.
- **SC-004**: La vista alcanza 0 errores críticos de accesibilidad y 0 desbordamientos horizontales en anchos de pantalla de móvil (375 px), tableta (768 px) y escritorio (1280 px y superiores).
- **SC-005**: Los indicadores de disponibilidad mostrados en la cabecera y en la tarjeta final del autor permanecen 100% sincronizados al actualizar un único dato de estado.

## Assumptions

- **Ruta de la vista**: La vista dedicada de servicios se publicará en la ruta `/services` para mantener coherencia con las rutas existentes del sitio (`/about`, `/contact`, `/posts`, `/privacy`, `/legal`, `/cookies`), manteniendo las etiquetas visibles en español ("Servicios").
- **Dirección de correo oficial**: Aunque la pantalla de referencia en Stitch muestra `victor@audion.dev` como texto de ejemplo, se utilizará la dirección oficial del sitio (`hola@victoraunon.com`) ya configurada en la metadata del proyecto.
- **Acción "Agendar llamada de 20 min"**: En lugar de un enlace vacío (`#`) como en el prototipo de Stitch, el botón dirigirá por defecto a la página de contacto existente del sitio (`/contact`), dejando preparado el modelo para enlazar una herramienta externa de calendario si el propietario decide configurarla en el futuro.
- **Ventana temporal de disponibilidad**: En lugar de mostrar una fecha pasada fija del prototipo ("Q2-Q3 2025"), el estado de disponibilidad reflejará una ventana vigente y fácilmente actualizable desde los datos de configuración del servicio (por ejemplo, "Disponible para 1 nuevo proyecto").
- **Bloque resumen de la portada**: El bloque resumen de servicios en la página de inicio se conserva como escaparate breve, actualizando su acción principal ("Ver servicios y disponibilidad") para dirigir a la nueva vista dedicada `/services` en lugar de `/contact`.
- **Tarifas cerradas sin cifras públicas**: Al igual que en la pantalla de referencia de Stitch, las modalidades muestran alcance, entregables y compromiso de presupuesto cerrado tras la llamada de ajuste, sin publicar importes fijos en la tarjeta.
