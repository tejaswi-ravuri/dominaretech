import type { ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  /** Seconds for one full loop */
  duration?: number
  reverse?: boolean
  className?: string
}

/** Seamless infinite scroller. Content is duplicated once; the track slides by 50%. Pauses on hover. */
export default function Marquee({ children, duration = 40, reverse = false, className = '' }: MarqueeProps) {
  return (
    <div className={`marquee overflow-hidden mask-fade-x ${className}`}>
      <div
        className={`marquee-track ${reverse ? 'reverse' : ''}`}
        style={{ ['--marquee-duration' as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
