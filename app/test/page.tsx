import BrowserChrome from '@/components/BrowserChrome'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import Image from 'next/image'

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center mb-8">Browser Header Component Test</h1>
        
        {/* Light Theme */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Light Theme (Header Hidden by Default)</h2>
          <div className="flex justify-center">
            <BrowserChrome theme="light">
              <BeforeAfterSlider />
            </BrowserChrome>
          </div>
        </div>

        {/* Dark Theme */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Dark Theme (Header Hidden by Default)</h2>
          <div className="flex justify-center">
            <BrowserChrome theme="dark">
              <BeforeAfterSlider />
            </BrowserChrome>
          </div>
        </div>

        {/* Light Theme with Header Shown */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Light Theme (Header Shown)</h2>
          <div className="flex justify-center">
            <BrowserChrome theme="light" showHeader={true}>
              <BeforeAfterSlider />
            </BrowserChrome>
          </div>
        </div>

        {/* Dark Theme with Header Shown */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Dark Theme (Header Shown)</h2>
          <div className="flex justify-center">
            <BrowserChrome theme="dark" showHeader={true}>
              <BeforeAfterSlider />
            </BrowserChrome>
          </div>
        </div>
      </div>
    </div>
  )
}