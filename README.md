Before/After Slider Comparison
================================

An interactive before/after image comparison experience built with Next.js 14, React 18, and Tailwind CSS. The app presents a full-screen background with a browser chrome mockup that frames a draggable slider for contrasting two images.

## Features
- Responsive browser-style frame rendered by `BrowserChrome` with Tailwind utility classes.
- Draggable before/after slider (`BeforeAfterSlider`) that clamps movement and updates in real time.
- Optimized `next/image` usage for background and comparison assets stored in `public/img`.
- Single-page layout delivered through the Next.js App Router.

## Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm 9 or later

### Installation
```bash
npm install
```

### Development server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser to view the app. Edits inside `app/` or `components/` trigger hot reloads.

### Production build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Project Structure
- `app/` – Next.js App Router pages and global styles. `app/page.tsx` composes the background image with the browser chrome and slider.
- `components/` – Reusable UI pieces: the chrome wrapper and the before/after slider interaction.
- `public/img/` – Background and comparison imagery referenced by the slider.

## Customization Ideas
- Swap the `before.png` and `after.png` assets in `public/img/` to showcase different comparisons.
- Extend `BrowserChrome` with address bar interactions or toolbar buttons.
- Add touch gesture support or keyboard controls to the slider logic.

## License

This project is provided as-is without a specific license. Add one if you plan to distribute or open-source your work.
