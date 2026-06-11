
# Prajwal G S — Premium Portfolio

A single-page, dark-themed portfolio built on the existing TanStack Start + Tailwind v4 stack, with smooth Framer Motion animations, glassmorphism, and an Apple/Vercel/Linear-inspired feel.

## Pages & Routing

- `/` — main portfolio (single page with anchored sections + sticky navbar smooth-scroll)
- Per-route SEO via `head()`: title "Prajwal G S — Full-Stack Developer", description, OG tags, JSON-LD `Person` schema.

## Design System (src/styles.css)

- Dark-first theme; light mode toggle via `class="dark"` on `<html>` (persisted to localStorage).
- Palette: near-black background `oklch(0.14 0.02 260)`, elevated surface, primary electric blue `oklch(0.68 0.18 250)`, accent cyan glow.
- Gradients: `--gradient-primary` (blue → cyan), `--gradient-hero` (radial blue glow).
- Shadows: `--shadow-glow`, `--shadow-elegant`.
- Glass utility: `@utility glass` → backdrop-blur + translucent border.
- Typography: Inter (body) + Space Grotesk (display) via `<link>` in `__root.tsx`.

## Sections (single-page, each its own component in `src/components/portfolio/`)

1. **Navbar** — sticky, glass, scroll-progress bar on top, section anchors, theme toggle, "Resume" button.
2. **Hero** — name, animated typing headline (cycles through 3 roles), subheadline, 3 CTAs, profile photo placeholder with glow ring, social icons (GitHub, LinkedIn, Email), animated particle/blur background.
3. **About** — two-column: photo/avatar accent + bio paragraph from brief.
4. **Skills** — 3 glass cards (Programming / Development / Tools), each with Lucide icons per skill, stagger animation on scroll-in.
5. **Projects** — 2 large project cards (College Website, SuperMart) with screenshot placeholder, features as chips, hover lift + glow, "Live Demo" and "GitHub" buttons.
6. **Education** — vertical timeline (Dayananda Sagar University, B.Tech CS, 2024–2028, Bengaluru).
7. **Achievements** — bullet list as animated icon rows.
8. **Languages** — pill badges (English, Kannada, Hindi).
9. **Contact** — left: contact form (name/email/message) with client-side validation + toast; right: email/phone/location + buttons (Email, Call, WhatsApp, LinkedIn, GitHub).
10. **Footer** — copyright, socials, back-to-top.

## Extra Features

- Scroll progress indicator (Framer Motion `useScroll`).
- Scroll-reveal via `whileInView`.
- Smooth-scroll on anchor click.
- Dark/Light toggle (Sun/Moon icon).
- Animated background particles in hero (lightweight CSS + motion divs, no canvas lib).
- Loading splash on initial mount (logo + fade).
- Resume button → links to `/resume.pdf` in `public/` (placeholder file; user can replace).
- Accessibility: semantic landmarks, aria-labels on icon buttons, focus rings, reduced-motion respected.

## Contact Form Behavior

Frontend-only by default: opens `mailto:prajwalgsklr@gmail.com` with prefilled subject/body on submit, plus a success toast via existing `sonner`. (No backend / Lovable Cloud needed unless you'd like real form submissions stored — say the word and I'll add it.)

## Tech Details

- Add deps: `framer-motion`, `react-icons` not needed (Lucide is sufficient).
- New files:
  - `src/routes/index.tsx` (replace placeholder)
  - `src/components/portfolio/{Navbar,Hero,About,Skills,Projects,Education,Achievements,Languages,Contact,Footer,ScrollProgress,ThemeToggle,Particles,TypingText}.tsx`
  - `src/hooks/use-theme.ts`
  - `public/resume.pdf` (placeholder note — user replaces)
- Update `src/routes/__root.tsx`: add font `<link>`, default `dark` class, sitewide OG defaults.
- Update `src/styles.css`: theme tokens, gradients, glass utility.

## Out of Scope (ask if wanted)

- Real backend for contact form (would enable Lovable Cloud).
- Blog/CMS, multi-language i18n.
- Actual resume PDF content — placeholder only.

Confirm and I'll build it.
