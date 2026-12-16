# Feature Specification: Vista Editorial Sobre Mí & Trayectoria (Atelier Digital)

**Feature Branch**: `005-about-view`

**Created**: 2026-12-16

**Status**: Draft

**Input**: User description: "Quiero cambiar el aspecto de la vista de /sobre-mi de la web. Para ello ve al proyecto de Stitch con id 12272469667348468104 e inspírate en la sección 'Sobre Mí & Trayectoria'. Usa la fotografía que ya tienes en el repositorio (no la de Stitch). Para mi bio y los datos puedes tirar de mi linkedin (https://www.linkedin.com/in/angelaunon/?locale=es-ES) donde está toda mi historia. Usa la skill my-voice para redactar los textos usando mi propio estilo. Mantén ambas rutas (/sobre-mi y /about) dirigiendo a la misma vista."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Acceso Dual (`/sobre-mi` y `/about`), Cabecera Editorial y Retrato Real del Autor (Priority: P1)

Un visitante (reclutador técnico, fundador, CTO o desarrollador) accede a la página personal de Víctor Auñón tanto desde `/sobre-mi` como desde la ruta histórica `/about` (o pulsando "Sobre mí" en la navegación principal). En ambas direcciones visualiza exactamente la misma vista editorial bajo el sistema visual "Atelier Digital": barra superior de contexto (`Sobre Mí · Filosofía & Oficio` · `ATELIER N° 01`), titular principal con énfasis tipográfico en cursiva, biografía real redactada en primera persona con la voz directa del autor, indicador de disponibilidad y ubicación (`Valencia, España · UTC+1`) y el retrato fotográfico existente en el repositorio (`/images/aboutme/recorte_cuadrado_lavanda.jpg`) enmarcado con sello monograma y pie editorial con coordenadas.

**Why this priority**: Sustituye la página anterior con contenido *Lorem ipsum* por la presentación real y veraz del autor, garantiza compatibilidad total con enlaces previos a `/about` y establece la coherencia estética y de navegación con el resto del sitio.

**Independent Test**: Abrir tanto `/sobre-mi` como `/about` desde el navegador y desde el enlace "Sobre mí" de la cabecera (escritorio y móvil); comprobar que ambas rutas renderizan exactamente la misma vista, que el elemento "Sobre mí" figura como activo (`aria-current="page"`) en las dos rutas, que la fotografía mostrada es la del repositorio (`/images/aboutme/recorte_cuadrado_lavanda.jpg`) y que los textos biográficos reflejan fielmente el paso de la tesis en Ingeniería Mecánica (UPV) al desarrollo web Full Stack sin clichés ni signos de exclamación.

**Acceptance Scenarios**:

1. **Given** un visitante se encuentra en cualquier página del sitio, **When** navega a `/sobre-mi` o a `/about` (directamente o desde la navegación global en escritorio y móvil), **Then** ambas rutas muestran exactamente la misma vista editorial completa con la cabecera y el pie de página globales intactos y el elemento "Sobre mí" marcado como página activa (`aria-current="page"`).
2. **Given** la vista carga inicialmente, **When** el visitante inspecciona la sección Hero, **Then** visualiza la barra de contexto (`Sobre Mí · Filosofía & Oficio` · `ATELIER N° 01`), el titular principal *"De la simulación de motores al software web con criterio de ingeniería y oficio."* (con *"criterio de ingeniería"* en énfasis cursivo), los tres párrafos biográficos reales con letra capitular en el primero, la píldora de estado de disponibilidad con indicador visual y la ubicación `Valencia, España · UTC+1`.
3. **Given** el visitante inspecciona la columna derecha del Hero, **When** observa el módulo de retrato, **Then** visualiza la fotografía real del repositorio (`/images/aboutme/recorte_cuadrado_lavanda.jpg`) dentro de un marco editorial con sello `VA / 2026`, pie de foto *"Víctor Auñón — Valencia"* y coordenadas `39°28'N 0°22'W`, sin utilizar en ningún caso la imagen generada de Stitch.
4. **Given** el visitante recorre la página haciendo desplazamiento vertical, **When** atraviesa las distintas secciones, **Then** la línea superior de horizonte de lectura refleja el progreso y las animaciones de apertura y revelación al primer desplazamiento se reproducen con fluidez (o muestran el contenido de forma instantánea si `prefers-reduced-motion` está activo).

---

### User Story 2 - El Manifiesto del Taller: Principios Rectores de Ingeniería (Priority: P1)

El visitante desplaza la vista hasta la sección **El Manifiesto del Taller** (*Fundamentos Intransferibles*) y lee cuatro principios técnicos y profesionales en una cuadrícula de 2×2, redactados con el estilo directo y terrenal del autor: (I) claridad y mantenibilidad del código, (II) pruebas automáticas y TDD antes que suposiciones, (III) rendimiento medible y accesibilidad en flujos complejos, y (IV) criterio técnico propio por encima de modas o dependencias ciegas de la IA.

**Why this priority**: Transmite cómo trabaja y qué valores técnicos prioriza Víctor en proyectos reales, diferenciando su perfil de una lista genérica de tecnologías.

**Independent Test**: Desplazarse hasta la sección "El Manifiesto del Taller", verificar que las 4 tarjetas (`I` a `IV`) se organizan en 2 columnas en escritorio y 1 en móvil, que cada tarjeta muestra su numeral romano, etiqueta en inglés monoespaciada, título, párrafo en voz del autor y pie de tarjeta con dos métricas/atributos clave, y que responden a foco y puntero con elevación sobria sin desplazar el resto del diseño.

**Acceptance Scenarios**:

1. **Given** el visitante alcanza la sección "El Manifiesto del Taller", **When** inspecciona la cabecera y la cuadrícula, **Then** visualiza el subtítulo `Fundamentos Intransferibles`, el titular `El Manifiesto del Taller`, la entradilla concisa y las 4 tarjetas numeradas (`I`, `II`, `III`, `IV`) con sus etiquetas (`ARCHITECTURE & CLARITY`, `TESTING & RELIABILITY`, `PERFORMANCE & UX`, `CRITERION & TOOLING`), cuerpo narrativo en voz del autor y pie con dos referencias técnicas cada una.
2. **Given** el visitante navega en distintos anchos de pantalla (móvil, tableta, escritorio), **When** redimensiona la ventana, **Then** las tarjetas pasan limpiamente de 1 columna en móvil a 2×2 en escritorio con altura uniforme por fila y cero desbordamiento horizontal.

---

### User Story 3 - Trayectoria & Hitos de Ingeniería (Línea Temporal Real de LinkedIn) (Priority: P1)

El visitante recorre la sección **Trayectoria & Hitos de Ingeniería** (*Recorrido Profesional*), presentada como una línea temporal vertical editorial en orden cronológico inverso con los datos reales verificados del perfil de LinkedIn de Víctor Ángel Auñón García:
1. **Sngular — Senior FullStack Developer** (`Marzo 2026 — Presente`, Valencia · Proyecto FundsDLT).
2. **Sincrolab — Full Stack Web Developer & Frontend Developer** (`Marzo 2023 — Marzo 2026`, Madrid · 3 años y 1 mes).
3. **Desarrollador Web Independiente** (`Agosto 2018 — Diciembre 2022`, Valencia · Proyectos comerciales, React/Next.js, Python y despliegue propio en Azure).
4. **Universitat Politècnica de València (UPV) — Investigador y Doctorado en Ingeniería Mecánica** (`Octubre 2016 — Septiembre 2021`, Valencia · Proyectos europeos DIEPER, VEMOD y ULCGE con Renault SA, formación completa UPV 2008–2021 y 4 publicaciones científicas).

**Why this priority**: Es la columna vertebral informativa solicitada explícitamente por el usuario: reemplaza el antiguo historial ficticio por su trayectoria verificada, ordenada y contada con su propia voz.

**Independent Test**: Verificar que la línea temporal muestra los 4 hitos en orden cronológico inverso con sus periodos exactos, empresa/institución, rol, subtítulo de contexto, narrativa en párrafos breves fieles al perfil real y etiquetas tecnológicas asociadas a cada etapa.

**Acceptance Scenarios**:

1. **Given** el visitante entra en la sección "Trayectoria & Hitos de Ingeniería", **When** recorre la línea temporal vertical de arriba abajo, **Then** encuentra los 4 hitos reales en orden cronológico inverso (`Marzo 2026 — Presente`, `Marzo 2023 — Marzo 2026`, `Agosto 2018 — Diciembre 2022` y `Octubre 2016 — Septiembre 2021`), cada uno con marcador circular sobre el eje vertical, título de rol/organización, periodo, subtítulo de contexto, párrafos descriptivos reales y etiquetas de tecnologías utilizadas.
2. **Given** el visitante revisa los detalles de cada etapa, **When** lee las descripciones, **Then** confirma hechos reales verificados (FundsDLT en Sngular; migración CRA a Vite, monorepo, Redux, TypeScript, tests e integraciones Stripe/Calendar/HubSpot/MOXO en Sincrolab; webs comerciales, InstaFeed JS, React/Next.js, Python y Azure en su etapa independiente; proyectos DIEPER/VEMOD/ULCGE con Renault SA, C++, Simulink, Python, Doctorado y titulaciones de Ingeniería Mecánica en la UPV) sin datos inventados.

---

### User Story 4 - Caja de Herramientas & Materiales (Stack Real en 3 Estantes) (Priority: P2)

El visitante consulta la sección **Caja de Herramientas & Materiales** (*Inventario de Taller*), estructurada en 3 estantes temáticos con 4 herramientas numeradas (`01` a `04`) cada uno y una nota de prioridad al pie:
- **Frontend & Interfaces** (TypeScript Estricto, React & Next.js, Vite & Monorepos, Tailwind CSS & shadcn/ui).
- **Backend, Datos & Infra** (Node.js & NestJS, Apollo GraphQL & REST, Docker & Azure, Python & C++).
- **Calidad, Testing & Oficio** (Test-Driven Development, Clean Architecture & SOLID, CI/CD & GitHub Actions, Idiomas & Comunicación: español, catalán e inglés profesional).

**Why this priority**: Permite escanear en pocos segundos las competencias técnicas reales y la forma de trabajar de Víctor sin sobrecargar la línea temporal.

**Independent Test**: Verificar que la sección muestra 3 tarjetas de estante en 3 columnas (escritorio) y 1 columna (móvil), cada una con su cabecera de categoría, 4 elementos numerados `01`–`04` con nombre y descripción concisa, y su línea de prioridad al pie.

**Acceptance Scenarios**:

1. **Given** el visitante llega a la sección "Caja de Herramientas & Materiales", **When** inspecciona los 3 estantes, **Then** visualiza los bloques `Frontend & Interfaces`, `Backend, Datos & Infra` y `Calidad, Testing & Oficio`, cada uno con 4 elementos numerados (`01` a `04`), descripción breve y prioridad al pie.

---

### User Story 5 - Doble Puente de Conexión (Clientes y Comunidad/Perfiles) (Priority: P2)

Al final de la página, el visitante encuentra dos tarjetas de acción complementarias:
- **Bloque A (Servicios & Consultoría — Para Fundadores y Equipos de Producto):** propuesta directa de colaboración técnica con 3 puntos clave y botón principal que enlaza a `/services`.
- **Bloque B (Comunidad & Código Abierto — Para Desarrolladores y Perfil Profesional):** invitación directa a explorar repositorios, trayectoria y artículos con 3 puntos clave, botón principal hacia el perfil real de GitHub (`https://github.com/victor-aunon`) y acceso directo al perfil real de LinkedIn (`https://www.linkedin.com/in/angelaunon/?locale=es-ES`).

**Why this priority**: Convierte la lectura biográfica en acciones útiles tanto para potenciales clientes como para equipos técnicos o reclutadores que quieran ver código o conectar en LinkedIn.

**Independent Test**: Pulsar los enlaces del Bloque A (`/services`) y del Bloque B (GitHub `victor-aunon` y LinkedIn `angelaunon`) y comprobar que todos apuntan a destinos reales, válidos y seguros (los externos abren en nueva pestaña con atributos de seguridad).

**Acceptance Scenarios**:

1. **Given** el visitante alcanza el bloque final de conexión, **When** inspecciona ambas tarjetas, **Then** visualiza el Bloque A orientado a fundadores y equipos de producto con 3 puntos y CTA hacia `/services`, y el Bloque B orientado a desarrolladores y comunidad con 3 puntos y enlaces reales hacia `https://github.com/victor-aunon` y `https://www.linkedin.com/in/angelaunon/?locale=es-ES`.
2. **Given** el visitante activa cualquiera de los enlaces del bloque final mediante clic o teclado, **When** se ejecuta la acción, **Then** los enlaces internos navegan a `/services` sin errores y los enlaces externos abren en nueva pestaña con protección de navegación segura, sin ningún enlace muerto `#`.

---

### Resilience Acceptance Scenarios

1. **Given** ocurre un error inesperado de carga o validación crítica al construir los datos de la vista, **When** un visitante accede a `/sobre-mi` o `/about`, **Then** la página presenta un estado de error editorial controlado con mensaje comprensible, botón de reintento y enlace de respaldo a `/contact`, sin pantallas en blanco ni trazas internas expuestas.
2. **Given** la fotografía local del repositorio (`/images/aboutme/recorte_cuadrado_lavanda.jpg`) no logra cargarse por un fallo transitorio, **When** se renderiza el módulo de retrato en el Hero, **Then** el contenedor mantiene sus dimensiones exactas sin saltos de diseño (`CLS = 0`) y muestra una superficie editorial de respaldo con el monograma `VA` y el pie de foto intactos.
3. **Given** cualquier enlace de acción configurado en el perfil contiene una URL malformada o un esquema inseguro (`javascript:`, `data:`, etc.), **When** el dominio valida el modelo de la vista, **Then** rechaza el esquema inseguro permitiendo únicamente rutas internas relativas válidas (`/`) o URLs `https://` verificadas.

---

### Edge Cases

- **Paridad estricta entre `/sobre-mi` y `/about`:** Ambas rutas deben renderizar exactamente el mismo contenido, metadatos coherentes (declarando `/sobre-mi` como URL canónica para evitar duplicidad en buscadores) y marcar "Sobre mí" como activo en la navegación de escritorio y móvil.
- **Estilo editorial `my-voice` sin excepciones:** Ningún texto visible de la vista debe contener signos de exclamación (`!`), emojis, preguntas retóricas, saludos introductorios (*"Bienvenid@"*, *"Hola"*) ni clichés corporativos o de IA.
- **Preferencia de movimiento reducido (`prefers-reduced-motion`):** Cuando el usuario tiene activada la reducción de movimiento, el trazo de registro del Hero, la línea de horizonte de lectura, las revelaciones de sección, el pulso del indicador de disponibilidad y las transiciones al pasar el cursor se desactivan o se muestran de inmediato en su estado final.
- **Accesibilidad y navegación por teclado:** Jerarquía semántica única (`h1` en el titular del Hero, `h2` en cada sección principal, `h3` en principios, hitos, estantes y tarjetas de puente), contraste mínimo WCAG AA, texto alternativo descriptivo en el retrato y foco visible en todos los enlaces y botones.
- **Adaptabilidad responsiva sin desbordamiento:** En móvil (375 px), tableta (768 px) y escritorio (1280 px+), la cuadrícula asimétrica 7/5 del Hero, la cuadrícula 2×2 del Manifiesto, la línea temporal vertical, los 3 estantes de herramientas y el doble puente final se adaptan con `0 px` de desbordamiento horizontal.
- **Reemplazo completo de datos ficticios heredados:** El antiguo contenido *Lorem ipsum* de `app/about/resume.json` deja de mostrarse en la vista; toda la información presentada proviene de datos reales verificados.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST ofrecer la vista editorial **Sobre Mí & Trayectoria** bajo la identidad visual "Atelier Digital" accesible de forma idéntica en ambas rutas `/sobre-mi` y `/about`, reutilizando la cabecera y el pie de página globales.
- **FR-002**: La navegación global del sitio (escritorio y menú móvil) MUST enlazar "Sobre mí" a `/sobre-mi` y marcar dicho elemento como página activa (`aria-current="page"`) tanto cuando el visitante se encuentre en `/sobre-mi` como cuando acceda mediante `/about`.
- **FR-003**: La vista MUST incluir el mismo lenguaje de animaciones de entrada que `/services` y `/proyectos` (horizonte de lectura superior, registro editorial de apertura en el Hero y revelación progresiva única al primer desplazamiento en las secciones siguientes), respetando siempre `prefers-reduced-motion`.
- **FR-004**: La Sección 1 (Hero Editorial y Retrato) MUST mostrar:
  - Barra de contexto superior (`Sobre Mí · Filosofía & Oficio` · `ATELIER N° 01`).
  - Titular principal con énfasis cursivo (*"De la simulación de motores al software web con criterio de ingeniería y oficio."*).
  - Tres párrafos biográficos reales redactados con la voz directa del autor (`my-voice`), con letra capitular en el primero.
  - Indicador de disponibilidad y ubicación (`Valencia, España · UTC+1`).
  - Módulo de retrato con la fotografía real del repositorio (`/images/aboutme/recorte_cuadrado_lavanda.jpg`), respaldo visual sin saltos de diseño, sello monograma (`VA / 2026`), pie editorial (*"Víctor Auñón — Valencia"*) y coordenadas (`39°28'N 0°22'W`).
- **FR-005**: La Sección 2 (**El Manifiesto del Taller**) MUST presentar 4 principios rectores en una cuadrícula 2×2 (`I` a `IV`), cada uno con numeral romano, etiqueta técnica, título, párrafo redactado en voz del autor y dos indicadores en el pie de tarjeta.
- **FR-006**: La Sección 3 (**Trayectoria & Hitos de Ingeniería**) MUST mostrar una línea temporal vertical en orden cronológico inverso con los 4 hitos reales del perfil de LinkedIn de Víctor Ángel Auñón García (Sngular/FundsDLT 2026–Presente, Sincrolab 2023–2026, Desarrollador Web Independiente 2018–2022 y UPV Investigador/Doctorado en Ingeniería Mecánica 2016–2021 junto a su formación académica 2008–2021), incluyendo periodo, contexto, narrativa en voz del autor y etiquetas tecnológicas.
- **FR-007**: La Sección 4 (**Caja de Herramientas & Materiales**) MUST presentar 3 estantes temáticos (`Frontend & Interfaces`, `Backend, Datos & Infra` y `Calidad, Testing & Oficio`), cada uno con 4 elementos numerados (`01` a `04`) basados en el stack real del autor y una línea de prioridad al pie.
- **FR-008**: La Sección 5 (**Doble Puente de Conexión**) MUST mostrar 2 tarjetas complementarias: Bloque A orientado a fundadores y equipos de producto con enlace a `/services`, y Bloque B orientado a desarrolladores y comunidad con enlace principal a `https://github.com/victor-aunon` y enlace directo a `https://www.linkedin.com/in/angelaunon/?locale=es-ES`.
- **FR-009**: Todos los textos visibles de la vista MUST cumplir estrictamente las reglas de estilo `my-voice`: apertura directa sin saludos, párrafos concisos de 2 a 4 frases, tono terrenal sin hipérboles, español peninsular natural con anglicismos habituales del sector, cero signos de exclamación (`!`), cero emojis, cero preguntas retóricas y cero clichés corporativos o de IA.
- **FR-010**: Todos los datos estructurados de la vista MUST validarse mediante un modelo de dominio centralizado (textos obligatorios no vacíos, cardinalidad consistente de secciones, rutas de imagen permitidas y esquemas de URL seguros `/` o `https://`), ofreciendo un estado de error editorial controlado con reintento y respaldo a `/contact` ante fallos críticos.
- **FR-011**: La vista MUST cumplir accesibilidad WCAG AA, estabilidad visual sin saltos de diseño y cero desbordamientos horizontales en móvil, tableta y escritorio.

### Architectural Boundaries

La vista se estructurará como un vertical slice autocontenido bajo Clean Architecture con dependencias estrictamente unidireccionales:

- **Domain (`domain/`)**: Entidades puras, objetos de valor e invariantes del perfil editorial (`AboutProfile`, `ManifestoPrinciple`, `CareerMilestone`, `ToolboxShelf`, `ToolboxItem`, `ConnectionBridgeCard`, `AboutViewModel`) y validación estricta de URLs, cardinalidad y textos. Sin dependencias externas ni de framework.
- **Application (`application/`)**: Puerto de repositorio y caso de uso de lectura/validación del perfil editorial. Depende únicamente de `domain/`.
- **Infrastructure (`infrastructure/`)**: Adaptador de datos reales verificados del perfil de Víctor Auñón (derivados de su CV/LinkedIn y fotografía local del repositorio). Implementa el puerto definido en `application/`.
- **UI (`ui/`)**: Componentes presentacionales atómicos (un componente por archivo) que renderizan las 5 secciones del Atelier Digital, reutilizando las primitivas compartidas de movimiento (`ReadingHorizon`, `ScrollReveal`).
- **Delivery (`app/sobre-mi/` y `app/about/`)**: Capas delgadas de enrutamiento que invocan el mismo caso de uso y renderizan la misma vista editorial con metadatos coherentes y estados de carga/error dedicados.

### Key Entities

- **AboutProfile**: Identidad editorial del Hero (etiqueta de sección, código de atelier, titular y fragmento en énfasis cursivo, párrafos biográficos, estado de disponibilidad, ubicación, fotografía del repositorio con respaldo, monograma, pie editorial y coordenadas).
- **ManifestoPrinciple**: Principio rector del taller (numeral romano, etiqueta técnica, título, descripción en voz del autor y par de indicadores de pie).
- **CareerMilestone**: Hito profesional o académico de la línea temporal (identificador, rol/organización, periodo, subtítulo de contexto, párrafos descriptivos, etiquetas tecnológicas y tono visual del marcador).
- **ToolboxShelf / ToolboxItem**: Estante del inventario técnico (título, acento cromático, prioridad al pie y colección ordenada de 4 herramientas con índice `01`–`04`, nombre y nota concisa).
- **ConnectionBridgeCard**: Tarjeta de puente final (categoría, titular, descripción, lista de 3 puntos clave, acción principal y acción secundaria opcional con URL validada).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las visitas a `/sobre-mi` y `/about` renderizan contenido editorial idéntico con el enlace "Sobre mí" marcado como activo en la navegación y sin respuestas 404 ni contenido *Lorem ipsum*.
- **SC-002**: El retrato del Hero carga exclusivamente desde el recurso local del repositorio (`/images/aboutme/recorte_cuadrado_lavanda.jpg`) con `0` saltos de diseño (`CLS = 0`) tanto en carga normal como en estado de respaldo.
- **SC-003**: El 100 % de los hitos profesionales, titulaciones y tecnologías visibles corresponden a hechos verificados del perfil real de LinkedIn del autor (`0` datos inventados y `0` infracciones de las prohibiciones de `my-voice`: `0` signos de exclamación, `0` emojis, `0` preguntas retóricas).
- **SC-004**: El 100 % de los enlaces interactivos (navegación, `/services`, GitHub y LinkedIn) resuelven a destinos válidos y seguros, y son operables completamente por teclado con contraste mínimo WCAG AA.
- **SC-005**: La vista mantiene `0 px` de desbordamiento horizontal en anchos de 375 px, 768 px y 1280 px+ y respeta al 100 % la preferencia del usuario `prefers-reduced-motion`.

## Assumptions

- Los datos biográficos, experiencia, formación y stack provienen del perfil oficial de LinkedIn exportado por el autor (`/Users/angel.aunon/Downloads/Profile.pdf`, actualizado a diciembre de 2026).
- La fotografía elegida del repositorio es `/images/aboutme/recorte_cuadrado_lavanda.jpg` (variante permanente de modo oscuro ya usada en `AboutMeProfileImage.tsx`), manteniendo `/images/aboutme/recorte_cuadrado_lavanda_blur.jpeg` como apoyo de carga si aplica.
- Aunque el usuario mantiene el nombre de marca editorial **Víctor Auñón** en la web (`siteConfig.name`), los enlaces profesionales apuntan a sus cuentas reales (`https://github.com/victor-aunon` y `https://www.linkedin.com/in/angelaunon/?locale=es-ES`).
- La disponibilidad mostrada en la píldora del Hero se expresa de forma sobria y vigente sin fechas caducadas (*"Disponible para consultoría técnica selectiva"*), coherente con la vista `/services`.
- Ambas rutas (`/sobre-mi` y `/about`) sirven directamente la misma vista editorial sin redirección forzada, declarando `/sobre-mi` como `canonical` en los metadatos para evitar contenido duplicado en SEO.
- La pantalla de Stitch `Sobre Mí & Trayectoria` (`projects/12272469667348468104/screens/b08607789c194f62a89c4047c699a7c1`) sirve como referencia estructural y de jerarquía visual dentro del sistema de tokens Atelier Digital ya implantado en el proyecto.
