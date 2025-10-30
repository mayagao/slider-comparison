import Link from 'next/link'

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-white">Before/After Slider</h1>
          </div>
          <Link 
            href="/"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
          >
            View Demo
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Introduction */}
        <section className="mb-16">
          <div className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium mb-4">
            Documentation
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Interactive Before/After Image Comparison
          </h2>
          <p className="text-xl text-slate-300 leading-relaxed">
            A beautiful, interactive slider component for comparing before and after images, 
            complete with a browser mockup chrome. Built with Next.js, React, and Tailwind CSS.
          </p>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">Features</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                ),
                title: 'Smooth Dragging',
                description: 'Intuitive drag interaction with mouse support'
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                ),
                title: 'Click to Position',
                description: 'Click anywhere to instantly move the slider'
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                title: 'Browser Chrome',
                description: 'Realistic browser mockup with navigation elements'
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                ),
                title: 'Fully Responsive',
                description: 'Adapts seamlessly to any screen size'
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-blue-500/50 transition-colors">
                <div className="text-blue-400 mb-3">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Installation */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">Installation</h3>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <p className="text-slate-300 mb-4">Clone the repository and install dependencies:</p>
            <div className="bg-slate-950 rounded-lg p-4 mb-4">
              <code className="text-sm text-green-400 font-mono">
                git clone &lt;repository-url&gt;<br />
                cd slider-comparison<br />
                npm install
              </code>
            </div>
            <p className="text-slate-300 mb-4">Run the development server:</p>
            <div className="bg-slate-950 rounded-lg p-4">
              <code className="text-sm text-green-400 font-mono">
                npm run dev
              </code>
            </div>
          </div>
        </section>

        {/* Components */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">Components</h3>

          {/* BeforeAfterSlider Component */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <h4 className="text-xl font-semibold text-white">BeforeAfterSlider</h4>
            </div>
            <p className="text-slate-300 mb-4">
              The main component that handles the before/after image comparison with an interactive slider.
            </p>
            
            <div className="bg-slate-950 rounded-lg p-4 overflow-x-auto mb-4">
              <pre className="text-sm text-slate-300 font-mono">
{`import BeforeAfterSlider from '@/components/BeforeAfterSlider'

export default function Example() {
  return <BeforeAfterSlider />
}`}
              </pre>
            </div>

            <div className="space-y-3">
              <h5 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Key Features</h5>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span><strong className="text-white">Interactive dragging:</strong> Drag the slider handle to reveal before/after images</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span><strong className="text-white">Click positioning:</strong> Click anywhere on the image to move the slider</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span><strong className="text-white">Visual labels:</strong> Before/After labels in the corners</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span><strong className="text-white">Smooth animations:</strong> Fluid transitions and hover effects</span>
                </li>
              </ul>
            </div>
          </div>

          {/* BrowserChrome Component */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <h4 className="text-xl font-semibold text-white">BrowserChrome</h4>
            </div>
            <p className="text-slate-300 mb-4">
              A wrapper component that provides a realistic browser window mockup with navigation controls.
            </p>
            
            <div className="bg-slate-950 rounded-lg p-4 overflow-x-auto mb-4">
              <pre className="text-sm text-slate-300 font-mono">
{`import BrowserChrome from '@/components/BrowserChrome'

export default function Example() {
  return (
    <BrowserChrome>
      <div>Your content here</div>
    </BrowserChrome>
  )
}`}
              </pre>
            </div>

            <div className="space-y-3">
              <h5 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Props</h5>
              <div className="bg-slate-900/50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <code className="text-blue-400 text-sm font-mono">children</code>
                  <div className="flex-1">
                    <span className="text-slate-400 text-sm">ReactNode</span>
                    <p className="text-slate-300 text-sm mt-1">Content to display inside the browser mockup</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Example */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">Complete Usage Example</h3>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <div className="bg-slate-950 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-slate-300 font-mono">
{`import BrowserChrome from '@/components/BrowserChrome'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/img/bg.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Browser Mockup Container - Centered */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-8">
        <BrowserChrome>
          <BeforeAfterSlider />
        </BrowserChrome>
      </div>
    </div>
  )
}`}
              </pre>
            </div>
          </div>
        </section>

        {/* Customization */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">Customization</h3>
          <div className="space-y-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-3">Changing Images</h4>
              <p className="text-slate-300 mb-4">
                Place your before and after images in the <code className="px-2 py-1 bg-slate-900 rounded text-sm text-blue-400">/public/img/</code> directory:
              </p>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2">
                  <code className="px-2 py-1 bg-slate-900 rounded text-sm text-blue-400">/public/img/before.png</code>
                  <span className="text-slate-500">- Your "before" image</span>
                </li>
                <li className="flex items-center gap-2">
                  <code className="px-2 py-1 bg-slate-900 rounded text-sm text-blue-400">/public/img/after.png</code>
                  <span className="text-slate-500">- Your "after" image</span>
                </li>
                <li className="flex items-center gap-2">
                  <code className="px-2 py-1 bg-slate-900 rounded text-sm text-blue-400">/public/img/bg.jpg</code>
                  <span className="text-slate-500">- Background image</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-3">Styling</h4>
              <p className="text-slate-300">
                Both components are built with Tailwind CSS and can be easily customized by modifying the className props 
                or adjusting the theme in <code className="px-2 py-1 bg-slate-900 rounded text-sm text-blue-400">tailwind.config.js</code>.
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-white mb-3">Aspect Ratio</h4>
              <p className="text-slate-300 mb-3">
                Modify the browser chrome aspect ratio in the <code className="px-2 py-1 bg-slate-900 rounded text-sm text-blue-400">BrowserChrome</code> component:
              </p>
              <div className="bg-slate-950 rounded-lg p-4">
                <code className="text-sm text-slate-300 font-mono">
                  style=&#123;&#123; aspectRatio: '16/9' &#125;&#125; {/* Change to your preferred ratio */}
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6">Tech Stack</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: 'Next.js 14', description: 'React framework with App Router' },
              { name: 'React 18', description: 'UI library with hooks' },
              { name: 'TypeScript', description: 'Type-safe JavaScript' },
              { name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
              { name: 'next/image', description: 'Optimized image loading' },
              { name: 'Client Components', description: 'Interactive React components' }
            ].map((tech, idx) => (
              <div key={idx} className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4">
                <h4 className="text-white font-semibold mb-1">{tech.name}</h4>
                <p className="text-slate-400 text-sm">{tech.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <section className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              Built with ❤️ using Next.js and Tailwind CSS
            </p>
            <Link 
              href="/"
              className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
            >
              Back to Demo →
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
