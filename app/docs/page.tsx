import Link from 'next/link'

export default function Documentation() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <Link 
            href="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Documentation</h1>
          <p className="text-xl text-gray-600">
            A modern before/after image slider component with browser mockup built with Next.js and React
          </p>
        </div>

        {/* Table of Contents */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
          <nav className="space-y-2">
            <a href="#overview" className="block text-blue-600 hover:text-blue-800 transition-colors">Overview</a>
            <a href="#features" className="block text-blue-600 hover:text-blue-800 transition-colors">Features</a>
            <a href="#installation" className="block text-blue-600 hover:text-blue-800 transition-colors">Installation</a>
            <a href="#components" className="block text-blue-600 hover:text-blue-800 transition-colors">Components</a>
            <a href="#usage" className="block text-blue-600 hover:text-blue-800 transition-colors">Usage</a>
            <a href="#customization" className="block text-blue-600 hover:text-blue-800 transition-colors">Customization</a>
          </nav>
        </div>

        {/* Overview */}
        <section id="overview" className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">Overview</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            This project is a Next.js application featuring an interactive before/after image slider component. 
            The slider allows users to compare two images by dragging a handle across the component, revealing 
            different portions of each image. The component is displayed within a realistic browser mockup 
            chrome to create an engaging presentation.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Built with Next.js 14, React 18, TypeScript, and Tailwind CSS, this project provides a 
            production-ready, responsive solution for image comparison needs.
          </p>
        </section>

        {/* Features */}
        <section id="features" className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">Features</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span><strong>Interactive Slider:</strong> Drag to compare images with smooth transitions</span>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span><strong>Browser Mockup:</strong> Realistic browser chrome wrapper for professional presentation</span>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span><strong>Click & Drag Support:</strong> Click anywhere or drag the handle to adjust position</span>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span><strong>Responsive Design:</strong> Adapts to different screen sizes and aspect ratios</span>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span><strong>Image Labels:</strong> Built-in "Before" and "After" labels for clarity</span>
            </li>
            <li className="flex items-start">
              <svg className="w-6 h-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span><strong>TypeScript Support:</strong> Fully typed for better developer experience</span>
            </li>
          </ul>
        </section>

        {/* Installation */}
        <section id="installation" className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">Installation</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Prerequisites</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Node.js 18+</li>
                <li>npm or yarn</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Setup Steps</h3>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <code className="text-green-400 text-sm">
                  <div># Install dependencies</div>
                  <div>npm install</div>
                  <div className="mt-4"># Run development server</div>
                  <div>npm run dev</div>
                  <div className="mt-4"># Build for production</div>
                  <div>npm run build</div>
                  <div className="mt-4"># Start production server</div>
                  <div>npm start</div>
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Components */}
        <section id="components" className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">Components</h2>
          
          {/* BeforeAfterSlider */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">BeforeAfterSlider</h3>
            <p className="text-gray-700 mb-4">
              An interactive slider component that allows users to compare two images by dragging a handle.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-gray-800 mb-2">Props</h4>
              <p className="text-sm text-gray-600">This component currently accepts no props. Images are configured via the image paths in the component.</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">Features</h4>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
                <li>Mouse drag support</li>
                <li>Click-to-position functionality</li>
                <li>Smooth transitions</li>
                <li>Visual slider handle with grip indicators</li>
                <li>Before/After labels</li>
              </ul>
            </div>
          </div>

          {/* BrowserChrome */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">BrowserChrome</h3>
            <p className="text-gray-700 mb-4">
              A browser mockup component that wraps content in a realistic browser chrome interface.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h4 className="font-semibold text-gray-800 mb-2">Props</h4>
              <div className="text-sm text-gray-700">
                <div className="mb-2">
                  <code className="bg-gray-200 px-2 py-1 rounded">children: ReactNode</code>
                  <span className="ml-2">Content to display inside the browser mockup</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">Features</h4>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 ml-4">
                <li>Realistic browser navigation bar</li>
                <li>Window controls (close, minimize, maximize)</li>
                <li>Navigation buttons (back, forward, refresh, home)</li>
                <li>Address bar with lock icon</li>
                <li>16:9 aspect ratio container</li>
                <li>Responsive sizing</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Usage */}
        <section id="usage" className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">Usage</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Basic Example</h3>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <code className="text-green-400 text-sm">
                  <div className="text-gray-500">// app/page.tsx</div>
                  <div className="mt-2">import BrowserChrome from '@/components/BrowserChrome'</div>
                  <div>import BeforeAfterSlider from '@/components/BeforeAfterSlider'</div>
                  <div className="mt-2">export default function Home() {'{'}</div>
                  <div className="ml-4">return (</div>
                  <div className="ml-8">&lt;BrowserChrome&gt;</div>
                  <div className="ml-12">&lt;BeforeAfterSlider /&gt;</div>
                  <div className="ml-8">&lt;/BrowserChrome&gt;</div>
                  <div className="ml-4">)</div>
                  <div>{'}'}</div>
                </code>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Image Setup</h3>
              <p className="text-gray-700 mb-2">
                Place your before and after images in the <code className="bg-gray-200 px-1 py-0.5 rounded text-sm">public/img/</code> directory:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li><code className="bg-gray-200 px-1 py-0.5 rounded text-sm">public/img/before.png</code></li>
                <li><code className="bg-gray-200 px-1 py-0.5 rounded text-sm">public/img/after.png</code></li>
                <li><code className="bg-gray-200 px-1 py-0.5 rounded text-sm">public/img/bg.jpg</code> (background image)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Customization */}
        <section id="customization" className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">Customization</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Changing Images</h3>
              <p className="text-gray-700 mb-2">
                To use your own images, update the image paths in <code className="bg-gray-200 px-1 py-0.5 rounded text-sm">components/BeforeAfterSlider.tsx</code>:
              </p>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <code className="text-green-400 text-sm">
                  <div className="text-gray-500">// Update these paths</div>
                  <div>&lt;Image src="/img/before.png" ... /&gt;</div>
                  <div>&lt;Image src="/img/after.png" ... /&gt;</div>
                </code>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Styling</h3>
              <p className="text-gray-700 mb-2">
                The project uses Tailwind CSS for styling. You can customize:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Slider handle appearance and size</li>
                <li>Label colors and positions</li>
                <li>Browser chrome colors</li>
                <li>Container dimensions and spacing</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Initial Slider Position</h3>
              <p className="text-gray-700 mb-2">
                Modify the initial slider position by changing the default state in <code className="bg-gray-200 px-1 py-0.5 rounded text-sm">BeforeAfterSlider.tsx</code>:
              </p>
              <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                <code className="text-green-400 text-sm">
                  <div className="text-gray-500">// Default is 50 (centered)</div>
                  <div>const [sliderPosition, setSliderPosition] = useState(50)</div>
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center text-gray-600 mt-12 pt-8 border-t border-gray-300">
          <p>Built with Next.js, React, TypeScript, and Tailwind CSS</p>
        </div>
      </div>
    </div>
  )
}
