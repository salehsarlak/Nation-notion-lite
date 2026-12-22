<p align="center">
  <img src="public/favicon.svg" width="72" height="72" alt="Tarhfam Studio" />
</p>

<h1 align="center">Tarhfam Studio</h1>

<p align="center">
  <strong>A calm, structured project management workspace for modern teams.</strong><br/>
  Home · Inbox · My Tasks · Projects · Board · List · Table · Calendar · Timeline · Files · Teams · Activity
</p>

<p align="center">
  <a href="https://tarhfam-studio.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-Try%20it%20now-0A0A0A?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  &nbsp;
  <a href="https://github.com/salehsarlak/Nation-Modern-Tsk-Manager-/stargazers"><img src="https://img.shields.io/github/stars/salehsarlak/Nation-Modern-Tsk-Manager-?style=for-the-badge&logo=github&color=0A0A0A" alt="Stars" /></a>
  &nbsp;
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-0A0A0A?style=for-the-badge" alt="MIT License" /></a>
</p>

<p align="center">
  <img src="docs/preview.png" alt="Tarhfam Studio — Home Dashboard" width="100%" />
</p>

---

## Why Tarhfam Studio?

Most project tools feel either **cluttered** or **rigid**.  
Tarhfam Studio is built for clarity and calm focus — a beautiful, keyboard-first workspace that stays out of your way while giving you powerful views of your work.

- **Zero framework bloat** — Pure ES modules + CSS, bundled by Vite. Lightning-fast, tiny footprint.
- **Multiple perspectives** — Switch between Board, List, Table, Calendar, Timeline and Files without losing context.
- **Thoughtful design system** — Consistent spacing, refined typography, dark/light themes, and careful micro-interactions.
- **Ready for real teams** — Members, teams, activity feed, inbox, favorites, search, command palette, and rich task drawers.

---

## Features

| Area | What you get |
|------|--------------|
| **Home** | Personalized dashboard with overview of work and activity |
| **Inbox** | Central place for incoming items and notifications |
| **My Tasks** | Focused personal task list |
| **Projects** | Full project workspaces with multiple views |
| **Board** | Classic kanban with drag-and-drop |
| **List / Table** | Dense, scannable task views |
| **Calendar & Timeline** | Time-based planning |
| **Files** | Project file overview |
| **Teams & Members** | Collaboration and roles |
| **Command Palette** | Fast keyboard navigation |
| **Task Drawer** | Rich task details, subtasks, comments-ready structure |
| **Settings** | Theme, preferences, and workspace controls |
| **i18n-ready** | Built-in internationalization support |

---

## Live Demo

**→ [https://tarhfam-studio.vercel.app](https://tarhfam-studio.vercel.app)**

Open the live production build, explore the demo workspace, and experience the calm interface.

---

## Quick Start

**Requirements:** Node.js 18+ (`.nvmrc` pins Node 22)

```bash
# Clone
git clone https://github.com/salehsarlak/Nation-Modern-Tsk-Manager-.git
cd Nation-Modern-Tsk-Manager-

# Install
npm install

# Develop
npm run dev          # → http://localhost:5173

# Production build
npm run build
npm run preview
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |
| `npm run format:check` | Prettier check |

---

## Architecture

Clean layered design — dependencies always point downward:

```
core/ + data/          → pure utilities, store, constants, seed data
ui/ + shell/           → render helpers, layout, router, view engine
components/ pages/     → pages and shared UI pieces
views/ overlays/       → project views + drawers, modals, palette
features/              → teams, subtasks, archive
actions/               → all user interactions, keyboard, drag-drop
```

**Key conventions:**

- Pages and views are pure functions that return HTML from the store (`S`)
- Interactions use `data-a="actionName"` — a single event bus handles everything
- Layout uses a shared `--gutter` token so every edge lines up perfectly
- Icons via Lucide with a custom Vite plugin that only bundles used icons
- No runtime UI framework — just modern vanilla JavaScript

---

## Tech Stack

- **Runtime** — Vanilla JavaScript (ES Modules)
- **Build** — [Vite](https://vite.dev) 6
- **Icons** — [Lucide](https://lucide.dev) (tree-shaken)
- **Styling** — Custom design tokens + modular CSS
- **Lint / Format** — ESLint 9 + Prettier
- **CI** — GitHub Actions (lint → format check → build)
- **Deploy** — Vercel (zero-config via `vercel.json`)

---

## Project Structure

```text
├── index.html
├── public/
│   ├── favicon.svg
│   └── fonts/                 # IRANYekanX (Persian support)
├── src/
│   ├── main.js                # Entry point
│   ├── core/                  # Store, utils, theme, i18n, icons
│   ├── data/seed.js           # Demo workspace
│   ├── shell/                 # Layout, router, view engine
│   ├── pages/                 # Route-level screens
│   ├── views/                 # Board, table, calendar, timeline…
│   ├── overlays/              # Drawer, modals, command palette
│   ├── components/            # Shared renderers
│   ├── features/              # Teams, subtasks, archive
│   ├── actions/               # Event wiring, keyboard, DnD
│   ├── ui/                    # Select, toasts, helpers
│   └── styles/                # Design system + view styles
├── docs/preview.png
├── vercel.json
└── package.json
```

---

## Contributing

Contributions are welcome. Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-idea`)
3. Commit with clear messages
4. Open a Pull Request

All PRs run the full CI pipeline (lint + format + build).

---

## License

[MIT](LICENSE) © 2026 Tarhfam Studio

---

<p align="center">
  Built with care for people who value calm focus and beautiful tools.<br/>
  <sub>If this project helps you, consider giving it a ⭐ — it means a lot.</sub>
</p>
