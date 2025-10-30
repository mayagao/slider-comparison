'use client'

import { ReactNode } from 'react'
import { BrowserHeader, type BrowserHeaderThemeName } from './BrowserHeader'

interface BrowserChromeProps {
  children: ReactNode
  showHeader?: boolean
  headerTheme?: BrowserHeaderThemeName
  url?: string
}

export default function BrowserChrome({
  children,
  showHeader = false,
  headerTheme = 'light',
  url = 'https://example.com',
}: BrowserChromeProps) {
  return (
    <div className="flex flex-col w-[90vw] max-w-[1400px] bg-gray-900 overflow-hidden rounded-lg shadow-2xl" style={{ aspectRatio: '16/9' }}>
      {showHeader ? <BrowserHeader theme={headerTheme} url={url} /> : null}

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  )
}

