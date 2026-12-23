# Multi-Agent Portfolio

A dark, interactive developer portfolio that opens with a live **multi-agent Swarm Rebuild** animation — colored multiplayer cursors fly over the page, draw selection boxes, type text live, and rebuild every section before fading seamlessly into the interactive site.

## Features
- **Live Multi-Agent Build Intro**: Plays automatically on load with a dark bottom HUD bar (agent dots, live agent/layer counts, progress bar, Tour, speed toggle, sound toggle, Replay, Go live, and Exit).
- **Interactive Work Archive**: Featured projects, category filters (`All`, `AI / LLM`, `Full-Stack`, `Deep Learning`, `Patents`), instant search, and keyboard-accessible detail dialogs.
- **Blueprint vs. Final Interface Slider**: Interactive before/after comparison for `Bharat Intelligence`.
- **Responsive Design**: Dark editorial theme (`#090909`, `#f2efeb`, `#e32b3c`) built with React 19, Framer Motion 12, and esbuild.
- **Replay Anytime**: Click **Replay AI Build** in the footer or toggle animations with the **Motion** switch in the header.

## Commands
```bash
npm install
npm run build      # bundles src/app.jsx -> Asset/dist/app.js + Asset/dist/app.css
npx serve .        # preview locally
```

## Credits
- **Swarm Rebuild** engine by [DhvanilPatel](https://github.com/DhvanilPatel/swarm-cursors), a tribute to **Swarm** by [Joel Califa](https://joelcalifa.com).
