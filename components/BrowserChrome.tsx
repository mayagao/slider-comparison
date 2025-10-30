'use client'

import { ReactNode } from 'react'
import BrowserHeader, { BrowserTheme } from './BrowserHeader'

interface BrowserChromeProps {
  children: ReactNode
  showHeader?: boolean
  theme?: BrowserTheme
  url?: string
}

export default function BrowserChrome({ 
  children, 
  showHeader = false,
  theme = 'chrome',
  url = 'https://example.com'
}: BrowserChromeProps) {
  return (
    <div className="flex flex-col w-[90vw] max-w-[1400px] bg-gray-900 overflow-hidden rounded-lg shadow-2xl" style={{ aspectRatio: '16/9' }}>
      {/* Browser Header */}
      <BrowserHeader theme={theme} url={url} hidden={!showHeader} />

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  )
}

