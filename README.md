## Before/After Slider Demo

Minimal Next.js app that showcases an interactive before/after image comparison slider framed inside a custom browser chrome mockup. Built with the Next.js App Router and styled using Tailwind CSS.

![Before and After slider screenshot](./CleanShot%202025-10-29%20at%2016.22.00@2x.png)

## Features
- Full-viewport hero with a fixed background image for an immersive presentation
- Custom "browser" frame component that wraps arbitrary children
- Before/after slider with draggable handle, click-to-seek, and smooth clipping transitions
- Responsive layout powered by Tailwind utility classes
- All assets served from the local `public/img` directory for easy replacement

## Getting Started

### Prerequisites
- Node.js 18+ (Next.js 14 requires Active LTS or newer)
- npm (included with Node.js)

### Installation
```bash
npm install
```

### Development server
```bash
npm run dev
```
Then open `http://localhost:3000` in your browser. The page reloads automatically as you edit components inside `app/` or `components/`.

### Production build
```bash
npm run build
npm start
```

## Project Structure
- `app/` – App Router entry points, including the full-screen page layout
- `components/` – Reusable UI pieces such as the browser chrome shell and slider
- `public/img/` – Source images for the background and before/after states
- `img/` – High-resolution originals referenced by the app

## Customization Tips
- Replace the images in `public/img/` with your own assets (keep filenames or update import paths)
- Adjust the default slider position and behavior inside `components/BeforeAfterSlider.tsx`
- Tweak Tailwind classes in `app/page.tsx` and `components/BrowserChrome.tsx` to match your brand styling

## License

This project is provided as-is without an explicit license. Add one if you plan to share it publicly.
