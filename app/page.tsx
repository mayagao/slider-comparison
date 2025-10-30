import BrowserChrome from '@/components/BrowserChrome'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <div className="absolute top-6 right-8 z-20">
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-sm font-medium text-white shadow-lg backdrop-blur transition hover:border-white/40 hover:bg-black/70"
        >
          <span
            aria-hidden
            className="inline-block h-2 w-2 rounded-full bg-white/60"
          />
          Documentation
        </Link>
      </div>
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
}

