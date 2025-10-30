'use client'

import type { FC } from 'react'

export type BrowserHeaderThemeName = 'light' | 'dark' | 'terminal'

type ThemeClasses = {
  headerBg: string
  border: string
  iconText: string
  hoverBg: string
  searchBg: string
  searchText: string
  searchBorder: string
  searchIcon: string
}

export const BROWSER_HEADER_THEMES: Record<BrowserHeaderThemeName, ThemeClasses> = {
  light: {
    headerBg: 'bg-gray-100',
    border: 'border-gray-300',
    iconText: 'text-gray-600',
    hoverBg: 'hover:bg-gray-200',
    searchBg: 'bg-white',
    searchText: 'text-gray-700',
    searchBorder: 'border-gray-300',
    searchIcon: 'text-gray-400',
  },
  dark: {
    headerBg: 'bg-gray-800',
    border: 'border-gray-700',
    iconText: 'text-gray-300',
    hoverBg: 'hover:bg-gray-700',
    searchBg: 'bg-gray-900',
    searchText: 'text-gray-200',
    searchBorder: 'border-gray-700',
    searchIcon: 'text-gray-500',
  },
  terminal: {
    headerBg: 'bg-gray-900',
    border: 'border-gray-800',
    iconText: 'text-gray-200',
    hoverBg: 'hover:bg-gray-800',
    searchBg: 'bg-gray-950',
    searchText: 'text-gray-100',
    searchBorder: 'border-gray-800',
    searchIcon: 'text-gray-500',
  },
}

export interface BrowserHeaderProps {
  theme?: BrowserHeaderThemeName
  url?: string
  className?: string
}

export const BrowserHeader: FC<BrowserHeaderProps> = ({
  theme = 'light',
  url = 'https://example.com',
  className = '',
}) => {
  const t = BROWSER_HEADER_THEMES[theme]

  return (
    <div className={`flex items-center gap-2 px-4 py-2 border-b ${t.headerBg} ${t.border} ${className}`}>
      {/* Navigation Icons */}
      <div className="flex items-center gap-1">
        {/* Three dots menu */}
        <div className="flex gap-1.5 mr-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <button className={`p-1.5 rounded transition-colors ${t.hoverBg}`}>
          <svg className={`w-4 h-4 ${t.iconText}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className={`p-1.5 rounded transition-colors ${t.hoverBg}`}>
          <svg className={`w-4 h-4 ${t.iconText}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <button className={`p-1.5 rounded transition-colors ${t.hoverBg}`}>
          <svg className={`w-4 h-4 ${t.iconText}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
        <button className={`p-1.5 rounded transition-colors ${t.hoverBg}`}>
          <svg className={`w-4 h-4 ${t.iconText}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
      </div>

      {/* Search/Address Bar */}
      <div className={`flex-1 flex items-center rounded-md border px-3 py-1.5 ${t.searchBg} ${t.searchBorder}`}>
        <svg className={`w-4 h-4 mr-2 ${t.searchIcon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <input
          type="text"
          value={url}
          readOnly
          className={`flex-1 text-sm outline-none bg-transparent ${t.searchText}`}
        />
      </div>

      {/* Additional Icons */}
      <div className="flex items-center gap-1">
        <button className={`p-1.5 rounded transition-colors ${t.hoverBg}`}>
          <svg className={`w-4 h-4 ${t.iconText}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default BrowserHeader
