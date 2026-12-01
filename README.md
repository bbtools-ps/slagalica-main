# Slagalica - Main Application

A modern web application that integrates two popular games from the Serbian quiz show "Slagalica" using a microfrontend architecture built with Astro.

## 🎮 About

This project serves as a central hub for two independently developed game applications:

- **Moj Broj** - A mathematical numbers game (React + Vite)
- **Slagalica** - A word puzzle game (Custom MVC + Parcel)

Both games are hosted separately on Netlify and integrated into this Astro application using iframe-based microfrontend architecture.

## 🏗️ Architecture

This application demonstrates a **microfrontend architecture** where:

- Each game is developed and deployed independently
- The main Astro app acts as a shell/host application
- Games are loaded at runtime via iframes
- Complete isolation between applications (styles, scripts, state)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- pnpm

### Installation

```sh
pnpm install
```

### Development

```sh
pnpm dev
```

Starts local dev server at `localhost:4321`

### Build

```sh
pnpm build
```

Build your production site to `./dist/`

The production and generated development assets use `public/icon.svg` as the
single icon source. Update that SVG, then run `pnpm icons` to regenerate the
PWA PNG icons with Sharp.

### Preview

```sh
pnpm preview
```

Preview your build locally before deploying

## 🔗 Integrated Applications

- **Moj Broj**:
    - live: [https://bbtools-moj-broj.netlify.app/](https://bbtools-moj-broj.netlify.app/)
    - source: [https://github.com/bbtools-ps/slagalica-igra](https://github.com/bbtools-ps/slagalica-igra)
- **Slagalica**:
    - live: [https://bbtools-slagalica.netlify.app/](https://bbtools-slagalica.netlify.app/)
    - source: [https://github.com/bbtools-ps/moj-broj](https://github.com/bbtools-ps/moj-broj)

## 🛠️ Technology Stack

- **Framework**: [Astro](https://astro.build)
- **Package Manager**: pnpm
- **Integration Pattern**: Iframe-based microfrontends
- **Deployment**: Netlify (for all applications)
