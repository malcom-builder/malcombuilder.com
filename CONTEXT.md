# CONTEXT.md — `malcom.builder` Portfolio (`d:\workspace\projects\portfolio`)

## 1. Objetivo y Posicionamiento
Sitio comercial de **`malcom.builder`** enfocado en resultados de negocio para empresas, profesionales y agencias desde `Argentina`:
1. **Asistente WhatsApp 24/7 & Bot de Caja PyME** (ventas fuera de hora, agenda en Google Calendar y control financiero por chat).
2. **Webs que Convierten Visitas en Clientes** (`Next.js`, panel `/admin` en `Supabase`, medición `GA4 / Meta Ads` y rescate `WordPress`).
3. **Sistemas Propios & Fin del Caos en Excel** (`.NET 10 + SQL`, accesos por rol `AuthMotion`, `$0` licencias mensuales por usuario).
4. **Socio Técnico en Marca Blanca** (`Figma → Next.js` y bots IA bajo NDA).

## 2. Stack y Versiones
- **Framework:** Next.js `16.2.6` (App Router) + React `19.2.4` + TypeScript Strict (`0` `any`)
- **Idiomas:** `next-intl` (`es`, `en`)
- **Estilos:** Tailwind CSS `^4` + tokens `Indigo + Ice Cyan & Orquídea Pastel` (`#1c223d` bg con `PointerSpotlight` sutil / `#242b4a` surface / `#aadcec` titulares / `#b388ff` acento pastel / `#949eb9` secundario) en `src/app/globals.css`.
- **Tipografía:** `Syne` (`--font-display` para títulos), `Inter` (`--font-sans`) e `IBM Plex Mono` (`--font-mono`).
- **Brief / Email / SEO:** Resend (`src/app/api/brief/route.ts`), GA4 (`src/lib/analytics.ts`), `JSON-LD` (`ProfessionalService`), `og-image.png` propia (`1200×630`).

## 3. Decisiones de Arquitectura (2026-11-28)
- **Home (`src/app/[locale]/page.tsx`):** Barra superior fija (`V4Navbar.tsx`) con logo hexagonal M y enlaces sin numeración con inicial `#B388FF` (`Enfoque`, `Qué resuelvo`, `Resultados`, `Contacto`), barra social izquierda (`V4Sidebars.tsx`), `V4Hero.tsx`, `About.tsx` (tarjeta de garantías comerciales), `Services.tsx` (selector vertical por pestañas), `Projects.tsx` (4 casos destacados alternados + grilla de 3 columnas por rubro) y `CTA.tsx` (3 objeciones frecuentes + cierre centrado) con `ES / EN` en el footer.
- **Subpáginas unificadas (`SubpageChrome.tsx`):** `/projects`, `/projects/[slug]`, `/brief` y `/privacidad` comparten el cabezal liviano `← malcom.builder` + `ES / EN`.
- **Fichas de casos (`/projects/[slug]`):** Formato ejecutivo de 1 página con CTA + 4 KPIs arriba del pliegue, visor híbrido `ProjectMockup.tsx` (demostración interactiva en vivo `BotLiveDemo.tsx` en primera pestaña para `whatsapp-ia` y `cashflow-bot`, capturas reales Desktop/Mobile con pie comercial de 1 línea por pestaña, contador `1 / N` y Lightbox a pantalla completa con teclado `ESC` / `←` / `→`) y lectura en 2 columnas.
- **`/brief` comercial de 3 pasos:** Sin pantalla previa, con atajo directo a WhatsApp preconfigurado según opción elegida.
- **Página `404` propia:** `src/app/not-found.tsx` y `src/app/[locale]/not-found.tsx`.
- **Identidad pública:** Solo `malcom` / `malcom.builder` y `Argentina` (cero apellido ni ciudad en copy, metadata ni `og-image.png`).
