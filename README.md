# Slider Comparison

A beautiful before/after image comparison slider built with Next.js, React, and Tailwind CSS. This interactive component allows users to compare two images by dragging a slider handle, all presented within a browser chrome mockup.

## Features

- 🖼️ **Interactive Before/After Slider** - Drag to compare images side-by-side
- 🌐 **Browser Chrome Mockup** - Realistic browser interface wrapper
- 🎨 **Modern UI** - Built with Tailwind CSS for a clean, responsive design
- 🖱️ **Mouse & Click Support** - Drag the slider handle or click anywhere to jump to that position
- 📱 **Responsive Design** - Works seamlessly across different screen sizes
- ⚡ **Next.js Optimized** - Uses Next.js Image component for optimal performance

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Library**: React 18

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd slider-comparison
```

2. Install dependencies:
```bash
npm install
```

3. Add your images:
   - Place your "before" image at `public/img/before.png`
   - Place your "after" image at `public/img/after.png`
   - Place your background image at `public/img/bg.jpg` (optional)

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout component
│   └── page.tsx         # Main page component
├── components/
│   ├── BeforeAfterSlider.tsx  # Interactive slider component
│   └── BrowserChrome.tsx      # Browser mockup wrapper
├── public/
│   └── img/            # Image assets
│       ├── before.png  # Before image
│       ├── after.png   # After image
│       └── bg.jpg      # Background image
└── package.json
```

## Usage

The `BeforeAfterSlider` component is an interactive image comparison tool. Users can:

- **Drag** the slider handle to reveal the before/after comparison
- **Click** anywhere on the slider to jump to that position
- See **"Before"** and **"After"** labels for clarity

The component is wrapped in a `BrowserChrome` component that provides a realistic browser interface mockup.

## Customization

To customize the images:
1. Replace the images in `public/img/` with your own
2. Ensure images are named `before.png` and `after.png`
3. Update the background image path in `app/page.tsx` if needed

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

This project is private and not licensed for public use.
