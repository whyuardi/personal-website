
                                    __                               
      ____ ___   ___   ____   ____/ /___ _      ______ ________  __
     / __ `__ \ / _ \ / __ \ / __  / __ \ | /| / / __ `/ ___/ / / /
    / / / / / / /  __// /_/ // /_/ / /_/ / |/ |/ / /_/ / /  / /_/ / 
   /_/ /_/ /_/  \___// .___/ \__,_/\____/|__/|__/\__,_/_/   \__, /  
                    /_/                                     /____/   
   __  ___      __                    _         __      __    _           
  /  |/  /___ _/ /_  ___  ____ _    (_)____   / /___ _/ /_  (_)___  _____
 / /|_/ / __ `/ __ \/ _ \/ __ `/   / / ___/  / / __ `/ __ \/ / __ \/ ___/
/ /  / / /_/ / /_/ /  __/ /_/ /   / (__  )  / / /_/ / /_/ / / / / (__  )
/_/  /_/\__,_/_.___/\___/\__,_/   /_/____/  /_/\__,_/_.___/_/_/ /_/____/  
                                                                          
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.184-000000?style=flat-square&logo=three.js)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel)](https://ar-portfolio-dusky.vercel.app)

---

**Personal portfolio of [Ardhiansyah Wahyu Setyadi](https://github.com/whyuardi)** — an immersive, single-page creative developer portfolio built with **Next.js 16**, **React 19**, and a fully custom **GLSL shader terrain** rendered in **Three.js**.

> [!NOTE]
> **Live site:** [ar-portfolio-dusky.vercel.app](https://ar-portfolio-dusky.vercel.app)

---

## ✨ Key Features

- 🏔️ **Custom GLSL Shader Terrain** — Procedural mountains, valleys, ridges, and snow peaks powered by value noise with 3-octave FBM (fractal Brownian motion)
- 🌊 **Water Lake with Wave Simulation** — Animated reflective lake at the valley floor with specular lighting and additive wave blending
- 🔲 **Dual-Layer Wireframe Overlays** — Foreground and background terrain ranges each paired with a neon cyan-green wireframe mesh overlay
- 🌫️ **Volumetric Canyon Mist** — Elevation-based fog that fades into the valleys, creating depth and atmosphere
- 💡 **Light Trails & Light Beams** — Three CatmullRom-spline light trails (emerald green, electric cyan, golden orange) and volumetric cylinder light beams with pulsing animation
- 🌸 **Bloom Post-Processing** — Subtle bloom via `@react-three/postprocessing` for the ethereal glow effect
- 🕊️ **Procedural Bird Animation** — A low-poly bird with articulated wings that flies across the scene on a looping spline path
- ☁️ **Instanced Cloud Layer** — 12 cloud planes with procedural noise-based opacity drifting across the sky
- ⭐ **Star Particles** — 256 softly glowing particles orbiting the scene
- 🎨 **Canvas-Drawn Preloader** — Animated diagonal lines and an "AR" logo SVG with a simulated loading progress bar
- 💎 **Diamond-Icon Side Navigation** — IntersectionObserver-based nav with diamond/chevron indicators for each section
- 🎬 **Scroll-Based Section Reveals** — Staggered fade-in/slide-up/blur animations via `framer-motion` (v12) with `useInView`
- 📜 **Canvas Logo Animation** — Scroll-driven 2D canvas animations (horizontal line stagger + rotating diamond) in the About and Experience sections
- 🌾 **Grain Texture Overlay** — Subtle film-grain noise overlaid on the entire page for a tactile, analog feel
- 🚀 **Dynamic Section Loading** — WebGL background lazy-loaded via `next/dynamic` with SSR disabled for optimal bundle splitting

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js](https://nextjs.org/) 16.2 (App Router) |
| **UI Library** | [React](https://react.dev/) 19.2 |
| **Language** | [TypeScript](https://www.typescriptlang.org/) 5 |
| **3D Engine** | [Three.js](https://threejs.org/) 0.184 |
| **React Three** | [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) 9.6, [@react-three/drei](https://github.com/pmndrs/drei) 10.7 |
| **Post-Processing** | [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) 3.0 |
| **Animations** | [framer-motion](https://www.framer.com/motion/) 12, [split-type](https://github.com/lukeed/split-type) 0.3 |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) 4 |
| **Icons** | [@phosphor-icons/react](https://phosphoricons.com/) 2.1 |
| **Fonts** | [Geist](https://vercel.com/font), [Inter](https://rsms.me/inter/), [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) |
| **Package Manager** | pnpm (workspace) |
| **Testing** | [Playwright](https://playwright.dev/) 1.61 |
| **Deployment** | [Vercel](https://vercel.com/) |

## 📁 Project Structure

```
src/
├── app/
│   ├── fonts/            # Geist font files (WOFF2)
│   ├── globals.css       # Global styles, Tailwind theme, grain overlay
│   ├── layout.tsx        # Root layout with metadata, Inter & Cormorant fonts
│   ├── page.tsx          # Main page: all sections, data, and scroll hooks
│   ├── robots.ts         # Robots.txt configuration
│   └── sitemap.ts        # Sitemap generation
└── components/
    ├── CanvasLogo.tsx     # Scroll-driven 2D canvas logo (diamond + line animations)
    ├── MinimalHeader.tsx  # Fixed top header with AR monogram and "Hire Me" CTA
    ├── Preloader.tsx      # Full-screen canvas preloader with progress
    ├── ScrollIndicator.tsx# Vertical scroll progress bar
    ├── SectionReveal.tsx  # Animated section wrapper (opacity, y, blur)
    ├── SideNav.tsx        # Diamond-icon side navigation with IntersectionObserver
    └── WebGLBackground.tsx# Core: terrain shaders, sky dome, clouds, water, light trails, beams, bird, particles
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **pnpm** (recommended) or npm

### Installation

```bash
pnpm install
```

### Development

Start the development server with hot module replacement:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The WebGL background is loaded client-side only, so you'll see it immediately.

### Build

```bash
pnpm build
```

Produces an optimized production build in `.next/`.

### Preview Production Build

```bash
pnpm start
```

## 🛠️ Customization Guide

### Editing Project Data

Projects are defined as an array in `src/app/page.tsx` (lines ~18–34). Each object has `title`, `desc`, and `tags`:

```ts
const projects = [
  {
    title: "SIX Network DeFi",
    desc: "DeFi platform on SIX Protocol ecosystem — swap, stake, yield farming.",
    tags: ["Web3", "DeFi", "React"],
  },
  // Add, remove, or reorder entries here
];
```

### Editing Expertise Cards

Expertise cards are defined in the same file (lines ~36–53):

```ts
const expertise = [
  {
    title: "Mobile",
    subtitle: "Native & cross-platform mobile apps with React Native and Flutter...",
    icon: "mobile",
  },
  // ...
];
```

### Editing Experience Timeline

Experience entries are defined inline in `page.tsx` (lines ~270–303):

```ts
{[
  {
    role: "Mobile Developer",
    company: "SIX Network",
    period: "2023 — Present",
  },
  // ...
].map(...)}
```

### Updating Hero / About Copy

- **Hero kicker & title:** Lines ~103–106 in `page.tsx`
- **About description:** Lines ~140–145 in `page.tsx`

### Changing the Logo

- **Header AR monogram:** SVG path data in `src/components/MinimalHeader.tsx`
- **Preloader AR logo:** SVG path data in `src/components/Preloader.tsx`
- **Canvas animations:** Edit drawing logic in `src/components/CanvasLogo.tsx`

### Modifying the GLSL Terrain

All terrain, sky, cloud, water, light trail, light beam, and wireframe shaders live in `src/components/WebGLBackground.tsx`:

| Shader | Lines | Description |
|---|---|---|
| `terrainVertShader` | 12–75 | Vertex displacement with 3-octave FBM noise |
| `terrainFragShader` | 77–133 | Elevation-based coloring, directional lighting, valley fog |
| `skyVertShader` / `skyFragShader` | 136–152 | Two-tone gradient sky dome |
| `cloudVertShader` / `cloudFragShader` | 155–215 | Noise-based soft cloud opacity |
| `waterVertShader` / `waterFragShader` | 218–255 | Animated wave simulation + specular |
| `trailVertShader` / `trailFragShader` | 258–283 | Spline light trail pulse |
| `beamVertShader` / `beamFragShader` | 286–313 | Volumetric light beam |
| `wireFragShader` | 315–329 | Wireframe overlay (neon cyan-green) |

### Adding / Removing Sections

Sections follow a consistent pattern in `page.tsx`. To add a new section:

1. Add a new `<section id="home-{name}" ...>` block in the JSX
2. Add an entry to the `sections` array in `src/components/SideNav.tsx`
3. Optionally add a camera keyframe in the `camPoints` array in `WebGLBackground.tsx` (lines ~863–869)

### Styling

- **Tailwind theme:** Custom design tokens in `src/app/globals.css` (`@theme` block, lines 14–29)
- **Colors, typography, spacing:** All defined as CSS custom properties via Tailwind v4's `@theme` directive

## 🌐 Deployment

This project is optimized for deployment on **Vercel**:

1. Push your fork to GitHub
2. Import the repository in [Vercel](https://vercel.com/new)
3. Vercel auto-detects Next.js — no additional configuration needed
4. Deploy!

The `package.json` includes:
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}
```

The build output is a standard Next.js static + serverless hybrid. All Three.js / WebGL content is client-side only and will be tree-shaken from the server bundle.

## 📄 License

**MIT** — see [LICENSE](LICENSE) for details.

---

<p align="center">
  <sub>Built with ❤️ by <a href="https://github.com/whyuardi">Ardhiansyah Wahyu Setyadi</a> &mdash; Yogyakarta, Indonesia</sub>
</p>
