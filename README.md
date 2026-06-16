# Landon Whitlow — AI Developer Portfolio

A modern, animated portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Dark glassmorphism aesthetic with a cursor-reactive neural particle field, scroll-triggered animations, an AI assistant chatbot, project search/filtering, and full responsiveness.

## ✨ Features

- **Cursor-tracking robot mascot** (signature element) — an original SVG robot in the hero whose eyes follow your cursor, blinks, tilts its head, and has an animated soundwave "mouth"
- **Live interactive terminal** in the About section — type real commands (`whoami`, `skills`, `edu`, `socials`, `goals`, `help`, `clear`) with command history (↑/↓)
- Cursor-reactive neural particle background
- Custom animated cursor (dot + trailing ring)
- Loading screen with boot sequence
- Scroll progress indicator
- Hero with typewriter rotating phrases and animated stat counters
- Interactive skill cards with animated progress bars + SVG radar chart
- Animated vertical experience timeline
- Certification status cards
- Contact form + social links (real GitHub & LinkedIn)
- Floating AI assistant chatbot (rule-based, no API key needed)
- Light/dark theme toggle (persisted)
- SEO: metadata, OpenGraph, sitemap, robots
- Accessibility: keyboard focus styles, reduced-motion support, semantic landmarks

> **Note:** The Projects section was intentionally left out of this build and will be added next.

## 🗂 Project structure

```
landon-portfolio/
├── public/
│   ├── projects/            # SVG project preview placeholders
│   └── certs/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Fonts, SEO metadata, root shell
│   │   ├── page.tsx         # Assembles all sections
│   │   ├── globals.css      # Design tokens, glassmorphism, cursor
│   │   ├── icon.svg         # Favicon
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── sections/        # Hero, About, Skills, Timeline,
│   │   │                    #   Certifications, Contact, Footer
│   │   └── ui/              # Navbar, Chatbot, CustomCursor, LoadingScreen,
│   │                        #   ParticleField, ScrollProgress, ThemeToggle,
│   │                        #   Counter, Reveal, SectionHeading,
│   │                        #   RobotMascot, Terminal
│   ├── data/
│   │   └── content.ts       # All content + terminal commands
│   └── lib/
│       └── useTypewriter.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🚀 Getting started

Requires **Node.js 18.18+** (Node 20+ recommended).

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## ✏️ Customizing content

All content lives in **`src/data/content.ts`** — edit `profile`, `skills`, `projects`, `timeline`, `certifications`, and `stats` there. No component changes needed.

- **Update links:** change the `socials` object in `profile`.
- **Replace project images:** drop real images into `public/projects/` and update the `Image` `src` in `src/components/sections/Projects.tsx` (or keep the `.svg` filenames and overwrite the files).
- **Wire the contact form:** in `src/components/sections/Contact.tsx`, replace the `submit` handler with a call to your API route or a service like Formspree / Resend.
- **Make the chatbot AI-powered (optional):** the assistant in `src/components/ui/Chatbot.tsx` is rule-based by default. To use a real model, add an API route and `fetch` it from the `send` function.

## 🎨 Design tokens

Defined in `tailwind.config.ts` and `globals.css`:

| Token | Hex | Use |
|-------|-----|-----|
| `void` | `#06070d` | Background |
| `panel` | `#0b0f1f` | Surfaces |
| `signal` | `#00e5ff` | Primary accent (cyan) |
| `violet` | `#7c5cff` | Secondary accent |
| `magenta` | `#ff4d8d` | Tertiary accent |
| `ink` | `#e8ecf8` | Text |

Fonts: **Space Grotesk** (display), **Inter** (body), **JetBrains Mono** (data).

## ▲ Deploying to Vercel

### Option A — Git (recommended)

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no config needed. Click **Deploy**.
4. (Optional) Add the environment variable `NEXT_PUBLIC_SITE_URL` with your production domain in **Project → Settings → Environment Variables**.
5. Add a custom domain under **Settings → Domains** if you have one.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

### Post-deploy checklist

- Update `siteUrl` in `src/app/layout.tsx`, `sitemap.ts`, and `robots.ts` to your real domain.
- Replace placeholder social links and email in `src/data/content.ts`.
- Swap SVG project placeholders for real screenshots.

## 📄 License

Personal portfolio — free to use as a template for your own.
