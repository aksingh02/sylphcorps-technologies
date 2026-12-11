# SYLPHCORPS TECHNOLOGIES — tech.sylphcorps.com

Marketing site for SYLPHCORPS TECHNOLOGIES. *Innovation in Motion.*

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 ·
Three.js / React Three Fiber / drei / postprocessing · GSAP + ScrollTrigger · Lenis · Framer Motion · Lucide.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Hosting

The site is a static export (`output: "export"`): `npm run build` writes everything to `./out`.
`.github/workflows/deploy.yml` builds and publishes it to GitHub Pages on every push to `main`, at
**tech.sylphcorps.com** (set by `public/CNAME`). Pages use trailing-slash URLs (`/careers/`) so each
is a folder with its own `index.html`. The share image is a static file, `src/app/opengraph-image.png`.

## Contact form

GitHub Pages has no server, so the form posts to the parent site's endpoint,
`https://sylphcorps.com/api/contact/tech` (in the `sylphcorps` repo). That endpoint validates the
enquiry, rate-limits it, and forwards it with its server-only `NEWS_API_KEY` to the SylphCorps
backend, which emails the inbox and replies to the visitor. No key ever reaches this site.

The project types and budgets in `src/lib/site.ts` must match `src/lib/tech-contact.ts` in the
parent repo: change both together.

To test against a local copy of the parent site, set `NEXT_PUBLIC_CONTACT_ENDPOINT`
(for example `http://localhost:3200/api/contact/tech`) before `npm run dev`.

If delivery isn't configured or fails, the form says so and offers a pre-filled email instead.
It never fakes success.

## Where things live

| Path | What |
| --- | --- |
| `src/lib/site.ts` | All copy and data: services, process, tech, concept projects, contact options |
| `src/components/sections/*` | The 10 home-page sections |
| `src/components/three/*` | WebGL scenes (`HeroScene`, `OrbScene`), lazy loader `Scene3D`, CSS fallback `StaticOrb` |
| `src/components/visuals/*` | HTML/CSS interface mockups for service cards and concept work |
| `src/components/motion/*` | Lenis smooth scroll, text reveals, magnetic buttons, custom cursor |
| `src/app/services/[slug]` | Statically generated service landing pages |
| `src/app/{sitemap,robots,manifest,opengraph-image}.ts(x)` | SEO metadata routes |

## Theme, type and motion

- **Colours:** light mode is Bone porcelain (`#F3EFE7`) with Nero graphite (`#1C1C1E`) ink; dark mode
  swaps them. Every colour comes from CSS variables in `src/app/globals.css` (`:root` / `.dark`).
  The visitor's system setting is used until they pick a theme with the toggle (saved in `localStorage`).
- **Type:** same pairing as sylphcorpsmedia.com — Georgia serif for headings, the system sans-serif for body.
- **3D:** `src/components/three/palette.ts` holds the porcelain/graphite (light) and graphite/bone glow (dark) scene palettes.
- **Scroll effects** (`src/components/motion/ScrollFx.tsx`): `Parallax`, `ZoomCard3D` (3D card zoom),
  `MaskReveal` (cinematic window reveal), `StaggerIn`; plus the scroll-driven `Marquee` section.

## Performance and accessibility

- 3D code is split into separate chunks (`next/dynamic`, `ssr: false`) and only mounts when
  WebGL is available and the scene is near the viewport; off-screen scenes stop rendering.
- Phones, tablets and low-power devices get a lighter hero (no transmission glass, no bloom,
  fewer particles) and static CSS art for the secondary scenes.
- `prefers-reduced-motion` disables Lenis, the cursor, tilt, magnetic pull and scroll animations,
  and renders 3D scenes as a still frame.

## Content rules

No invented clients, testimonials, metrics, awards or history. Portfolio items are explicitly
labelled **Concept project**. Replace them in `src/lib/site.ts` as real case studies become available.
Add social links to the footer only for accounts that exist. Have the Privacy Policy and Terms
reviewed before launch.
