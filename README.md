# Sorry Mythili ❤️

React + Vite + Framer Motion + Lucide. No Tailwind needed (custom CSS).

## Run locally
```
npm install
npm run dev
```
Open the URL it prints (usually http://localhost:5173). To test on your phone, run `npm run dev -- --host` and open the network URL.

## Deploy to Vercel
1. Push this folder to a GitHub repo, then import it at vercel.com/new (Vite is auto-detected), or
2. Run `npx vercel` in this folder (and `npx vercel --prod` to publish).

Build: `npm run build` → output in `dist/`.

## Structure
```
index.html, vite.config.js, vercel.json, package.json
src/
  main.jsx, App.jsx, styles.css
  components/
    Background.jsx   floating hearts, petals, sparkles, glow
    Bear.jsx         cute SVG character holding a heart
    Welcome.jsx      screen 1
    Apology.jsx      screen 2 + escaping NO button + funny messages
    Celebration.jsx  confetti, typewriter letter, hug interaction
    MusicToggle.jsx  top-right music button (off by default)
    HeartCursor.jsx  heart trail on desktop
```
