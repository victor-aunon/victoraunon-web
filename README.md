# victoraunon-web

Sitio web personal, portafolio y blog técnico de **Víctor Auñón** ([victoraunon.com](https://victoraunon.com)), diseñado bajo el sistema visual **Atelier Digital** y estructurado con **Clean Architecture** por vertical slices.

## Stack principal

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript estricto
- **Estilos y UI**: Tailwind CSS v4 (tokens semánticos Atelier Digital), Radix UI, `lucide-react`, tipografías *Newsreader*, *Epilogue* y *JetBrains Mono*
- **Contenido**: artículos técnicos en Markdown/MDX (`mdposts/`) con `next-mdx-remote`, `gray-matter`, `reading-time` y `rehype-highlight`
- **Tooling y calidad**: Vite+ (`vp check` para formato Oxfmt, lint Oxlint, tipos y reglas de arquitectura; `vp test` para pruebas unitarias y de componentes con Testing Library)

## Secciones y rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Home editorial con filtro de artículos, proyectos destacados y servicios |
| `/posts` y `/posts/[slug]` | Archivo y lectura de ensayos técnicos en MDX con tabla de contenidos y barra de compartido |
| `/proyectos` | Casos de estudio con filtro interactivo y micro-herramientas del taller |
| `/services` | Modalidades de consultoría, metodología y preguntas frecuentes |
| `/sobre-mi` y `/about` | Biografía, manifiesto técnico, trayectoria profesional y stack de herramientas |
| `/contact` | Formulario de contacto |
| `/legal`, `/privacy`, `/cookies` | Páginas legales y gestión de consentimiento |

## Arquitectura del repositorio

```text
app/                      # Rutas Next.js App Router (capa delgada de entrega)
src/
├── config/env.ts         # Variables de entorno centralizadas y tipadas
└── features/<slice>/     # Vertical slices (home, post-detail, services, projects, about)
    ├── domain/           # Entidades puras e invariantes (sin dependencias externas)
    ├── application/      # Casos de uso y puertos de repositorio
    ├── infrastructure/   # Adaptadores de datos (MDX, catálogos estáticos)
    └── ui/               # Componentes atómicos presentacionales
lib/                      # Composition roots que conectan repositorios y casos de uso
components/               # Shell global (Header, Footer, primitivas UI compartidas)
mdposts/                  # Artículos en Markdown/MDX
scripts/                  # Utilidades de desarrollo (seed de artículos)
specs/                    # Especificaciones, planes y contratos (Spec-Driven Development)
__tests__/                # Pruebas unitarias y de componentes
```

## Requisitos previos

- **Node.js** `>= 22`
- **npm** `>= 10`

## Instalación y puesta en marcha

```bash
# 1. Instalar dependencias reproducibles desde el lockfile
npm ci

# 2. Crear configuración local a partir de la plantilla
cp .env.example .env.local

# 3. Arrancar el servidor de desarrollo (http://localhost:3000)
npm run dev
```

## Variables de entorno

Toda lectura de entorno está centralizada en `src/config/env.ts`:

| Variable | Uso | Obligatoria |
| --- | --- | --- |
| `PORT` | Puerto HTTP del servidor (por defecto `3000`) | No |
| `APP_ENV` / `NODE_ENV` | Entorno de ejecución (`development`, `test`, `production`) | No |
| `REACT_APP_FORM_ID` | Identificador del formulario de contacto | Opcional |
| `REACT_APP_RECAPTCHA_SITE_KEY` | Clave pública de reCAPTCHA para el formulario | Opcional |
| `REACT_APP_DISQUS_SHORTNAME` | Shortname de Disqus (si se habilitan comentarios) | Opcional |
| `REACT_APP_GOOGLE_TAG_ID` | ID de analítica (sujeto a consentimiento de cookies) | Opcional |
| `NEXT_PUBLIC_SERVICES_BOOKING_URL` | Enlace externo `https://` para agendar llamada técnica (respaldo `/contact`) | Opcional |

## Comandos disponibles

### Desarrollo y ejecución

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia Next.js en modo desarrollo con Turbopack en `http://localhost:3000` |
| `npm run build` | Compila la aplicación para producción |
| `npm run start` | Arranca el servidor Node.js de producción tras `npm run build` |
| `npm run prepare` | Sincroniza la configuración local de Vite+ (`vp config`) |

### Calidad, linting y tests

| Comando | Descripción |
| --- | --- |
| `npm run check` | Ejecuta `vp check` (formato, lint, tipado estricto y fronteras de Clean Architecture) |
| `npm test -- --run` | Ejecuta toda la suite de tests unitarios y de componentes en una sola pasada |
| `npm test` | Ejecuta la suite de tests en modo observador (*watch*) |
| `npm run check-quality` | Ejecuta el quality gate completo (`.specify/scripts/bash/check-quality-gate.sh`) |
| `npm run verify-design` | Ejecuta la verificación de tokens y auditoría visual |

### Contenido de desarrollo (artículos MDX)

| Comando | Descripción |
| --- | --- |
| `npm run seed:posts` | Genera artículos MDX de ejemplo en `mdposts/` (idempotente) |
| `npm run seed:posts:clean` | Elimina los artículos de ejemplo generados por el seed |

## Despliegue en producción (Self-hosted / Node.js)

El proyecto se despliega como servidor Node.js estándar (VPS, contenedor Docker o cualquier host compatible con Next.js):

```bash
npm ci
npm run build
PORT=3000 npm run start
```

Antes de publicar una nueva versión, asegúrate de pasar los mismos pasos que ejecuta GitHub Actions (`.github/workflows/ci-cd.yaml`):

```bash
npm ci
npm run check
npm test -- --run
```
