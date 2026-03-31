# 🌌 COSMOS — Interactive Solar System Explorer

An interactive data visualization of our solar system built with **React** and the **Canvas API**. Explore the planets, their orbits, and fascinating facts through a visually immersive experience.

![COSMOS Preview](./preview.png)

## ✨ Features

- **Real-time orbital animation** with accurate relative speeds
- **Interactive planet exploration** — click any planet to view real astronomical data
- **Multi-layer parallax starfield** that reacts to mouse movement
- **Simulation controls** — pause, change speed (0.5× to 10×), toggle orbit paths
- **Stunning visual effects** — sun corona, Saturn's rings, Jupiter's bands, specular lighting
- **Responsive design** — works on all screen sizes with HiDPI support
- **60fps smooth rendering** with optimized Canvas API

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/cosmos-explorer.git

# Navigate to the project
cd cosmos-explorer

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory, ready to deploy.

## 🌐 Deploy

### Vercel (Recommended)
```bash
npx vercel
```

### Netlify
```bash
npx netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
npm run build
# Push the dist/ folder to gh-pages branch
```

## 🏗️ Project Structure

```
cosmos-explorer/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Title and description
│   │   ├── PlanetSelector.jsx  # Quick planet selection buttons
│   │   ├── Controls.jsx        # Pause, speed, orbit toggles
│   │   └── PlanetPanel.jsx     # Planet detail info panel
│   ├── data/
│   │   ├── planets.js          # Astronomical data for all 8 planets
│   │   └── stars.js            # Star field generation utility
│   ├── hooks/
│   │   └── useCosmosRenderer.js # Core Canvas rendering & physics
│   ├── styles/
│   │   └── global.css          # Global styles and animations
│   ├── App.jsx                 # Root component
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🎨 Technical Highlights

### Canvas Rendering Engine
The core visualization runs on a custom Canvas rendering loop using `requestAnimationFrame`. Each frame renders:
1. Deep space gradient background
2. 400+ stars with individual twinkle animations across 3 parallax layers
3. Sun with animated multi-layer corona
4. 8 planets with elliptical orbits, glow effects, and shading
5. Interactive hit-testing for mouse events

### Physics-Inspired Motion
- Orbital speeds are proportional to real planetary velocities
- Elliptical perspective creates a 3D feeling on a 2D canvas
- Parallax depth is achieved through differential mouse-response layers

### Visual Effects
- **Sun**: 6-layer animated corona with pulsing glow
- **Saturn**: Perspective-scaled ring system
- **Jupiter**: Atmospheric band rendering via clipping
- **Earth**: Green land patches and blue water shading
- **All planets**: Specular highlight for 3D volume illusion

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | Component architecture & state management |
| Vite 6 | Build tool & dev server |
| Canvas API | 2D rendering engine |
| CSS3 | UI styling & animations |
| Google Fonts | Typography (Outfit + JetBrains Mono) |

## 📄 License

MIT — feel free to use this project in your portfolio or modify it.

---

Built with 🪐 by [Your Name]
