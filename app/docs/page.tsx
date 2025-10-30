import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Documentation | Before/After Slider',
  description: 'Usage and setup guide for the BrowserChrome and BeforeAfterSlider components.',
}

const sections = [
  { id: 'overview', title: 'Overview' },
  { id: 'quickstart', title: 'Quick start' },
  { id: 'components', title: 'Components' },
  { id: 'props', title: 'Component props' },
  { id: 'styling', title: 'Styling & layout' },
  { id: 'local-dev', title: 'Local development' },
  { id: 'faq', title: 'FAQ' },
]

export default function DocsPage() {
  return (
    <div className="min-h-screen w-full bg-white text-gray-900">
      {/* Top bar */}
      <div className="sticky top-0 z-20 border-b bg-white/80 backdrop-blur px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="font-semibold tracking-tight">Before/After Slider Docs</div>
          <Link href="/" className="text-sm text-blue-600 hover:text-blue-700">← Back to demo</Link>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10 grid grid-cols-1 md:grid-cols-[220px_minmax(0,1fr)] gap-8">
        {/* Table of contents */}
        <nav className="hidden md:block">
          <ul className="text-sm leading-6 sticky top-24 space-y-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-gray-600 hover:text-gray-900">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Content */}
        <article className="prose prose-gray max-w-none">
          <h1 id="overview" className="scroll-mt-24">Overview</h1>
          <p>
            This project showcases a simple before/after image comparison slider inside a browser-mock frame.
            It is built with Next.js (App Router) and Tailwind CSS.
          </p>

          <h2 id="quickstart" className="scroll-mt-24">Quick start</h2>
          <ol>
            <li>Install dependencies: <code>npm install</code></li>
            <li>Run the dev server: <code>npm run dev</code></li>
            <li>Open <code>http://localhost:3000</code> to view the demo</li>
            <li>Open <code>/docs</code> for this documentation page</li>
          </ol>

          <h2 id="components" className="scroll-mt-24">Components</h2>
          <h3>BrowserChrome</h3>
          <p>
            A lightweight wrapper that provides a browser-like frame with a top bar. Use it to contain
            any content you want to present as if shown in a browser window.
          </p>
          <pre><code>{`import BrowserChrome from '@/components/BrowserChrome'

export default function Example() {
  return (
    <BrowserChrome>
      <div>Your content</div>
    </BrowserChrome>
  )
}`}</code></pre>

          <h3>BeforeAfterSlider</h3>
          <p>
            An interactive slider that reveals a "before" image over an "after" image by dragging a handle.
            It fills its container; place it inside a parent that defines width and height.
          </p>
          <pre><code>{`import BeforeAfterSlider from '@/components/BeforeAfterSlider'

export default function Example() {
  return (
    <div className="w-full h-[500px]">
      <BeforeAfterSlider />
    </div>
  )
}`}</code></pre>

          <h2 id="props" className="scroll-mt-24">Component props</h2>
          <p>
            The current implementation uses static images located in <code>public/img</code> and does not accept props.
            To customize, you can fork <code>components/BeforeAfterSlider.tsx</code> to accept <code>beforeSrc</code> and <code>afterSrc</code> strings, and optional labels.
          </p>

          <h2 id="styling" className="scroll-mt-24">Styling & layout</h2>
          <ul>
            <li>Tailwind CSS is configured; see <code>app/globals.css</code> and <code>tailwind.config.js</code>.</li>
            <li><code>BeforeAfterSlider</code> stretches to fill its parent; control aspect ratio on the parent.</li>
            <li><code>BrowserChrome</code> uses a 16:9 aspect ratio and a max width for a cinematic preview.</li>
          </ul>

          <h2 id="local-dev" className="scroll-mt-24">Local development</h2>
          <ul>
            <li><strong>Start:</strong> <code>npm run dev</code></li>
            <li><strong>Build:</strong> <code>npm run build</code></li>
            <li><strong>Preview:</strong> <code>npm run start</code></li>
          </ul>

          <h2 id="faq" className="scroll-mt-24">FAQ</h2>
          <p>
            <strong>Images not showing?</strong> Ensure files exist under <code>public/img/before.png</code>, <code>public/img/after.png</code>, and paths match.
          </p>
          <p>
            <strong>Want to change images?</strong> Replace files in <code>public/img</code> or update the slider component to accept props.
          </p>
        </article>
      </div>

      {/* Footer */}
      <footer className="border-t px-6 py-8 text-sm text-gray-500">
        <div className="mx-auto max-w-6xl">© {new Date().getFullYear()} Before/After Slider</div>
      </footer>
    </div>
  )
}
