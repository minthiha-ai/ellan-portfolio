# Ellen – Portfolio

A professional portfolio site for **Ellen**, built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features light/dark theme, smooth scrolling (Lenis), and scroll-triggered animations.

## Tech Stack

- **[Next.js 16](https://nextjs.org)** (App Router)
- **[TypeScript](https://www.typescriptlang.org/)**
- **[Tailwind CSS v4](https://tailwindcss.com/)**
- **[Framer Motion](https://www.framer.com/motion/)** – animations and staggered entry
- **[Lenis](https://lenis.dev/)** – smooth momentum scrolling
- **Font:** [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Google Fonts)

## Features

- **Theme:** Light/Dark mode with `ThemeContext`; preference stored in `localStorage`
- **Navbar:** Sticky, glassmorphism (backdrop blur), scroll-based opacity; smooth scroll links (About, Experience, Awards, Activities, Projects, Certificates, Contact)
- **Sections:** Hero (profile + CTA), About, Experience timeline, Awards grid, Activities grid, Projects & Content, Certificates list, Contact form
- **Animations:** Staggered entry for cards and list items (Framer Motion `staggerChildren`); image hover scale + overlay on Awards, Activities, and Projects
- **Responsive:** Mobile-first layout with breakpoints for tablet and desktop

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout, ThemeProvider, SmoothScroll, Navbar
│   ├── page.tsx        # Home page – all sections and content
│   └── globals.css     # Tailwind, CSS variables, fonts
├── components/
│   ├── Navbar.tsx      # Sticky nav with Lenis scroll + theme toggle
│   ├── Section.tsx     # Section wrapper with fade-in (Framer Motion)
│   └── SmoothScroll.tsx # Lenis React wrapper
└── context/
    └── ThemeContext.tsx # Light/Dark theme state and provider
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start dev server         |
| `npm run build`| Build for production     |
| `npm run start`| Start production server  |
| `npm run lint` | Run ESLint               |

## Customization

- **Content:** Edit section data and copy in `src/app/page.tsx` (e.g. `experienceItems`, `awardsCards`, `activitiesData`).
- **Images:** Replace placeholder URLs (e.g. from [placehold.co](https://placehold.co)) with your own; ensure external domains are in `next.config.ts` `images.remotePatterns` if using `next/image` for external URLs.
- **Contact:** Update email, phone, and location in the Contact section; wire the form to your backend or a service (e.g. Formspree, Resend) as needed.

## Deploy

The app is static-friendly and can be deployed to [Vercel](https://vercel.com), Netlify, or any platform that supports Next.js. For Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/vercel/next.js/tree/canary/examples/with-tailwindcss)

---

© Ellen. All rights reserved.
