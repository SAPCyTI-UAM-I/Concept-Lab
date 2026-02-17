# UI Spikes

A lightweight Vite + React + Tailwind CSS setup for visual experiments and rapid UI prototyping.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## What's Inside

- **Vite**: Lightning-fast build tool and dev server with HMR
- **React**: Component-based UI library
- **Tailwind CSS**: Utility-first CSS framework for rapid styling

## Development Workflow

1. Start the dev server with `npm run dev`
2. Edit files in `src/` - changes will hot-reload automatically
3. Build for production with `npm run build`

## Purpose

This directory is for quick visual experiments and UI prototypes. Code here is:
- Ephemeral and experimental
- Not production-ready
- Subject to frequent changes
- For exploring ideas rapidly

## Tips

- Use Tailwind's utility classes for quick styling
- Leverage hot module replacement for instant feedback
- Keep experiments isolated in separate components
- Document interesting findings in `/research-logs`

---

## Technical Details

This template uses [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) with Babel for Fast Refresh. For production applications, consider the TypeScript template and type-aware lint rules.
