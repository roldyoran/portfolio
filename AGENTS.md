# AGENTS

## Project Structure

```
src/
├── components/          # UI (kebab-case .astro, no inline scripts)
│   ├── about.astro      # Text-only About focused on AI agents and automation
│   ├── contact.astro    # Full-screen centered contact: email, copy, CV, social
│   ├── hero.astro       # Sticky hero (one-line name, summary, ordered logos)
│   ├── hero-logos.astro # Ordered logo conveyor + Starwind Tooltip labels
│   ├── navbar.astro     # Navbar: NavigationMenu + Sheet drawer + Button CTAs
│   ├── nav-menu.astro   # Shared Starwind NavigationMenu (desktop / sheet)
│   ├── projects.astro   # Project rows: image + metrics + stack + CTAs
│   ├── experience.astro # Timeline with highlights and tech icons
│   ├── skills.astro     # Skills grid (AI bento + category cards)
│   ├── skills-disclosure.astro # Compact home band that expands into Skills
│   ├── ring-cta.astro   # Starwind Button wrapper with rotating ring hover
│   ├── language-switcher.astro # Starwind ES/EN segmented switch (Button pair)
│   ├── icons/           # Social, Tabler UI/tech wrappers + IconByName/TechIcon
│   │   └── tech/        # Original .astro brand fallbacks (mono variants for the hero)
│   └── starwind/        # Starwind UI components (PascalCase, CLI-generated)
├── data/                # Portfolio content (single module) + shared types
│   ├── content.ts       # config, experience, projects, about + heroLogoLabels
│   ├── technologies.ts  # Tech catalog: every label -> .astro logo or Tabler glyph
│   ├── tabler-icons.ts  # Raw Tabler tech SVG imports + TablerTechIcon union
│   ├── tabler-ui-icons.ts # Raw Tabler UI SVG imports + TablerUiIcon union
│   └── types.ts         # TypeScript interfaces for content + components
├── i18n/
│   ├── config.ts        # Lang keys, URL helpers
│   └── ui.ts            # UI strings + useTranslations(lang)
├── layouts/
│   └── layout.astro     # HTML shell: meta, noindex, fonts, Toaster, skip link, scroll margins
├── lib/
│   ├── experience-view.ts # Locale-resolved experience view model
│   └── projects-view.ts # Locale-resolved project view model (index A/B/C…)
├── pages/               # Thin routes only
│   ├── index.astro      # Spanish (/) → Layout + sections (lang="es")
│   └── en/
│       └── index.astro  # English (/en/) → Layout + sections (lang="en")
├── scripts/             # All client-side TypeScript (no inline scripts in .astro)
│   ├── contact.ts       # Copy email + Starwind toast (titles via data attributes)
│   ├── experience.ts    # "Unrounding" of the experience band corners on scroll
│   ├── hero.ts          # Particle intro anchored to the hero art zone
│   ├── hero-logos.ts    # Ordered conveyor: one cell per tick, no duplicate labels
│   ├── hero-particles.ts # Mesh-wave canvas dot field (setView/setDisperse/…)
│   ├── navbar.ts        # Scroll % + active section + pill surface sync
│   ├── reveal.ts        # Shared reveal-on-scroll for every [data-reveal]
│   └── skills.ts        # Mounts skills visuals when the disclosure opens
├── styles/
│   └── global.css       # Single stylesheet: Starwind tokens + design system + primitives
└── assets/
    ├── background.svg
    └── astro.svg
```

## Language conventions

- **TypeScript only**: All scripts, modules, and logic must be written in TypeScript (`.ts` or `.astro` files).
- **No JavaScript**: Plain JavaScript (`.js`) files are not allowed. Never create `.js` files or use `any` types unless absolutely unavoidable.
- **TypeScript instructions (obligatorio)**: antes de leer o editar cualquier `.ts` / `.tsx` (incluidos los `<script>` de los `.astro`, que tambien son TypeScript), lee siempre las instrucciones TypeScript del repo: `.agents/skills/typescript-best-practices/SKILL.md` (mas sus ejemplos en `references/patterns.md`) y `.agents/skills/typescript-advanced-types/SKILL.md` cuando haya logica de tipos compleja (generics, conditional/mapped/template-literal types, utility types). Aplica su disciplina: discriminated unions, branded types, `unknown` antes que `any`, sin `as`, jerarquia de narrowing, exhaustividad con `never`, `satisfies`, validacion en el borde y tipos derivados del schema.

## Naming conventions

- All component files must use **kebab-case** (e.g. `hero-logos.astro`, `language-switcher.astro`).
- All icon files under `src/components/icons/` must use **kebab-case** (e.g. `tabler-tech-icon.astro`, `google-mail.astro`). Prefer Tabler for UI and tech icons. The `.astro` files in `src/components/icons/tech/` are the original brand fallbacks for logos Tabler does not ship, plus white `mono` variants for the hero strip.
- Never use PascalCase, camelCase, or uppercase letters in file names.
- Imports must match the kebab-case file names exactly.
- **Starwind exception**: everything under `src/components/starwind/` is CLI-generated and keeps its PascalCase names (`Button.astro`, `SheetContent.astro`, `variants.ts`). Do not rename these files or their imports; the Starwind CLI tracks them in `starwind.config.json`.

## Quick reference (important points)

- Do not run a full build unless the site owner explicitly asks you to. Development work should be done against the dev server.
- Import alias: use `@/` for imports (e.g. `import Layout from "@/layouts/layout.astro"`).
- Stack: Astro v7, Tailwind CSS v4 (tokens in `src/styles/global.css`), Starwind UI v3 (generated components in `src/components/starwind/`).
- Dev / Build / Preview (use Bun to run scripts):
  - `bun run dev` (http://localhost:4321)
  - `bun run build`
  - `bun run preview`
  Note: package.json scripts are standard Astro scripts ("dev": "astro dev", "build": "astro build", "preview": "astro preview"). Bun can run these npm scripts. The repository's `packageManager` field may still mention pnpm — that's informational and can be updated if you want to standardize on Bun.
- Node: project requires Node >= 22.12.0 (see `package.json` engines).
- Tailwind and styling:
  - Ember rule: only `--color-ember` (base CTA/active) and `--color-ember-hover` (CTA hover) are allowed. Text on ember is always `ink`; text on dark is `cream`/`soft-ink`. Do not add another accent token.
  - The site is **full dark**: `ink` (base) → `carbon` (raised band: experience) → `ink` (rest), with `carbon` cards + `ash` tiles. No light section backgrounds.
  - There is intentionally no `tailwind.config.*` file in this project: the design tokens and theme are declared inside CSS using `@theme` and custom layers. `src/styles/global.css` is the single stylesheet (Starwind tokens + design-system tokens + header/lab primitives).
  - **Tailwind-first (obligatorio)**: usa siempre Tailwind en todo lo que se pueda. Tailwind utilities take priority over custom CSS for all styling. Use Tailwind utility classes for layout/spacing/typography/responsive behavior. Reserve custom CSS only for global tokens, component primitives, and exceptional cases (complex selectors, theme variables, keyframes that are not provided by Tailwind). Cuando crees libreria de componentes, design tokens o patrones responsive, lee antes `.agents/skills/tailwind-design-system/SKILL.md` (y `references/details.md` si el caso lo requiere).
  - If you add a `tailwind.config.*` later, ensure `content` globs include `.astro`, `.ts`, `.tsx`, `.js`, and templates under `src/` so Tailwind can scan and generate utilities.
- Editing content:
  - Edit `src/data/content.ts` for site copy: site config (`email`, `social`, `cvFile`, `hero`), experience, projects, about, `heroLogoLabels`. Types are in `src/data/types.ts` (only edit types if needed). Long-form copy keeps `*Es` fields for the Spanish variants.
- Tech catalog & icons:
  - **Tech catalog**: `src/data/technologies.ts` is the single source of truth for every technology label (projects, experience, hero) and its icon. Each entry has a `category`, a primary `icon` (`{ kind: "astro", file }` for the monochrome logos in `src/components/icons/tech/`, or `{ kind: "tabler", name }` for a Tabler glyph), plus optional `original`/`tabler` variants and `generic` (neutral glyph when the brand has no icon: SQL, Prometheus, Open LLMs). To support a new technology, add one entry here plus its SVG; `TechIcon` warns in development when a label is missing.
  - `TechIcon` is the single entry point for tech labels in components. Raw Tabler tech SVGs live in `src/data/tabler-icons.ts` and render through `tabler-tech-icon.astro`. `getTech(label)` resolves the catalog entry; sections prefer the original `.astro` logo when the catalog has one and fall back to `auto`.
  - The hero logo strip uses `heroLogoLabels`: real Tabler brand glyphs plus the `.astro` OpenCode, Claude Code, Pi and GPT logos, all rendered with `tone="mono"`.
  - Tabler ships brand glyphs for Go, Rust, TypeScript, JavaScript, Python, MySQL, React, Node.js, Astro, Vue, Tailwind, Svelte, GraphQL, Docker, Git, GitHub, GitHub Copilot, AWS, Cloudflare and OpenAI. Java, PostgreSQL, Redis, Kubernetes, Linux, RabbitMQ, gRPC, CI/CD, FastAPI, Hono, Drizzle, Turso, SQLite, Grafana, GCP, Cloudflare Workers, Claude/Opus, OpenCode, Pi, Oh-my-pi and Antigravity use the original `.astro` logos outside the hero.
  - The hero logo tooltip is updated by `hero-logos.ts` from the active logo's `data-label`, so it never reads a hidden layer. It is hover-only (`(hover: hover) and (pointer: fine)`).
- SVG icons & UI icons:
  - All icon files under `src/components/icons/` use kebab-case. UI icons use Tabler raw SVGs in `src/data/tabler-ui-icons.ts` via `tabler-ui-icon.astro` or `IconByName`. Tech icons use `TechIcon`; social icons stay in `src/components/icons/`. There is no `@lucide/astro` dependency.
- Components & client scripts:
  - All hand-written component files use kebab-case naming. All client-side logic lives in `src/scripts/*.ts`. Components import them like `<script>import "@/scripts/reveal"</script>` inside `.astro` files (each page calls `initReveal()` once). There should be no inline script tags with raw JavaScript in `.astro` files.
  - Page-level scripts are idempotent where re-execution is possible (dev HMR): `hero.ts` and `contact.ts` guard with a dataset flag.
  - Starwind components under `src/components/starwind/` are the exception: CLI-generated PascalCase files whose behavior comes from `@starwind-ui/astro` primitives. Do not restructure them; tune classes in `variants.ts` or override tokens in `src/styles/global.css`.
- Layout & sections:
  - `src/layouts/layout.astro` is the HTML shell (meta, noindex, fonts via Astro `Font`, `<Toaster />`, skip link, global section scroll margins). Pages at `src/pages/index.astro` (`/`, Spanish) and `src/pages/en/index.astro` (`/en/`, English) pass `lang` down to every section.
- Breakpoints and responsive behavior:
  - Breakpoints used across the project: `md:` (~768px) and `lg:` (~1024px). Keep consistent spacing and utility usage.
- Internationalization (i18n):
  - Two locales are supported: Spanish (`/`, default) and English (`/en/`). UI strings and translation helpers are in `src/i18n/config.ts` and `src/i18n/ui.ts`. Section badges, nav labels, contact copy, project status labels (`live`/`repository`), aria labels and the skip link all resolve through `useTranslations(lang)`. When adding copy, keep both locales in sync.
- Motion & accessibility:
  - Reveal/animation scripts live under `src/scripts/` (hero, hero-logos, hero-particles, reveal, experience). Respect `prefers-reduced-motion` — every script short-circuits or settles to the final state, and the CSS disables animation/transition globally under reduced motion.
- CTA rule: CTAs use Starwind `Button` from `@/components/starwind/button` with `variant="primary"` (ember surface, ink text) or `variant="outline"`, plus `class="font-mono"` to keep the mono treatment.
- Starwind UI:
  - **Starwind-first rule**: build every UI piece with Starwind components. Only create a custom component when Starwind has no concrete equivalent, and document the gap next to it. Do not reimplement buttons, menus, dialogs, sheets, tooltips, inputs, cards, etc. by hand. Brand/tech logos (`TechIcon`) are content, not UI controls, so they stay as SVG components; wrap them with Starwind primitives (e.g. `Tooltip`) when they need behavior.
  - Install/add components with the Starwind CLI from the repo root: `bunx starwind@latest add <name>` (e.g. `bunx starwind@latest add dialog`). Check for updates with `bunx starwind@latest update --all --dry-run`; remove with `bunx starwind@latest remove <name>`.
  - Navbar composition: `src/components/navbar.astro` is only a layout shell because Starwind has no site-navbar block. Its interactive parts are Starwind components: `NavigationMenu` for desktop links, `Sheet` + `SheetTrigger`/`SheetContent` for the mobile drawer, `Button` for CTAs and icon actions, `Tooltip` for the GitHub/LinkedIn actions, and `Separator` inside the sheet. `src/components/nav-menu.astro` owns the shared `NavigationMenu` (horizontal desktop / vertical sheet); `src/scripts/navbar.ts` only handles the scroll %, the active section (`data-active` + `aria-current="page"`) and the pill surface (`data-surface` of the top-level section → `--nav-bg`). The language switcher (`language-switcher.astro`) is a Starwind `Button` pair (active `secondary` + `disabled`, inactive `ghost` link) in the desktop utils and the drawer footer.
  - Hero logo conveyor (`src/components/hero-logos.astro` + `src/scripts/hero-logos.ts`): exactly one cell changes per tick, in source-list order, wrapping from last to first. The same label may never be visible in two cells at once (labels are deduped and the script checks the other cells before assigning). Hover labels use Starwind `Tooltip` with `disablePortal` so the script can update the text as the icon changes. The timer pauses on `visibilitychange` so background tabs do no work.
  - Contact (`src/components/contact.astro` + `src/scripts/contact.ts`): the copy button carries `data-copy-email` plus `data-copied-title`/`data-error-title`; the script falls back to the Spanish titles. Copy feedback goes through a Starwind toast.
  - Config lives in `starwind.config.json` (root): framework `astro`, `componentDir` `src/components/starwind`, `utilsDir` `src/lib/utils`, CSS `src/styles/global.css`.
  - Installed components: `accordion`, `badge`, `button`, `card`, `input`, `label`, `navigation-menu`, `separator`, `sheet`, `textarea`, `toast`, `tooltip`. Import from `@/components/starwind/<name>`.
  - `SheetContent` has a `closeLabel` prop (local customization) so the close button's screen-reader text can be localized; pass it from the page/component using the sheet.
  - **Single stylesheet**: `src/styles/global.css` is the only stylesheet (Starwind tokens + design system + header/lab/ring/reveal/toast primitives). It is imported only by `src/layouts/layout.astro`. Do not create another CSS file.
  - `layout.astro` sets `<html class="dark">`: the site is dark-only and this activates Starwind's `dark:` variants.
  - Token mapping in `src/styles/global.css` (do not reintroduce Starwind's blue theme):
    - `--background` → `--color-ink`, `--foreground` → `--color-cream`
    - `--primary` → `--color-ember`, `--primary-foreground` → `--color-ink`, `--primary-accent` → `--color-ember-hover`
    - `--card` / `--popover` → `--color-carbon`; `--secondary` / `--muted` → neutral surfaces derived with `color-mix` from cream/ink; `--accent` → `--color-line`
    - `--muted-foreground` → `--color-soft-ink`
    - `--border` / `--input` → `--color-line`, `--outline` → `--color-ember`
    - `--radius` → `0.375rem` (matches sm/md/lg scale)
    - `--font-sans` → `--font-body`, `--font-heading` → `--font-display`
    - `--info`, `--success`, `--warning`, `--error` keep Starwind defaults (outside the palette; only for semantic states).
  - `Toast` needs the `<Toaster />` component mounted once (layout) before firing toasts.
  - Generated `variants.ts` files hold the Tailwind classes; edit them to tune a component, but keep using the mapped semantic tokens.
  - `.vscode/starwind.code-snippets` is generated by the CLI.
- Projects listing & icons:
  - Project rows are rendered in `src/components/projects.astro` (image + index letter + metrics + sorted stack + demo/repo CTAs). The overlay status (`live`/`repository`) and stack aria labels resolve through `useTranslations(lang)`.

## Developer notes & best practices

- Prefer Tailwind utilities; use `src/styles/global.css` only for global tokens, fonts, Starwind theme mapping, and truly global layout primitives.
- Restart the dev server after changing critical CSS or when adding new Tailwind utility patterns so the build system picks up changes.
- When you modify content.ts, those changes will be reflected on the next build/dev reload — no extra config needed.
- When adjusting animations or class names, check DevTools to ensure the expected Tailwind class names are present and that the CSS rules are generated. If an animation utility is not available, add a small component-level CSS rule or add a keyframe in `global.css`.
- Keep `.astro` components thin: server-side rendering for markup and minimal client-side hydration only when necessary. Use Astro islands patterns where you need client interactivity.

## Useful paths

- Content & types: `src/data/content.ts`, `src/data/types.ts`
- Tech catalog (labels + icons): `src/data/technologies.ts`, glyphs in `src/data/tabler-icons.ts`
- i18n: `src/i18n/config.ts`, `src/i18n/ui.ts`
- Styles & tokens: `src/styles/global.css` (single stylesheet)
- Starwind UI: `starwind.config.json`, `src/components/starwind/`, `bunx starwind@latest add <name>`
- Scripts (client): `src/scripts/*.ts`
- Components: `src/components/*.astro` (sections); `src/components/starwind/` (generated Starwind); icons under `src/components/icons/`
- View models: `src/lib/projects-view.ts`, `src/lib/experience-view.ts`
- Pages / locales: `src/pages/index.astro` (`/`, es), `src/pages/en/index.astro` (`/en/`, en)
- Fonts: Inter Tight (`--font-display`), Inter (`--font-body`), Geist Mono (`--font-mono`) via Astro Fonts in `astro.config.mjs`
- Design notes: `design-system.md`
- Dev scripts (package.json): `dev`, `build`, `preview` → run them with `bun dev`, `bun build`, `bun preview` or `bun run dev` etc.
