import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Documentation | Before/After Slider',
  description:
    'Learn how to integrate, configure, and customize the browser-based before/after comparison slider.',
}

const sections = [
  {
    id: 'overview',
    title: 'Overview',
    description:
      'This documentation walks you through the core concepts behind the interactive before/after slider demoed on the landing page. The component is designed for marketing and product comparison experiences that benefit from a visual diff.',
  },
  {
    id: 'installation',
    title: 'Installation',
    description:
      'Install dependencies and copy the provided components into your Next.js project.',
    items: [
      'Ensure you have Tailwind CSS configured. The demo assumes the default Tailwind setup shipped with `create-next-app` and the Tailwind plugin config in this repository.',
      'Copy `BrowserChrome.tsx` and `BeforeAfterSlider.tsx` from the `components` directory into your target project.',
      'Add the images you want to compare into `public/img` (or any directory) and update the import paths passed to the slider.',
    ],
  },
  {
    id: 'usage',
    title: 'Usage',
    description:
      'The slider must be wrapped with the `BrowserChrome` component to recreate the polished mock browser effect seen on the landing page. Both components are portable and can be used independently if you only need the slider functionality.',
    code: `import BrowserChrome from '@/components/BrowserChrome'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'

export default function Example() {
  return (
    <BrowserChrome>
      <BeforeAfterSlider
        beforeImage="/img/before.png"
        afterImage="/img/after.png"
        altBefore="Screenshot of the previous design"
        altAfter="Screenshot of the updated design"
      />
    </BrowserChrome>
  )
}`,
  },
  {
    id: 'props',
    title: 'Component Props',
    description:
      'The slider component accepts the following props to tailor the experience to your content.',
    table: [
      {
        name: 'beforeImage',
        type: 'string',
        required: true,
        notes: 'Path or URL to the image displayed on the left side of the slider.',
      },
      {
        name: 'afterImage',
        type: 'string',
        required: true,
        notes: 'Path or URL to the image displayed on the right side of the slider.',
      },
      {
        name: 'altBefore',
        type: 'string',
        required: false,
        notes: 'Accessible alt text for the before state. Defaults to "Before image".',
      },
      {
        name: 'altAfter',
        type: 'string',
        required: false,
        notes: 'Accessible alt text for the after state. Defaults to "After image".',
      },
    ],
  },
  {
    id: 'styling',
    title: 'Styling & Customization',
    description:
      'Both components are built with Tailwind CSS utility classes. You can edit the styling directly in each component file or wrap them in your own container with custom classes. Since the slider uses CSS variables for handle position, it is straightforward to animate or theme with additional utilities.',
    items: [
      'Modify the `className` props inside `BeforeAfterSlider` to tweak colors, rounded corners, and handle styling.',
      'Layer gradients or imagery behind the slider by wrapping it with a `relative` container and using absolute-positioned backgrounds.',
      'Use media queries or Tailwind responsive utilities to adjust dimensions for different breakpoints.',
    ],
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    description:
      'The slider includes accessible labels for assistive technologies. Ensure that your chosen imagery and alt text describe the before/after states accurately. Consider adding text summaries near the slider for users who cannot perceive the visual differences.',
  },
  {
    id: 'next-steps',
    title: 'Next Steps',
    description:
      'Extend the demo by integrating analytics events, hooking the slider position up to stateful logic, or replacing the mock browser with your own UI chrome. You can also add a call-to-action below the slider for product signups or downloads.',
  },
]

export default function DocumentationPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16 lg:px-12">
        <header className="flex flex-col gap-6">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Before/After Slider
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl">
            Documentation
          </h1>
          <p className="max-w-3xl text-lg text-slate-300">
            Build compelling visual comparisons with the reusable before/after slider components. This guide
            covers installation, usage patterns, and customization tips so you can drop the experience into any
            Next.js marketing page in minutes.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-300">
            <Link href="/" className="font-medium text-sky-300 transition hover:text-sky-200">
              ← Back to demo
            </Link>
            <a href="#overview" className="transition hover:text-slate-50">
              Jump to overview
            </a>
          </div>
        </header>

        <nav className="rounded-2xl bg-slate-900/60 p-6 ring-1 ring-slate-800">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">On this page</h2>
          <ul className="mt-4 grid gap-2 text-sm text-slate-300 md:grid-cols-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a className="transition hover:text-slate-50" href={`#${section.id}`}>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-24">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-32">
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-semibold text-slate-50 md:text-3xl">{section.title}</h2>
                <p className="text-base text-slate-300">{section.description}</p>
              </div>

              {section.items ? (
                <ul className="mt-6 flex list-disc flex-col gap-2 pl-6 text-base text-slate-300">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}

              {section.code ? (
                <pre className="mt-6 overflow-x-auto rounded-xl bg-slate-900/80 p-6 text-sm text-slate-200 shadow-lg ring-1 ring-black/40">
                  <code>{section.code}</code>
                </pre>
              ) : null}

              {section.table ? (
                <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50">
                  <table className="min-w-full divide-y divide-slate-800 text-left text-sm text-slate-200">
                    <thead className="bg-slate-900/70 text-xs uppercase tracking-[0.2em] text-slate-400">
                      <tr>
                        <th className="px-4 py-3">Prop</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Required</th>
                        <th className="px-4 py-3">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {section.table.map((row) => (
                        <tr key={row.name}>
                          <td className="px-4 py-3 font-medium text-slate-50">{row.name}</td>
                          <td className="px-4 py-3 text-slate-300">{row.type}</td>
                          <td className="px-4 py-3 text-slate-300">{row.required ? 'Yes' : 'No'}</td>
                          <td className="px-4 py-3 text-slate-300">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
