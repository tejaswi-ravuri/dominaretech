'use client'

import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'

/** Site-wide wrappers: respects reduced-motion, adds a silver scroll-progress line and film grain. */
export default function SiteChrome({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="fixed top-0 left-0 right-0 h-px z-[70] origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, #b9bfc9 30%, #ffffff 100%)',
          boxShadow: '0 0 12px rgba(255,255,255,0.6)',
        }}
        aria-hidden="true"
      />
      <div className="grain" aria-hidden="true" />
      {children}
    </MotionConfig>
  )
}
