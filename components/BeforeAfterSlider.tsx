'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const roundedValue = Math.round(sliderPosition)

  const updateFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = (x / rect.width) * 100
    const clampedPercentage = Math.max(0, Math.min(100, percentage))
    setSliderPosition(clampedPercentage)
  }, [])

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isDragging) return
      updateFromClientX(e.clientX)
    },
    [isDragging, updateFromClientX]
  )

  const handlePointerUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (!isDragging) return
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [isDragging, handlePointerMove, handlePointerUp])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full cursor-ew-resize overflow-hidden select-none touch-none"
      onPointerDown={(e) => {
        // Begin drag anywhere in the container
        setIsDragging(true)
        updateFromClientX(e.clientX)
      }}
      onDoubleClick={() => setSliderPosition(50)}
      onDragStart={(e) => e.preventDefault()}
      role="group"
      aria-label="Before/After comparison"
    >
      {/* After Image (Background) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <Image
          src="/img/after.png"
          alt="After"
          fill
          className="object-contain"
          priority
          draggable={false}
        />
      </div>

      {/* Before Image (Clipped) */}
      <div
        className={
          `absolute inset-0 w-full h-full overflow-hidden pointer-events-none ${
            isDragging ? '' : 'transition-[clip-path] duration-200 ease-out'
          }`
        }
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image
          src="/img/before.png"
          alt="Before"
          fill
          className="object-contain"
          priority
          draggable={false}
        />
      </div>

      {/* Slider Line */}
      <div
        className={
          `absolute top-0 bottom-0 z-10 group pointer-events-none ${
            isDragging ? '' : 'transition-[left] duration-200 ease-out'
          }`
        }
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Visible split line */}
        <div className="absolute -translate-x-1/2 top-0 bottom-0 w-px bg-white/90 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]" />
        {/* Subtle glow/gradients on either side */}
        <div className="pointer-events-none absolute top-0 bottom-0 -left-6 w-6 bg-gradient-to-l from-black/10 to-transparent" />
        <div className="pointer-events-none absolute top-0 bottom-0 -right-6 w-6 bg-gradient-to-r from-black/10 to-transparent" />

        {/* Slider Handle (focusable) */}
        <div
          className={
            `pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center
            cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
            ${isDragging ? 'scale-95' : 'group-hover:scale-105 transition-transform duration-150'}
            `
          }
          role="slider"
          aria-label="Drag to compare"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={roundedValue}
          tabIndex={0}
          title="Drag to compare (double-click to reset)"
          onPointerDown={(e) => {
            // Ensure dragging also starts from the handle and does not start a text selection
            e.stopPropagation()
            setIsDragging(true)
          }}
          onKeyDown={(e) => {
            const smallStep = 2
            const bigStep = 10
            if (e.key === 'ArrowLeft') {
              setSliderPosition((p) => Math.max(0, p - (e.shiftKey ? bigStep : smallStep)))
              e.preventDefault()
            } else if (e.key === 'ArrowRight') {
              setSliderPosition((p) => Math.min(100, p + (e.shiftKey ? bigStep : smallStep)))
              e.preventDefault()
            } else if (e.key === 'Home') {
              setSliderPosition(0)
              e.preventDefault()
            } else if (e.key === 'End') {
              setSliderPosition(100)
              e.preventDefault()
            } else if (e.key === 'Enter' || e.key === ' ') {
              setSliderPosition(50)
              e.preventDefault()
            }
          }}
        >
          {/* Percentage tooltip */}
          <div className={`absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-black/75 text-white text-xs font-medium whitespace-nowrap transition-opacity duration-150 ${isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
            {roundedValue}%
            <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-black/75" />
          </div>
          <div className="flex gap-1">
            <div className="w-1 h-4 bg-gray-400 rounded-full"></div>
            <div className="w-1 h-4 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1.5 rounded text-sm font-medium">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1.5 rounded text-sm font-medium">
        After
      </div>
    </div>
  )
}

