'use client'

import { useState } from 'react'

interface BrowserHeaderProps {
  isVisible?: boolean
  onToggleVisibility?: (visible: boolean) => void
  theme?: 'light' | 'dark'
}

export default function BrowserHeader({ 
  isVisible = false, 
  onToggleVisibility,
  theme = 'light' 
}: BrowserHeaderProps) {
  const [isExpanded, setIsExpanded] = useState(isVisible)

  const toggleVisibility = () => {
    const newVisibility = !isExpanded
    setIsExpanded(newVisibility)
    onToggleVisibility?.(newVisibility)
  }

  const themeClasses = {
    light: {
      container: 'bg-gray-100 border-gray-300',
      button: 'hover:bg-gray-200',
      input: 'bg-white border-gray-300 text-gray-700',
      icon: 'text-gray-600',
      inputIcon: 'text-gray-400'
    },
    dark: {
      container: 'bg-gray-800 border-gray-600',
      button: 'hover:bg-gray-700',
      input: 'bg-gray-700 border-gray-600 text-gray-200',
      icon: 'text-gray-300',
      inputIcon: 'text-gray-500'
    }
  }

  const currentTheme = themeClasses[theme]

  return (
    <div className="flex flex-col">
      {/* Toggle Button */}
      <div className="flex justify-center py-1">
        <button
          onClick={toggleVisibility}
          className="px-3 py-1 text-xs text-gray-500 hover:text-gray-700 transition-colors"
          title={isExpanded ? 'Hide browser header' : 'Show browser header'}
        >
          {isExpanded ? '▼' : '▲'} Browser Header
        </button>
      </div>

      {/* Navigation Bar */}
      {isExpanded && (
        <div className={`flex items-center gap-2 px-4 py-2 border-b ${currentTheme.container}`}>
          {/* Navigation Icons */}
          <div className="flex items-center gap-1">
            {/* Three dots menu */}
            <div className="flex gap-1.5 mr-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <button className={`p-1.5 rounded transition-colors ${currentTheme.button}`}>
              <svg className={`w-4 h-4 ${currentTheme.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className={`p-1.5 rounded transition-colors ${currentTheme.button}`}>
              <svg className={`w-4 h-4 ${currentTheme.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button className={`p-1.5 rounded transition-colors ${currentTheme.button}`}>
              <svg className={`w-4 h-4 ${currentTheme.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <button className={`p-1.5 rounded transition-colors ${currentTheme.button}`}>
              <svg className={`w-4 h-4 ${currentTheme.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </button>
          </div>

          {/* Search/Address Bar */}
          <div className={`flex-1 flex items-center rounded-md border px-3 py-1.5 ${currentTheme.input}`}>
            <svg className={`w-4 h-4 mr-2 ${currentTheme.inputIcon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <input
              type="text"
              value="https://example.com"
              readOnly
              className="flex-1 text-sm outline-none bg-transparent"
            />
          </div>

          {/* Additional Icons */}
          <div className="flex items-center gap-1">
            <button className={`p-1.5 rounded transition-colors ${currentTheme.button}`}>
              <svg className={`w-4 h-4 ${currentTheme.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}