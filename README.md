# 🖼️ Before/After Slider Comparison

An interactive before/after image comparison slider built with Next.js, React, and Tailwind CSS. Features a sleek browser mockup interface with smooth drag-to-compare functionality.

![Project Preview](CleanShot%202025-10-29%20at%2016.22.00@2x.png)

## ✨ Features

- 🖱️ **Interactive Slider** - Drag or click to compare before and after images
- 🌐 **Browser Chrome Mockup** - Beautiful browser interface with navigation controls
- ⚡ **Smooth Animations** - Fluid transitions and responsive interactions
- 📱 **Responsive Design** - Adapts to different screen sizes
- 🎨 **Modern UI** - Clean, professional design with Tailwind CSS
- ⚛️ **React 18** - Built with the latest React features
- 🔒 **TypeScript** - Type-safe codebase

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd slider-comparison
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Adding Your Own Images

Replace the images in the `/public/img/` directory:
- `before.png` - The "before" state image
- `after.png` - The "after" state image
- `bg.jpg` - Background image (optional)

### Styling

The project uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Global styles in `app/globals.css`
- Component-specific styles in the component files

## 📁 Project Structure

```
slider-comparison/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page component
├── components/
│   ├── BeforeAfterSlider.tsx  # Slider component
│   └── BrowserChrome.tsx      # Browser mockup component
├── public/
│   └── img/                   # Image assets
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## 🛠️ Built With

- [Next.js 14](https://nextjs.org/) - React framework
- [React 18](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎯 Use Cases

Perfect for showcasing:
- Photo editing results
- UI/UX design improvements
- Before/after transformations
- Product comparisons
- Image processing effects
- Website redesigns

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by interactive comparison tools
- Designed for optimal user experience

---

Made with ❤️ using Next.js and React
