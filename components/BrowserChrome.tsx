'use client'

import { ReactNode, useState } from 'react'
import BrowserHeader from './BrowserHeader'

interface BrowserChromeProps {
  children: ReactNode
  theme?: 'light' | 'dark'
  showHeader?: boolean
}

export default function BrowserChrome({ 
  children, 
  theme = 'light',
  showHeader = false 
}: BrowserChromeProps) {
  const [isHeaderVisible, setIsHeaderVisible] = useState(showHeader)

  return (
    <div className="flex flex-col w-[90vw] max-w-[1400px] bg-gray-900 overflow-hidden rounded-lg shadow-2xl" style={{ aspectRatio: '16/9' }}>
      {/* Browser Header */}
      <BrowserHeader 
        isVisible={isHeaderVisible}
        onToggleVisibility={setIsHeaderVisible}
        theme={theme}
      />

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  )
}

