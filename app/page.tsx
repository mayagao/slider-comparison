import BrowserChrome from '@/components/BrowserChrome'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import Image from 'next/image'
import Link from 'next/link'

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

      {/* Documentation Link */}
      <Link 
        href="/docs"
        className="fixed top-6 right-6 z-20 px-4 py-2 bg-white/90 hover:bg-white backdrop-blur-sm text-gray-900 rounded-lg shadow-lg transition-all hover:shadow-xl text-sm font-medium flex items-center gap-2"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Documentation
      </Link>

      {/* Browser Mockup Container - Centered */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-8">
        <BrowserChrome>
          <BeforeAfterSlider />
        </BrowserChrome>
      </div>
    </div>
  )
}

