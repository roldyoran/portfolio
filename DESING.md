# Design System v2 — Portfolio

Documento de referencia del borrador `/v2`. **Full dark**: no existe modo claro
ni sección clara. Todos los colores en OKLCH. Implementación Tailwind v4
CSS-first (`@theme` en `src/styles/starwind.css`, sin `tailwind.config`).
`global.css` conserva los tokens legacy del portafolio anterior; v2 no los
importa. `docker.css` es el estudio aparte de `/docker` y no forma parte de v2.

## 0. Mapa de v2

| Pieza | Archivo |
| ----- | ------- |
| Shell | `src/layouts/v2-layout.astro` (`<html class="dark">`, `noindex`, fonts, `scroll-margin-top`) |
| Ruta | `src/pages/v2.astro` → navbar + hero + experiencia + study |
| Estilos | `src/styles/starwind.css` (única hoja v2: tokens Starwind + v2 + primitivas) |
| Componentes | `src/components/v2/` — `navbar`, `nav-menu`, `ring-cta`, `hero`, `hero-logos`, `experience`, `projects`, `scroll-study`, `icon-library`, `language-switcher` |
| Scripts | `src/scripts/v2/` — `navbar.ts`, `hero.ts`, `hero-logos.ts`, `experience.ts`, `projects.ts`, `scroll-study.ts` |
| Vista de datos | `src/lib/projects-view.ts` (proyectos resueltos por idioma) |
| Partículas | `src/scripts/docker-particles.ts` (compartido con `/docker`) |
| Contenido | `src/data/content.ts` (`heroLogoLabels`), `src/data/technologies.ts` |

Composición actual de `/portfolio/v2`:

```
<main id="v2-main">
  #home            hero sticky (ink)      + canvas de partículas + tira de logos
  #experience      banda carbon           timeline editorial de 3 roles ficticios
  #projects        ink                    escaparate: selector sticky + 3 fichas
  #scroll-study    ink                    study temporal: experiencia-muestra,
                                          projects-muestra, about, contact e icon-library
```

## 1. Paleta — full dark

Tres escalones de superficie y un único acento azul. Los
azules Docker solo viven en el estudio `/docker`.

| Token          | Valor                                        | Uso                                    |
| -------------- | -------------------------------------------- | -------------------------------------- |
| `--color-ink`        | `oklch(11.5% 0.003 55)` · `#060504`      | Fondo base de la página y del hero |
| `--color-carbon`     | `oklch(16.5% 0.004 55)` · `#100e0d`      | Banda elevada: experiencia y cards |
| `--color-ash`        | `oklch(21.5% 0.005 55)` · `#1b1917`      | Superficies sobre carbon (tiles, hover denso) |
| `--color-cream`      | `oklch(98.4% 0.008 80)` · `#fdf9f4`      | Texto principal y trazos |
| `--color-soft-ink`   | `color-mix(in oklch, cream 66%, ink)`        | Texto secundario (contador del navbar) |
| `--color-line`       | `oklch(98.4% 0.008 80 / 0.1)`            | Bordes y separadores |
| `--color-ember`      | `oklch(72% 0.12 271)` · `#89a0f0`         | Único acento: CTA, activo y foco |
| `--color-ember-hover`| `oklch(77% 0.1 271)` · `#9cb1f5`         | Hover del CTA (fuera del navbar) |
| `--color-harbor`      | `oklch(36% 0.175 271)` · `#222896`        | Azul profundo: fondo de botones primarios |
| `--color-harbor-hover`| `oklch(32% 0.16 271)` · `#1b2082`         | Hover del botón primario |
| `--color-ring`       | `var(--color-ember)`                     | Anillo de foco |

Contrastes verificados (WCAG 2.2):

| Combinación | Ratio | Nivel |
| ----------- | ----- | ----- |
| cream sobre ink | **19.5:1** | AAA |
| cream sobre carbon | **18.4:1** | AAA |
| cream/70 sobre carbon | **8.9:1** | AAA |
| cream/60 sobre carbon | **6.8:1** | AA (roza AAA) |
| cream/50 sobre carbon | **5.2:1** | AA |
| soft-ink sobre ink | **7.30:1** | AAA |
| ember sobre ink | **8.10:1** | AAA (texto normal) |
| ember sobre carbon | **7.72:1** | AAA (texto normal) |
| ember sobre ash | **6.90:1** | AA texto normal / AAA grande |
| ink sobre ember | **8.10:1** | AAA |
| ember-hover sobre ink | **9.72:1** | AAA |

Solo existen dos acentos: `ember` (base) y `ember-hover` (hover). Cualquier
otro acento queda fuera del sistema V2. El texto dentro de un botón de acento
siempre es `ink`; nunca `cream`.

Reglas del acento:

1. El acento se reserva para la acción principal, el estado activo, el foco y
   metadatos cortos; nunca para párrafos.
2. `ember` es base y `ember-hover` el hover; no se inventan tonos intermedios.
3. Texto sobre `ember` o `ember-hover`: siempre `ink` (8.10:1 / 9.72:1).
   `cream` sobre el azul claro queda prohibido (~2.5:1). Excepción: botones
   primarios (`harbor`, azul profundo): texto `cream` (11.38:1, 13.09:1 en hover).
4. Escalera de `cream` con alpha sobre `carbon` (el escalón más claro):
   `70` 8.9:1 · `60` 6.8:1 · `50` 5.2:1 · `45` 4.4:1 · `40` 3.7:1 · `35` 3.1:1.
   Texto funcional en `cream/60` o superior; `cream/45`–`cream/35` solo para
   metadatos decorativos o texto grande.
5. Los logos de marca (`TechIcon`) conservan su color propio fuera del hero:
   son contenido, no tokens del sistema.

Uso real del acento en v2: CTA «Contrátame» (ember sólido), punto del logo
(`.v2-wordmark__dot`), número `02` del badge de experiencia, punto del rol
actual, `hover` de los links del navbar (`--v2-nav-hover`), `::selection` y
anillo de foco.

## 2. Superficies y ritmo de scroll

El ritmo se lee por contraste de superficie, no por bordes:

| Sección | Superficie | Nota |
| ------- | ---------- | ---- |
| Hero (`#home`) | `ink` | Base fija (`sticky`, `z-index: 0`). |
| Experiencia (`#experience`) | `carbon` | Un escalón por encima del hero; el cambio se nota al hacer scroll. |
| Study (`#scroll-study`) | `ink` | Vuelve a la base; cards `carbon` y tiles `ash`. |

Solo las secciones de primer nivel declaran `data-v2-surface`; el navbar lee
esa superficie para igualar su pill y las secciones anidadas heredan el
escalón de su contenedor. Sin atributo se asume `ink`.

| Superficie | Fondo | Dónde |
| ---------- | ----- | ----- |
| Base | `bg-ink` | `body`, hero, study |
| Banda | `bg-carbon` | `#experience`, cards de proyectos/stats/contacto, fichas de iconos |
| Tile | `bg-ash` | Muestras de iconos dentro de una card `carbon` |
| Separador | `border-cream/10`, `border-cream/15` | Cards y cabeceras |
| Hover | `bg-white/[0.04]`, `border-ember/40` | Fila de experiencia, card de proyecto |

### Bordes superiores redondeados (`.v2-lab`)

Las bandas que tapan el hero nacen con las esquinas superiores a `48px`
(`--v2-lab-radius`) y las enderezan a `0` según avanza el scroll: el tono
anterior se ve en el recorte y el salto de superficie queda legible. El cálculo
vive en `src/scripts/v2/experience.ts` (y una copia en `scroll-study.ts`): radio
= `48 · (1 − scrollY / (hero.offsetHeight · 0.75))`, con `rAF` y
`prefers-reduced-motion` → `0`. `.v2-lab` recorta con `overflow: hidden`.

## 3. Tipografía — trío v2

Servidas en local con `astro:experimentalFonts` (`astro.config.mjs`, variables
`--font-docker-display`, `--font-docker-body`, `--font-mono`). Rango de pesos
estrecho (300–500): el sistema habla en voz baja, el contraste lo pone el
tamaño, no el grosor.

| Rol                 | Familia              | Variable                | Pesos   | Uso |
| ------------------- | -------------------- | ----------------------- | ------- | --- |
| Principal (display) | Inter Tight (Docker) | `--font-docker-display` | 300–500 | Titulares y cifras. `letter-spacing: -0.02em…-0.035em`, `line-height: 1.02–1.06`. |
| Secundaria (texto)  | Inter (Docker)       | `--font-docker-body`    | 300–500 | Párrafos y UI. Legibilidad en cuerpo pequeño. |
| Mono                | Geist Mono           | `--font-mono`           | 400–500 | Etiquetas, meta (`9–11px`, `0.08–0.2em`, uppercase), badges, botones, contadores. |

Escala en uso:

| Elemento | Tamaño | Peso | Notas |
| -------- | ------ | ---- | ----- |
| H1 hero | `clamp(38px, 10.5vw, 154px)` | 400 / 300 en el apellido | `line-height: 1.02`, `nowrap` en una línea |
| Lede hero | `clamp(17px, 1.4vw, 21px)` | 300 | `max-width: 58ch`, `line-height: 1.55` |
| H2 de sección | `clamp(28px, 3.6vw, 46px)` (experiencia) · `clamp(36px, 6vw, 76px)` (study) | 400 | `tracking-[-0.02em]` / `[-0.03em]` |
| H3 / nombre de rol | `clamp(22px, 2.4vw, 30px)` | 400 | `leading-[1.06]` |
| Métrica | `21px` (fila) / `clamp(30px, 4vw, 48px)` (stats) | 400 | `tabular-nums` |
| Cuerpo | `14px`–`17px` | 300 | `cream/60`–`cream/70`, `max-width: 58–62ch` |
| Mono metadata | `9px`–`11px` | 400 | uppercase, `tracking` amplio |
| Mono botón | `sm:14px` / `md:16px` | 500 | siempre `font-mono` |

Reglas:

1. Tres familias, ni una más. Bebas Neue y Space Grotesk quedan fuera de v2.
2. Display solo en titulares y cifras; nunca en cuerpo ni navegación.
3. Secundaria para todo texto corrido e interfaz; mono para meta y controles.
4. Todos los botones V2 usan `--font-mono`, sin excepciones.
5. El hero mantiene el nombre en una sola línea (`nowrap` + `clamp`); no se
   parte ni se divide en dos columnas.

## 4. Tokens de implementación

```css
@theme {
  /* Tres escalones de superficie + un único acento azul. */
  --color-ink: oklch(11.5% 0.003 55);
  --color-carbon: oklch(16.5% 0.004 55);
  --color-ash: oklch(21.5% 0.005 55);
  --color-cream: oklch(98.4% 0.008 80);
  --color-soft-ink: color-mix(in oklch, oklch(98.4% 0.008 80) 66%, oklch(11.5% 0.003 55));
  --color-line: oklch(98.4% 0.008 80 / 0.1);

  --color-ember: oklch(72% 0.12 271);
  --color-ember-hover: oklch(77% 0.1 271);
  --color-ring: var(--color-ember);

  --radius-sm: 0.125rem;
  --radius-md: 0.25rem;
  --radius-lg: 0.375rem;

  --ease-site: cubic-bezier(0.2, 0.7, 0.2, 1);

  --animate-rise: rise 0.9s var(--ease-site) forwards;
  --animate-fade-in: fade-in 0.6s ease-out forwards;
}

/* display/body son las Docker (trío v2 §3) */
@theme inline {
  --font-display: var(--font-docker-display), system-ui, sans-serif;
  --font-body: var(--font-docker-body), system-ui, sans-serif;
  --font-sans: var(--font-body);
  --font-heading: var(--font-display);
}
```

Radios en uso: `sm` 2px, `md` 4px, `lg` 6px (cards, `v2-ring-cta`,
`rounded-md` en chips), pill del navbar 8px fijos y esquinas del hero/bandas
48px.

### Mapeo de tokens Starwind (`:root, .dark`)

`v2-layout.astro` pone `<html class="dark">`: v2 es dark-only y activa las
variantes `dark:` de Starwind. No se reintroduce el azul de Starwind.

| Token Starwind | → | Token v2 |
| -------------- | - | -------- |
| `--background` | → | `--color-ink` |
| `--foreground` | → | `--color-cream` |
| `--card` / `--popover` | → | `--color-carbon` |
| `--primary` / `--primary-foreground` | → | `--color-harbor` / `--color-cream` |
| `--primary-accent` | → | `--color-harbor-hover` |
| `--secondary` | → | `color-mix(cream 12%, ink)` |
| `--muted` | → | `color-mix(cream 7%, ink)` |
| `--muted-foreground` | → | `--color-soft-ink` |
| `--accent` | → | `--color-line` |
| `--border` / `--input` | → | `--color-line` |
| `--outline` | → | `--color-ember` |
| `--radius` | → | `0.375rem` |
| `--info` … `--error` | → | defaults de Starwind (solo estados semánticos) |

### Variables de componentes

| Variable | Dónde | Valor / origen |
| -------- | ----- | -------------- |
| `--v2-nav-bg` | `.v2-nav` | La escribe `navbar.ts`: `var(--color-ink)` o `var(--color-carbon)` |
| `--v2-nav-hover` | `.v2-nav` | `--color-ember`: color del link en hover |
| `--v2-ring` | `.v2-nav` | `--color-cream`: trazo del anillo del CTA |
| `--v2-ring-angle` | `@property` (`<angle>`) | 0deg → 360deg, anima el `conic-gradient` |
| `--v2-lab-radius` | `.v2-lab` | 48px → 0px según scroll |
| `--reveal-delay` | `.v2-reveal` | `0/80/160ms` (filas), `min(i·25, 300)ms` (iconos) |
| `--v2-hero-h` | `.v2-hero` | `calc(max(620px, 62svh) + 96px − 98px)`; móvil `calc(min(max(560px, 72svh), 640px) + 96px − 98px)` |
| `--v2-logo-h` | `.v2-hero` | `96px` (alto de la tira) |
| `--v2-grid-margin` | `.v2-hero` | 64px → 48 (<1024) → 32 (<768) → 24 (<600) |
| `--v2-art-scale` / `--v2-art-base` | `.v2-hero__zone` | 1.2 → 1.1 (<1366) → 1 (<1024); base = `min(hero−logos, 1100px)` |
| `--v2-logo-cols` / `--v2-logo-cols-mobile` | `.v2-hero-logos` | 5 / 3 |
| `--v2-logo-size` | `.v2-hero-logos` | `36px` en el hero |
| `--d` | `.v2-hero-anim` | retardos de entrada `0.08s / 0.18s / 0.34s` |

Utilidades: `bg-ink text-cream` (base), `bg-carbon` (banda y cards), `bg-ash`
(tiles sobre carbon), `text-ember` / `bg-ember` / `border-ember`,
`font-display` / `font-body` / `font-mono`, `ease-site`. Nunca valores
arbitrarios de color: usa solo `ember` y `ember-hover` para el acento e `ink`
para el texto sobre el acento.

## 5. Navbar

Estructura: `header.v2-header` fijo (`inset: 0 0 auto`, `z-50`,
`padding: 12px clamp(24px, 4vw, 64px) 0`) con una pill `.v2-nav`
(`max-width: 1200px`, `min-height: 56px`, radio 8px, borde
`color-mix(cream 16%, transparent)`, sombra suave, fondo `--v2-nav-bg`).

| Zona | Contenido | Comportamiento |
| ---- | --------- | -------------- |
| Wordmark | `@roldyoran` + punto ember 6px | Mono 13/500, siempre crema |
| Contador | `#v2-scroll-pct` (`00%`) | Mono 10px `soft-ink`; oculto <1080px |
| Links | Starwind `NavigationMenu` (`size="sm"`) | Hover: texto ember + subrayado 1px que crece desde el centro |
| Utilidades | GitHub (ghost + `Tooltip`), CV (`outline`), «Contrátame» (`RingCta`) | Ocultas <1080px |
| Móvil | `Sheet` con `SheetTrigger` y menú vertical | `<1080px`; `closeOnNavigate` |

`v2-layout.astro` fija `section[id] { scroll-margin-top: 5.5rem }` para que los
anclajes del menú no caigan bajo la pill.

Estados y detalles:

- Enlace activo: `aria-current="page"` + `data-active` (`aria-current` sin
  `data-active` no se usa).
- Hover de botones ghost/outline dentro de la pill: velo
  `color-mix(cream 12%, transparent)` (`@layer utilities`).
- El CTA del navbar es `ember` con texto `ink` y **mantiene el mismo acento
  en hover**; la señal es el anillo crema del perímetro. El `hover`
  `ember → ember-hover` queda para CTAs fuera del navbar.
- Entrada: fade puro `v2-nav-in 0.9s ease 0.5s` (réplica Docker, sin
  desplazamiento). El header queda siempre visible: no se oculta ni se
  traslada al hacer scroll.

### Sincronía de superficie

La pill es sólida (sin blur ni transparencia) y su fondo sigue el tono de la
sección que tiene detrás. El mecanismo es declarativo: cada sección de primer
nivel anota su superficie en markup (`data-v2-surface="carbon"`; sin atributo
se asume `ink`), el script valida ese literal con un type guard y escribe el
token correspondiente en `--v2-nav-bg` (`var(--color-ink)` /
`var(--color-carbon)`). No se leen colores computados ni se camina el DOM.

`src/scripts/v2/navbar.ts` mide `getBoundingClientRect()` en cada frame (rAF
coalescido) porque el hero es `sticky` y los offsets absolutos quedan
obsoletos. Línea de sonda a **72px** del viewport; sección activa a **180px**.
`ResizeObserver` sobre `<html>` re-mide cuando el layout cambia sin scroll.
Solo escribe en el DOM cuando el valor cambió (`surface`, `activeId`,
`percent` memoizados). Un `data-v2-surface` desconocido avisa por consola en
dev y cae a `ink`.

## 6. Hero

`#home` es `position: sticky; top: 0; z-index: 0`, altura `--v2-hero-h`,
`padding-top: calc(68px + 56px)` (navbar + aire), esquinas inferiores a 48px
y `overflow: hidden`. La banda siguiente se desliza por encima.

| Capa | Detalle |
| ---- | ------- |
| Canvas de partículas | `.v2-hero__particles` absoluto, `mask` que funde al 58% vertical y 7%/93% horizontal; `opacity` 0 → 1 al estar listo |
| Copy | Grid de 12 columnas, `max-width: 960px`, anclado arriba (`margin-top: 36px`) |
| Zona de arte | `.v2-hero__zone` cuadrada y centrada; el canvas se ancla a su rect |
| Tira de logos | `.v2-hero__logos` absoluta, `bottom: 40px`, lados 80px (24px <600) |

Motion del hero:

- Entrada del copy: `v2-hero-in 0.8s var(--ease-site) var(--d) both`
  (`translateY(-14px)` + fade), retardos `0.08s / 0.18s / 0.34s`.
- Zona de arte: `v2-zone-in 2.4s var(--ease-site) backwards`
  (`translateY(-24px) scale(1.9)` → `1`).
- Partículas (`src/scripts/v2/hero.ts`): `mountDockerParticles(canvas,
  { topCutRows: 4 })`, intro de **4800ms** con `easeInOutSine`, dispersión
  1 → 0, `spread = 1.25 · hypot(ancho, alto)`, `setView` centrado en la zona,
  `ResizeObserver` sobre hero y zona, `play/pause` según
  `prefers-reduced-motion` y guard anti-HMR (`data-v2-hero-init`).

### Tira de logos (`hero-logos.astro`)

| Prop | Valor en el hero |
| ---- | ---------------- |
| `items` | `heroLogoLabels` (24 labels: `OpenCode`, `Claude Code`, `Pi`, `GPT`, `Claude AI` + glifos Tabler + `Linux`, `PostgreSQL`, `RabbitMQ`) |
| `cells` | 5 (3 visibles <600px; las celdas 4+ se ocultan) |
| `columns` / `mobileColumns` | 5 / 3 |
| `tone` | `mono` |
| `tall` | `96px` de alto por celda |
| `iconSize` | 36px |

Reglas del conveyor (`src/scripts/v2/hero-logos.ts`):

1. Un cursor ordenado compartido: la celda 0 empieza con el label 0, la 1 con
   el 1, etc.; cada tick avanza el cursor una posición.
2. **Exactamente una celda cambia por tick**, en rondín.
3. Un label ya visible en otra celda no se asigna: nunca se repite icono.
4. Tick cada **2400ms**; el crossfade dura **1100ms** y la limpieza de la clase
   `is-out` **1300ms**.
5. Se pausa si la tira sale del viewport (`IntersectionObserver`) o la
   pestaña está oculta.
6. El tooltip (Starwind `Tooltip`, `disablePortal`) se actualiza con el icono:
   el texto vive en `[data-v2-logo-tooltip]` y el label en
   `data-label`.
7. Con `prefers-reduced-motion` no se inicializa: se queda la primera imagen.
8. El tono `mono` fuerza `brightness(0) invert(1)` sobre Tabler y sobre los
   logos `.astro`; `TechIcon variant="mono"` usa además la variante outline
   cuando existe (PostgreSQL).

## 7. Experiencia (`#experience`)

Banda `carbon` con `data-v2-surface="carbon"` y `.v2-lab`. Ritmo vertical:
contenedor `pt-24 md:pt-32 pb-14 md:pb-16`, cabecera con `pb-6`, lista con
`mt-2 md:mt-4` (el primer rol queda pegado al titular).

- Cabecera: badge mono `02 · Experiencia` (número ember) + H2 con la segunda
  mitad en `cream/55`. Cierra con una hairline `border-cream/15`.
- Timeline: `<ol>` con raíl `::before` (2px, degradado `cream/55` →
  `cream/[0.06]`, `top/bottom: 8px`, `left: 7px`) y `pl-6 md:pl-8`.
- Cada fila: dot absoluto a 24px del borde; el rol actual (`01`) es un dot
  ember con halo `oklch(72% 0.12 271 / 0.18)`, los demás huecos (`cream/70` con
  halo blanco 5%). `group-hover:scale-110`.
- Grid: `md:grid-cols-[7.5rem_minmax(0,1fr)]` y
  `lg:grid-cols-[8rem_minmax(0,1fr)_11.5rem]` →
  `periodo | rol + descripción + tech | métricas`.
- Métricas: `<dl>` en 3 columnas en móvil/tablet y columna dividida en `lg`
  (borde izquierdo + `divide-y`).
- Separadores: `after` de 1px `cream/10` por fila; hover de fila
  `bg-white/[0.04]`, índice a `ember` y chips de tech de `cream/50` a
  `cream/75`.
- Reveals: `.v2-reveal` + `data-v2-reveal`, retardos `0/90/180ms`.
- Datos ficticios (3 roles): Nebula Cloud Labs, Orbit Systems, Pixel Foundry.
  El pie aclara que la sección es de prueba.

El script (`experience.ts`) hace dos cosas: reveal-on-scroll
(`IntersectionObserver`, `threshold 0`, `rootMargin -12%`, `unobserve` tras
entrar) y el desredondeo de las esquinas (`--v2-lab-radius`). Ambos respetan
`prefers-reduced-motion` en caliente y hay fallback `<noscript>`. El observer
está acotado a `#experience` para no competir con el de `#scroll-study`.

## 8. Proyectos (`#projects`)

Sección elegida para el portafolio: escaparate con scroll. En desktop el stage
es sticky y ocupa el viewport, con el contenido centrado: el título y la lista
de proyectos (izquierda) se quedan quietos y el panel derecho cambia con el
scroll. Las fichas comparten una celda de grid, así la altura no salta y el
cambio es un crossfade suave. Un clic en la lista salta al segmento del
proyecto elegido.

| Pieza | Regla |
| ----- | ----- |
| Layout | `grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]`, `gap-16`; una columna en móvil |
| Track / stage | Track de `--project-count × 100svh`; stage `position: sticky; top: 0; min-height: 100svh` con centrado seguro (`margin-block: auto`). `.v2-lab` no usa `overflow: hidden` para no romper el sticky |
| Título | Badge + H2 de la sección dentro de la columna izquierda, justo encima de la lista; en desktop se queda fijo con el stage y en móvil precede a la lista en el flujo normal |
| Selector | `<ul>` con hairlines; cada fila es un `<button>` con `aria-controls`, `aria-current="true"` en el activo, contador y barra de progreso |
| Fichas | `<article data-project-panel>` apiladas en la misma celda (`grid-area: 1/1`): captura 16/10, nombre display, tagline, métricas, stack y CTAs |
| Scroll → activo | Desktop: progreso del scroll sobre el track (`floor(progress × n)`). Móvil: panel más cercano al centro del viewport |
| Clic | Desktop: `scrollTo` al centro del segmento. Móvil: `scrollIntoView`. Ambos suaves (o `instant` con reduced motion); un lock de 900ms evita el parpadeo del resaltado |
| Reveal | Móvil: `data-visible` con transición de opacidad + `translate` + `blur`. Desktop: crossfade entre paneles (`data-active`) |
| Estados | Hover y activo del selector con variantes Tailwind: `hover:bg-white/[0.03]`, `aria-[current=true]:bg-white/[0.045]`, `group-aria-[current=true]:text-…` |
| Datos | `toProjectViews()` resuelve ES/EN desde `content.ts`: nombre, tagline, métricas e imagen reales |

`src/scripts/v2/projects.ts` valida las claves `data-project-trigger` /
`data-project-panel` en la frontera, usa selectores tipados, se protege de
dobles inicializaciones bajo HMR y con `prefers-reduced-motion` muestra todas
las fichas y salta sin animación.

## 9. Study temporal (`#scroll-study`)

Sección `ink` con datos inventados para probar el scroll, sin
`data-v2-surface` (hereda `ink`). Contiene `#experience-muestra`, `#projects-muestra`,
`#about`, `#contact` e `#icon-library`. Reutiliza los mismos patrones: badge
mono, H2 display, cards `carbon`, chips mono, `Button variant="primary"`
(ahí sí con el hover del sistema). reveals escalonados.

| Bloque | Contenido |
| ------ | --------- |
| `experience-muestra` | Puesto ficticio, grid 3/9, chips de tech |
| `projects-muestra` | 3 cards (`bg-carbon`, `hover:border-ember/40`), índice + métrica |
| `about` | Texto + 4 stats en cards `carbon` |
| `contact` | Card `carbon` con CTA `mailto:` ficticio |
| `icon-library` | 40 fichas de `components/icons/tech` (original, gris, Tabler) |

`scroll-study.ts` duplica la lógica de reveal + radio de `experience.ts`
sobre `#scroll-study`, porque es un laboratorio que se eliminará antes de
publicar. También lleva su propio `<noscript>`.

## 10. Movimiento

| Animación | Duración / easing | Disparador |
| --------- | ----------------- | ---------- |
| `v2-nav-in` (header) | 0.9s `ease`, delay 0.5s | carga |
| `v2-hero-in` (copy) | 0.8s `--ease-site`, `--d` | carga |
| `v2-zone-in` (arte) | 2.4s `--ease-site` `backwards` | carga |
| Intro de partículas | 4800ms `easeInOutSine` | carga |
| `rise` (`animate-rise`) | 0.9s `--ease-site`, delay `0.55s + i·0.12s` | entrada de las celdas de logos |
| `fade-in` (`animate-fade-in`) | 0.6s `ease-out` | disponible, sin uso actual |
| `.v2-reveal` | 0.9s `cubic-bezier(0.16, 1, 0.3, 1)` + `--reveal-delay`; opacity + translate + blur | `IntersectionObserver` |
| Crossfade de proyectos | 0.6s `--ease-site`; opacity + translate + blur | scroll del track / clic |
| Reveal móvil de proyectos | 0.6s `--ease-site`; opacity + translate + blur | `IntersectionObserver` |
| Conveyor de logos | tick 2400ms, crossfade 1100ms | intervalo + visibilidad |
| `v2-ring-spin` | 4.5s `linear infinite` | hover/focus del CTA |
| Escala del CTA | 1 → 1.02 en 450ms `--ease-site` | hover/focus-within |
| Fade del anillo | `opacity` 450ms | hover/focus del CTA |
| Sincronía de navbar | rAF por frame | scroll / resize / layout |

Política `prefers-reduced-motion`:

- Regla global: `*, *::before, *::after { animation: none !important;
  transition: none !important; }`.
- Fallbacks por componente: hero visible y estático, zona sin animación,
  partículas en pausa/`disperse: 0`, reveals visibles, radio de bandas a 0,
  conveyor sin inicializar, CTA sin escala, header visible sin animación.
- Los scripts escuchan `change` del media query y aplican el estado final sin
  recargar.

## 11. Componentes y Starwind

Regla Starwind-first: todo lo interactivo se construye con
`@/components/starwind/*` (`Button`, `Sheet`, `Tooltip`, `NavigationMenu`,
`Separator`…). Solo se escribe un componente propio cuando Starwind no tiene
equivalente, y el hueco se documenta junto al componente.

| Componente v2 | Por qué existe |
| ------------- | -------------- |
| `navbar.astro` | Shell de site-navbar (Starwind no lo tiene); dentro todo es Starwind |
| `nav-menu.astro` | `NavigationMenu` compartido: horizontal en desktop, vertical en el Sheet |
| `ring-cta.astro` | Envoltorio `.v2-ring-cta` con anillo cónico; usa `Button variant="primary"` |
| `hero.astro` | Layout sticky + canvas + tira de logos |
| `hero-logos.astro` | Conveyor ordenado; envuelve `TechIcon` con `Tooltip` |
| `experience.astro` | Timeline editorial (contenido, no control) |
| `projects.astro` | Escaparate con scroll: selector sticky + fichas de detalle (`projects.ts`) |
| `scroll-study.astro` / `icon-library.astro` | Laboratorio temporal |

Componentes Starwind instalados: `accordion`, `badge`, `button`, `card`,
`input`, `label`, `navigation-menu`, `separator`, `sheet`, `textarea`,
`toast`, `tooltip`. En v2 se usan `button`, `navigation-menu`, `separator`,
`sheet` y `tooltip`. `Toast` necesita `<Toaster />` montado antes de disparar
toasts (v2 todavía no lo monta).

### CTA con anillo (`v2-ring-cta`)

- `span.v2-ring-cta` con `isolation: isolate` y `border-radius: 0.375rem`.
- `::before` con `conic-gradient` de dos trazos crema (`--v2-ring`), máscara
  `mask-composite: exclude` para dejar solo una banda de 2px en `inset: -2px`.
- Reposo: `opacity: 0`, animación pausada. Hover/focus-within:
  `opacity: 1` en 450ms y `animation-play-state: running`.
- Escala: `1 → 1.02` en 450ms con `--ease-site`, `transform-origin: center`,
  `will-change: transform`; la misma curva para entrar y salir.
- El botón interno conserva `variant="primary"` (harbor/cream) y el `font-mono`
  uppercase del sistema.

## 12. Iconografía

Dos capas de Tabler más los logos propios:

| Capa | Archivo | Render |
| ---- | ------- | ------ |
| UI | `src/data/tabler-ui-icons.ts` | `tabler-ui-icon.astro` / `IconByName` |
| Tech | `src/data/tabler-icons.ts` | `tabler-tech-icon.astro` |
| Marcas sin glifo Tabler | `src/components/icons/tech/*.astro` | `TechIcon` |

`TechIcon` (`name`, `size = 18`, `strokeWidth = 1.75`, `variant`) es el punto
de entrada para cualquier label de tecnología y resuelve contra el catálogo
`src/data/technologies.ts`:

- `auto`: icono del catálogo (Tabler o `.astro`).
- `tabler` / `original`: fuerzan un lado cuando existe.
- `mono`: usa la variante outline (`tech.mono`) si existe y cae a `auto`.
  Es el modo del hero.

En el hero la tira usa `heroLogoLabels` (24 labels) en `variant="mono"`,
`cells=5` y `tone="mono"`. `heroPinnedLabels` es solo del hero legacy
(`home.astro`): V2 no fija celdas, rota en orden.

El tooltip de cada celda se actualiza con el icono activo
(`data-v2-logo-tooltip`), nunca lee una capa oculta. El `(hover: hover) and
(pointer: fine)` que suprime tooltips en táctil existe solo en el hero legacy;
en v2 el `Tooltip` de Starwind responde a hover y foco.

## 13. Accesibilidad

- Foco: `outline: 2px solid var(--color-ring)` con `offset 3px`; el anillo
  ember pasa AAA sobre ink, carbon y ash. No hay superficies claras donde
  invertirlo.
- Skip link en `v2-layout.astro` (`#v2-main`), visible al enfocar, harbor/cream.
- Enlaces del navbar: `aria-current="page"` en el activo; la `nav` del Sheet
  lleva `aria-label` localizado y el `SheetContent` recibe `closeLabel`.
- Cada sección declara `aria-labelledby` apuntando a su `h2`/`h3`.
- Contenido decorativo (`canvas`, tiras de logos, dots del timeline) es
  `aria-hidden`; el label de la tira va en un `sr-only`.
- Tooltips con `disablePortal` para que el script actualice el texto en su
  sitio.
- Contraste: usa la escalera de §1. `cream/60` (6.8:1 sobre carbon) como
  mínimo de texto legible; `cream/50`/`45` solo en metadatos mono cortos y
  `cream/40`–`35` en notas decorativas o texto grande (`3:1`).
- `prefers-reduced-motion` se respeta en CSS y en cada script.
- La página es `noindex, nofollow` mientras siga siendo borrador.

## 14. TypeScript — reglas y tipos avanzados

Principio (skills `typescript-best-practices` + `typescript-advanced-types`):
lo ilegal no se puede construir; lo externo se valida en la frontera; de lo
demás avisa el compilador. TS estricto, `any` prohibido, sin `.js`.

| Regla | En v2 |
| ----- | ----- |
| Uniones discriminadas | Variantes con `kind` literal; nada de bolsas de opcionales. |
| Sin `as` | Cada `as` es un crash futuro. Si TS no infiere: falta discriminante, fuente demasiado ancha o frontera sin parsear. |
| Exhaustividad | `const _exhaustive: never = x;` en ramas default. |
| `satisfies` | Valida config sin ensanchar literales. |
| `unknown` en fronteras | fetch, `JSON.parse`, `dataset`, params. Dentro se confía en los tipos. |
| Guards verificadores | `isX`/`hasX` que comprueban de verdad (`Object.hasOwn`, regex). Un guard que miente es peor que un `as`. Sin zod. |
| Derivar antes que declarar | `keyof typeof`, `Pick`/`Omit`, `Parameters`, `ReturnType` antes que una interfaz nueva. |
| Args como objeto | Nada posicional salvo hot paths (loop de partículas). |
| Tipo total más simple | `T[]` mientras todo sea total. |
| Dónde vive cada cosa | Tipos en `src/data/types.ts`; cliente en `src/scripts/v2/*.ts`; sin `console.log` final (los avisos de dev van tras `import.meta.env.DEV`). |

Ejemplos reales del repo:

```ts
// Superficie del navbar: mapa de tokens + guard verificado (navbar.ts)
const SURFACE_TOKENS = {
  ink: "var(--color-ink)",
  carbon: "var(--color-carbon)",
} as const satisfies Record<string, `var(--color-${string})`>;

type Surface = keyof typeof SURFACE_TOKENS;

function isSurface(value: string): value is Surface {
  return Object.hasOwn(SURFACE_TOKENS, value); // nunca `as`
}

// Dominio medido por frame: interfaces readonly, sin asserts
interface NavSection {
  readonly element: HTMLElement;
  readonly id: string;
  readonly surface: Surface;
}

interface SectionBox {
  readonly section: NavSection;
  readonly top: number;
}

// Tipos de props con literales: el compilador valida los href del menú
const navLinks = [
  { href: "#home", label: t.nav.home },
  { href: "#experience", label: t.nav.work },
] satisfies { href: `#${string}`; label: string }[];
```

Regla de oro: si un token o variante nuevo no rompe la compilación en todos
sus usos, el tipo está mal escrito.

## 15. Contratos DOM (markup ↔ scripts)

| Selector / atributo | Owner | Uso |
| ------------------- | ----- | --- |
| `[data-v2-nav]` | `navbar.ts` | Pill; destino de `--v2-nav-bg` |
| `[data-v2-nav-link]` | `navbar.ts` | Enlaces del `NavigationMenu` de desktop |
| `#v2-scroll-pct` | `navbar.ts` | Contador de scroll |
| `main > section[id]` + `data-v2-surface` | `navbar.ts` | Superficie de la pill |
| `main section[id]` | `navbar.ts` | Sección activa (incluye anidadas) |
| `[data-v2-hero]`, `[data-v2-particles]`, `[data-v2-zone]` | `hero.ts` | Partículas y arte |
| `[data-v2-hero-logos]`, `[data-v2-logo-cell]`, `[data-v2-logo]`, `[data-v2-logo-tooltip]` | `hero-logos.ts` | Conveyor y tooltip |
| `[data-v2-reveal]` | `experience.ts` / `scroll-study.ts` | Reveal-on-scroll (acotado a su sección) |
| `[data-v2-projects]`, `[data-project-track]`, `[data-project-stage]` | `projects.ts` | Raíz del escaparate y track sticky |
| `[data-project-trigger]` / `[data-project-panel]` | `projects.ts` | Claves del selector ↔ panel |
| `[data-project-counter]` / `[data-project-progress]` | `projects.ts` | Contador y barra de progreso |
| `[data-active]` / `[data-visible]` | `projects.ts` + CSS | Estado del panel (desktop / móvil) |
| `#experience` / `#scroll-study` + `[data-v2-hero]` | scripts | `--v2-lab-radius` |

## 16. Pendientes antes de publicar

- Reemplazar los datos ficticios de `#experience` y eliminar
  `#scroll-study`/`#icon-library` (y sus scripts duplicados).
- Quitar `noindex, nofollow` del layout y revisar el `title`/`description` de
  la ruta.
- Crear `/es/v2` o retirar `language-switcher.astro` (hoy está sin usar).
- Actualizar el copy del study que dice que «la navbar se esconde al bajar»:
  el navbar ya es siempre visible.
- `ember-hover` solo se usa en CTAs fuera del navbar (hoy, el CTA de contacto
  del study); el CTA del navbar mantiene `ember` en hover.
- `nav-links` y utilidades se ocultan a 1080px; verificar en tablet vertical.
