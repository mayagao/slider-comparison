import BrowserChrome from '@/components/BrowserChrome'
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
}

