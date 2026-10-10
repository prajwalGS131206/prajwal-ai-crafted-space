# Prajwal G S — Portfolio

A personal portfolio website for **Prajwal G S**, B.Tech Computer Science student and aspiring Full-Stack Developer. Dark, glassmorphic UI with smooth scroll animations, built with React and Tailwind CSS.

**Live site:** https://prajwal-ai-crafted-space.lovable.app

---

## Tech Stack

| Layer     | Choice                                        |
| --------- | --------------------------------------------- |
| Framework | React 19 + TanStack Start v1 (file-based SSR) |
| Build     | Vite 7 + Nitro (Cloudflare-ready output)      |
| Styling   | Tailwind CSS v4 (CSS-first `@theme` tokens)   |
| Motion    | Framer Motion 12                              |
| Icons     | Lucide React                                  |
| UI base   | shadcn/ui (new-york, slate)                   |
| Feedback  | Sonner toasts                                 |
| Quality   | ESLint + Prettier                             |

---

## Project Structure

```text
.
├── src/
│   ├── routes/                  # File-based routing (TanStack Router)
│   │   ├── __root.tsx           # HTML shell, <head> metadata, JSON-LD, 404 & error UI
│   │   └── index.tsx            # "/" — composes every portfolio section in order
│   │
│   ├── components/
│   │   ├── portfolio/           # All page sections (the actual content)
│   │   │   ├── Navbar.tsx           # Sticky glass navbar + mobile menu + resume button
│   │   │   ├── ScrollProgress.tsx   # Top progress bar tracking scroll position
│   │   │   ├── Hero.tsx             # Name, typing headline, CTAs, photo
│   │   │   ├── About.tsx            # Bio, photo, quick facts
│   │   │   ├── Skills.tsx           # Grouped skill chips with proficiency
│   │   │   ├── Projects.tsx         # Project cards with links + tech tags
│   │   │   ├── Education.tsx        # Vertical timeline
│   │   │   ├── Achievements.tsx     # Awards, certifications, milestones
│   │   │   ├── Languages.tsx        # Spoken languages + proficiency
│   │   │   ├── Contact.tsx          # Form + WhatsApp / Call / Email / social buttons
│   │   │   ├── Footer.tsx           # Footer links and copyright
│   │   │   ├── Section.tsx          # Shared section wrapper (heading + reveal animation)
│   │   │   ├── Particles.tsx        # Animated background particle field
│   │   │   ├── TypingText.tsx       # Looping typewriter headline
│   │   │   └── ThemeToggle.tsx      # Light/dark switch
│   │   │
│   │   └── ui/                  # shadcn/ui primitives
│   │       └── sonner.tsx           # Toast host
│   │
│   ├── hooks/
│   │   ├── use-theme.ts         # Theme state + persistence
│   │   └── use-mobile.tsx       # Breakpoint hook
│   │
│   ├── lib/
│   │   ├── utils.ts             # cn() classname helper
│   │   ├── config.server.ts     # Server-only config
│   │   ├── api/                 # Server functions (createServerFn)
│   │   └── error-*.ts           # Error capture & reporting plumbing
│   │
│   ├── assets/                  # Bundled images (profile photo)
│   ├── styles.css               # Tailwind v4 import + design tokens (colours, fonts, shadows)
│   ├── router.tsx               # Router instance
│   ├── server.ts                # SSR entry wrapper
│   └── start.ts                 # Client start + middleware
│
├── public/                      # Static files served as-is (put resume.pdf here)
├── components.json              # shadcn/ui config (aliases, style, icon library)
├── vite.config.ts               # Build config
├── eslint.config.js             # Lint rules
├── .prettierrc                  # Formatting rules
└── tsconfig.json                # TS config + "@/*" path alias
```

### Where to change what

| I want to…                       | Edit this file                          |
| -------------------------------- | --------------------------------------- |
| Change section order on the page | `src/routes/index.tsx`                  |
| Update project cards             | `src/components/portfolio/Projects.tsx` |
| Update skills                    | `src/components/portfolio/Skills.tsx`   |
| Update contact details / links   | `src/components/portfolio/Contact.tsx`  |
| Change colours, fonts, glows     | `src/styles.css` (design tokens)        |
| Change page title / SEO / share  | `src/routes/__root.tsx` `head()`        |

---

## Getting Started

Requires **Node.js 20+** and **Bun** (or npm).

```bash
bun install        # or: npm install
bun run dev        # start dev server at http://localhost:8080
```

### Production

```bash
bun run build      # typecheck + build to .output/
bun run preview    # serve the production build locally
```

### Quality

```bash
bun run lint       # ESLint
bun run format     # Prettier --write
```

---

## Deployment

The build output is Nitro-powered and defaults to a Cloudflare-compatible target, so it runs on Cloudflare Workers/Pages. A plain static or Node host also works via `bun run preview`.

To deploy elsewhere, set the Nitro target in `vite.config.ts`.

---

## Notes

- **Resume download** — the navbar and hero link to `/resume.pdf`. Drop your PDF into the `public/` folder (create it if missing) and the button works with no code change.
- **Profile photo** — lives in `src/assets/` and is imported by `Hero.tsx` and `About.tsx`.
- **`.lovable/`** — tooling metadata for the Lovable platform; safe to delete if you're self-hosting from this repo.
- **Design tokens** — all colours and shadows are semantic variables in `src/styles.css`. Never hardcode hex values in components; use the token utilities so dark mode keeps working.

---

## Contact

- Email: [prajwalgsklr@gmail.com](mailto:prajwalgsklr@gmail.com)
- Phone: +91 82178 13055
- Location: Mulbagal, Karnataka, India
