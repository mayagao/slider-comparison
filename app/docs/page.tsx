import Link from 'next/link'

export const metadata = {
  title: 'Documentation | Before/After Slider',
  description:
    'Learn how the browser-styled before/after image comparison slider is built, configured, and extended.',
}

const quickStartSteps = [
  'Copy the `BrowserChrome` and `BeforeAfterSlider` components into your Next.js project.',
  'Add the three demo assets (`before.png`, `after.png`, `bg.jpg`) to `public/img/` or update the paths to your own media.',
  'Wrap `BeforeAfterSlider` with `BrowserChrome` to maintain the framed browser presentation.',
  'Adjust the container sizing (`w-[90vw] max-w-[1400px]`) or aspect ratio to match your layout needs.',
  'Verify the slider interaction on both pointer and touch devices, refining imagery as needed.',
]

const customizationIdeas = [
  {
    title: 'Assets',
    description:
      'Swap `before.png` and `after.png` for your own imagery. Maintain identical dimensions for the cleanest alignment.',
  },
  {
    title: 'Handle Design',
    description:
      'Update the handle markup within `BeforeAfterSlider` to incorporate icons, tooltips, or larger touch targets.',
  },
  {
    title: 'Layout',
    description:
      'Tweak the wrapper width, aspect ratio, or add responsive breakpoints to adapt the slider for mobile or portrait layouts.',
  },
  {
    title: 'Labels',
    description:
      'Reword or reposition the “Before” and “After” tags. Consider translating the strings or using icons for multilingual audiences.',
  },
]

const eventFlow = [
  {
    title: 'Pointer drag',
    detail:
      'While the user holds the handle (`mousedown`), global `mousemove` events calculate the relative X position inside the slider to recenter the handle.',
  },
  {
    title: 'Pointer release',
    detail:
      'A `mouseup` listener tears down the drag state, preventing stray updates when the pointer leaves the slider bounds.',
  },
  {
    title: 'Click-to-jump',
    detail:
      'Clicking anywhere in the track immediately recalculates the slider position so viewers can jump to a specific reveal point.',
  },
]

const troubleshooting = [
  {
    title: 'Images misaligned',
    fix: 'Confirm both images share the same aspect ratio and that `object-contain` fits them within the 16:9 frame.',
  },
  {
    title: 'Handle jumps on drag',
    fix: 'Ensure the slider container keeps a stable width—avoid percentage paddings or margins that shift during interaction.',
  },
  {
    title: 'Page overflow on mobile',
    fix: 'Tune the wrapper width (for example `w-full` on small screens) and reduce the fixed aspect ratio if vertical space is limited.',
  },
]

export default function DocumentationPage() {
  return (
    <div className="h-screen overflow-y-auto bg-slate-950 text-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-16 lg:px-10">
        <header className="mb-16">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Documentation</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Before/After Slider Reference Guide
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-slate-300">
                Understand how the interactive before/after slider is assembled, how to adapt it to new imagery, and the
                guardrails that keep the experience smooth across devices.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-medium text-slate-200 shadow-sm transition hover:border-slate-500 hover:bg-slate-800"
              >
                View Live Demo
              </Link>
              <a
                href="#quick-start"
                className="inline-flex items-center justify-center rounded-full bg-blue-500 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-600"
              >
                Get Started
              </a>
            </div>
          </div>
        </header>

        <div className="grid gap-14 lg:grid-cols-[220px_1fr] xl:grid-cols-[260px_1fr]">
          <nav className="hidden lg:block">
            <div className="sticky top-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">On this page</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {[{ id: 'overview', label: 'Overview' }, { id: 'quick-start', label: 'Quick Start' }, { id: 'anatomy', label: 'Component Anatomy' }, { id: 'interactions', label: 'Interaction Flow' }, { id: 'customization', label: 'Customization Ideas' }, { id: 'accessibility', label: 'Accessibility' }, { id: 'troubleshooting', label: 'Troubleshooting' }, { id: 'resources', label: 'Resources' }].map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-center gap-2 text-slate-400 transition hover:text-white"
                    >
                      <span className="h-px w-5 bg-slate-700" aria-hidden />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <main className="space-y-20 text-base leading-relaxed text-slate-300">
            <section id="overview" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-white">Overview</h2>
              <p>
                The before/after slider pairs two images inside a stylized browser frame so viewers can scrub between
                states and study fine-grained differences. The solution is implemented with React state and DOM APIs—no
                external dependencies beyond Next.js and Tailwind CSS.
              </p>
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 text-sm text-slate-400">
                <p className="font-medium text-slate-200">Key capabilities</p>
                <ul className="mt-3 space-y-2 list-disc list-inside">
                  <li>Responsive framing with a 16:9 canvas that scales up to 1400px wide.</li>
                  <li>Click or drag interaction with pointer capture logic and clamped bounds.</li>
                  <li>Non-destructive imagery handling that never distorts original proportions.</li>
                </ul>
              </div>
            </section>

            <section id="quick-start" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-white">Quick Start</h2>
              <ol className="space-y-4">
                {quickStartSteps.map((step, index) => (
                  <li key={index} className="relative rounded-lg border border-slate-800 bg-slate-900/70 p-4 pl-12">
                    <span className="absolute left-4 top-4 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-100">
                <p className="font-medium text-blue-200">Tip</p>
                <p className="mt-2">
                  Keep your images optimized. Even subtle compression artifacts become visible when users scrub slowly
                  between frames.
                </p>
              </div>
            </section>

            <section id="anatomy" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-white">Component Anatomy</h2>
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-5">
                  <h3 className="text-lg font-semibold text-white">`BrowserChrome` wrapper</h3>
                  <p className="mt-3 text-sm text-slate-400">
                    Provides the chrome-style frame, navigation controls, and address bar. It accepts any React node as
                    children so you can embed the slider or swap in alternative content for demos.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-5">
                  <h3 className="text-lg font-semibold text-white">`BeforeAfterSlider` core</h3>
                  <p className="mt-3 text-sm text-slate-400">
                    Manages drag state via `useState`, listens for global pointer events with `useEffect`, and clips the
                    “before” image with a dynamic CSS `clipPath` based on the slider position.
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                Both components are client-side (`'use client'`). If you co-locate them in other routes, ensure that the
                containing page is also a client component or wraps them appropriately.
              </p>
            </section>

            <section id="interactions" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-white">Interaction Flow</h2>
              <div className="space-y-4">
                {eventFlow.map((event) => (
                  <div key={event.title} className="rounded-lg border border-slate-800 bg-slate-900/70 p-5">
                    <h3 className="text-base font-semibold text-white">{event.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{event.detail}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400">
                The slider intentionally avoids third-party gesture libraries to keep the bundle lean and maintain full
                control over edge cases like leaving the viewport mid-drag.
              </p>
            </section>

            <section id="customization" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-white">Customization Ideas</h2>
              <div className="grid gap-5 md:grid-cols-2">
                {customizationIdeas.map((idea) => (
                  <article key={idea.title} className="rounded-lg border border-slate-800 bg-slate-900/70 p-5">
                    <h3 className="text-base font-semibold text-white">{idea.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{idea.description}</p>
                  </article>
                ))}
              </div>
              <p className="text-sm text-slate-400">
                To expose configuration formally, refactor `BeforeAfterSlider` to accept props (for example,
                `beforeSrc`, `afterSrc`, `labelBefore`, `initialPosition`). This lets you reuse a single slider instance
                with varied content.
              </p>
            </section>

            <section id="accessibility" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-white">Accessibility</h2>
              <ul className="space-y-4 text-sm text-slate-400">
                <li>
                  Provide textual alternatives to explain what differentiates the two images. The slider itself is
                  purely visual.
                </li>
                <li>
                  Ensure the handle remains keyboard reachable if you extend the component. At present it is pointer-first;
                  add `tabIndex` and `keydown` handlers if keyboard control is a requirement.
                </li>
                <li>
                  Maintain a minimum contrast ratio of 3:1 on labels and the handle against the imagery for readability.
                </li>
              </ul>
            </section>

            <section id="troubleshooting" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-white">Troubleshooting</h2>
              <div className="space-y-4">
                {troubleshooting.map((item) => (
                  <div key={item.title} className="rounded-lg border border-slate-800 bg-slate-900/70 p-5">
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{item.fix}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="resources" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-white">Resources</h2>
              <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-5 text-sm text-slate-400">
                <p>
                  Explore the component implementation in `components/BeforeAfterSlider.tsx` and the mock browser frame in
                  `components/BrowserChrome.tsx`. Fork the project to iterate on new transitions, animations, or copywriting.
                </p>
                <p className="mt-3">
                  Need a static comparison instead? Replace the slider with a split grid and reuse the chrome shell for
                  consistent presentation.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
                >
                  <span aria-hidden>←</span>
                  Back to Demo
                </Link>
                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
                >
                  <span aria-hidden>↑</span>
                  Top of Page
                </a>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}

