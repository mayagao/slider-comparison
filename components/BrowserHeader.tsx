'use client'

export type BrowserTheme = 'chrome' | 'firefox' | 'safari' | 'dark' | 'arc'

interface BrowserHeaderProps {
  theme?: BrowserTheme
  url?: string
  hidden?: boolean
}

const themes = {
  chrome: {
    bg: 'bg-gray-100',
    border: 'border-gray-300',
    buttonHover: 'hover:bg-gray-200',
    dotColors: ['bg-red-500', 'bg-yellow-500', 'bg-green-500'],
    textColor: 'text-gray-600',
    inputBg: 'bg-white',
    inputBorder: 'border-gray-300',
    inputText: 'text-gray-700',
  },
  firefox: {
    bg: 'bg-gray-200',
    border: 'border-gray-400',
    buttonHover: 'hover:bg-gray-300',
    dotColors: ['bg-orange-500', 'bg-orange-400', 'bg-orange-600'],
    textColor: 'text-gray-700',
    inputBg: 'bg-white',
    inputBorder: 'border-gray-400',
    inputText: 'text-gray-800',
  },
  safari: {
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    buttonHover: 'hover:bg-gray-100',
    dotColors: ['bg-red-400', 'bg-yellow-400', 'bg-green-400'],
    textColor: 'text-gray-500',
    inputBg: 'bg-gray-100',
    inputBorder: 'border-gray-200',
    inputText: 'text-gray-600',
  },
  dark: {
    bg: 'bg-gray-800',
    border: 'border-gray-700',
    buttonHover: 'hover:bg-gray-700',
    dotColors: ['bg-red-500', 'bg-yellow-500', 'bg-green-500'],
    textColor: 'text-gray-300',
    inputBg: 'bg-gray-700',
    inputBorder: 'border-gray-600',
    inputText: 'text-gray-200',
  },
  arc: {
    bg: 'bg-gray-900',
    border: 'border-gray-800',
    buttonHover: 'hover:bg-gray-800',
    dotColors: ['bg-purple-500', 'bg-blue-500', 'bg-green-500'],
    textColor: 'text-gray-400',
    inputBg: 'bg-gray-800',
    inputBorder: 'border-gray-700',
    inputText: 'text-gray-300',
  },
}

export default function BrowserHeader({ 
  theme = 'chrome', 
  url = 'https://example.com',
  hidden = true 
}: BrowserHeaderProps) {
  if (hidden) return null

  const currentTheme = themes[theme]

  return (
    <div className={`flex items-center gap-2 px-4 py-2 ${currentTheme.bg} border-b ${currentTheme.border}`}>
      {/* Navigation Icons */}
      <div className="flex items-center gap-1">
        {/* Three dots menu */}
        <div className="flex gap-1.5 mr-2">
          <div className={`w-3 h-3 rounded-full ${currentTheme.dotColors[0]}`}></div>
          <div className={`w-3 h-3 rounded-full ${currentTheme.dotColors[1]}`}></div>
          <div className={`w-3 h-3 rounded-full ${currentTheme.dotColors[2]}`}></div>
        </div>
        <button className={`p-1.5 rounded ${currentTheme.buttonHover} transition-colors`}>
          <svg className={`w-4 h-4 ${currentTheme.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className={`p-1.5 rounded ${currentTheme.buttonHover} transition-colors`}>
          <svg className={`w-4 h-4 ${currentTheme.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <button className={`p-1.5 rounded ${currentTheme.buttonHover} transition-colors`}>
          <svg className={`w-4 h-4 ${currentTheme.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
        <button className={`p-1.5 rounded ${currentTheme.buttonHover} transition-colors`}>
          <svg className={`w-4 h-4 ${currentTheme.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
      </div>

      {/* Search/Address Bar */}
      <div className={`flex-1 flex items-center ${currentTheme.inputBg} rounded-md border ${currentTheme.inputBorder} px-3 py-1.5`}>
        <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <input
          type="text"
          value={url}
          readOnly
          className={`flex-1 text-sm ${currentTheme.inputText} outline-none bg-transparent`}
        />
      </div>

      {/* Additional Icons */}
      <div className="flex items-center gap-1">
        <button className={`p-1.5 rounded ${currentTheme.buttonHover} transition-colors`}>
          <svg className={`w-4 h-4 ${currentTheme.textColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
