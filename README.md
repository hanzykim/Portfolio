# Hanzy Kim — Portfolio

Interactive node-graph portfolio based on the Figma design (`fourseasons.com` frame).

## Stack

- React 19 + TypeScript
- Vite 6
- SVG connectors with draw-on animation

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Features

- **Desktop:** Cards positioned to match Figma (1440×8938 canvas, scaled to viewport)
- **Connectors:** Animated Bézier lines between card anchor nodes
- **Mobile:** Vertical card stack; connecting lines hidden
- **Design tokens:** Colors and typography extracted from Figma MCP

## Build

```bash
npm run build
npm run preview
```
