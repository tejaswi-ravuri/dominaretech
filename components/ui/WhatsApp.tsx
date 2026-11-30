'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EASE } from '@/lib/motion'

export const WHATSAPP_NUMBER = '918688361839'
export const WHATSAPP_DISPLAY = '+91 86883 61839'

export function whatsappUrl(message = "Hi Dominare, I'd like to know more about your solutions.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.24 9.44-9.44 9.44m8.03-17.47A11.28 11.28 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.32 11.32 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.31-8.02" />
    </svg>
  )
}

/**
 * Floating WhatsApp button in the site's silver style: a brushed-metal disc with the
 * glyph, a small green "online" dot as the only hint of WhatsApp green, and a label
 * that slides out on hover. Appears once the visitor scrolls past the top of the hero.
 */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with Dominare on WhatsApp, ${WHATSAPP_DISPLAY}`}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="group fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-30 flex items-center"
        >
          {/* hover label */}
          <span className="pointer-events-none mr-3 hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-[#0a0c11]/85 backdrop-blur-xl px-4 py-2 text-sm text-silver-100 whitespace-nowrap shadow-[0_15px_40px_-15px_rgba(0,0,0,0.9)] opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
            Chat with us
            <span className="text-silver-500">·</span>
            <span className="text-silver-400 text-xs">usually replies fast</span>
          </span>

          <span className="relative w-14 h-14 rounded-full flex items-center justify-center">
            {/* slow silver halo */}
            <span
              className="absolute inset-0 rounded-full border border-white/25"
              style={{ animation: 'pulse-ring 3s ease-out infinite' }}
            />
            {/* metal disc */}
            <span
              className="absolute inset-0 rounded-full transition-transform duration-500 group-hover:scale-110"
              style={{
                background: 'linear-gradient(160deg, #ffffff 0%, #dfe3e9 40%, #9aa1ad 100%)',
                boxShadow:
                  'inset 0 1px 0 #fff, inset 0 -2px 4px rgba(0,0,0,0.25), 0 14px 34px -10px rgba(220,225,235,0.45), 0 0 0 1px rgba(255,255,255,0.15)',
              }}
            />
            <WhatsAppIcon className="relative w-7 h-7 text-ink transition-transform duration-500 group-hover:rotate-[-8deg]" />
            {/* online dot */}
            <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#25D366] border-2 border-ink" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
