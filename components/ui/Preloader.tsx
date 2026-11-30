'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import mark from '@/public/logo-mark-white.png'
import wordmark from '@/public/logo-wordmark-white.png'

// Minimum time the brand intro stays on screen, so it never just flashes.
const MIN_DURATION = 2200
// Hard cap: never block the site longer than this, even if a slow asset delays `load`.
const MAX_DURATION = 4500

export default function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const start = performance.now()
    let timer: ReturnType<typeof setTimeout>
    const cap = setTimeout(() => setVisible(false), MAX_DURATION)

    const finish = () => {
      const elapsed = performance.now() - start
      timer = setTimeout(() => setVisible(false), Math.max(0, MIN_DURATION - elapsed))
    }

    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish, { once: true })

    return () => {
      clearTimeout(timer)
      clearTimeout(cap)
      window.removeEventListener('load', finish)
    }
  }, [])

  // Lock page scroll while the intro is showing.
  useEffect(() => {
    document.documentElement.style.overflow = visible ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          aria-live="polite"
          aria-label="Loading Dominare Tech"
          role="status"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              background: 'radial-gradient(circle at 50% 45%, rgba(70,85,214,0.16) 0%, transparent 55%)',
            }}
          />

          {/* Spinning mark with orbiting bronze ring */}
          <div className="relative w-32 h-32 flex items-center justify-center" style={{ perspective: 800 }}>
            <motion.div
              className="absolute inset-0 rounded-full border border-white/10 border-t-white"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            />
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, rotateY: [0, 360] }}
              transition={{
                scale: { duration: 0.5, ease: 'easeOut' },
                opacity: { duration: 0.5 },
                rotateY: { duration: 1.6, repeat: Infinity, ease: [0.65, 0, 0.35, 1] },
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Image src={mark} alt="" priority className="w-16 h-16" />
            </motion.div>
          </div>

          {/* Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
            className="mt-8"
          >
            <Image src={wordmark} alt="Dominare Tech Pvt Ltd" priority className="h-9 w-auto opacity-90" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
