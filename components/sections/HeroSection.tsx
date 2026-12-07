'use client'

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import mark from '@/public/logo-mark-white.png'
import { EASE, scrollToId, wordVariants } from '@/lib/motion'
import { openDemo } from '@/components/ui/DemoRequest'

/* Hero starts animating after the preloader has mostly faded */
const START = 2.3

const HEADLINE: { text: string; accent?: boolean }[][] = [
  [{ text: 'Engineering' }, { text: 'tomorrow,', accent: true }],
  [{ text: 'building' }, { text: 'intelligent' }],
  [{ text: 'enterprises.' }],
]

const ORBIT_OUTER = ['Hive ERP', 'Hive HMS', 'Hive Pharmacy', 'Vision Boards']
const ORBIT_INNER = ['Custom Apps', 'Salon Suite', 'Infra Services']

const REGIONS = ['India', 'Sri Lanka', 'Dubai', 'United Kingdom']

function Aurora() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* overhead silver spotlight */}
      <div
        className="absolute left-1/2 -top-[30%] -translate-x-1/2 w-[120vw] h-[80vh]"
        style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 0%, rgba(220,225,235,0.12), transparent 70%)' }}
      />
      {/* royal sapphire */}
      <div
        className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(70,85,214,0.22) 0%, transparent 65%)',
          filter: 'blur(60px)',
          animation: 'aurora 22s ease-in-out infinite',
        }}
      />
      {/* amethyst */}
      <div
        className="absolute bottom-[-30%] right-[-10%] w-[55vw] h-[55vw] max-w-[800px] max-h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(106,75,196,0.16) 0%, transparent 65%)',
          filter: 'blur(70px)',
          animation: 'aurora 28s ease-in-out infinite reverse',
        }}
      />
      <div className="absolute inset-0 bg-grid" />
      {/* fade to page */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#06070a] to-transparent" />
    </div>
  )
}

/** Logo mark at the centre of rotating orbits; product names ride the rings and stay upright. */
function BrandOrbit() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 80, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-12, 12]), { stiffness: 80, damping: 20 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mx, my])

  const ring = (labels: string[], radius: number, duration: number, reverse = false) => (
    <div
      className="absolute inset-0"
      style={{ animation: `${reverse ? 'spin-reverse' : 'spin-slow'} ${duration}s linear infinite` }}
    >
      {labels.map((label, i) => {
        const angle = (i / labels.length) * Math.PI * 2
        return (
          <div
            key={label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(50 + radius * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + radius * Math.sin(angle)).toFixed(2)}%` }}
          >
            <div style={{ animation: `${reverse ? 'spin-slow' : 'spin-reverse'} ${duration}s linear infinite` }}>
              <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#0d1016]/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-silver-200 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)]">
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-white to-silver-500" />
                {label}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, filter: 'blur(12px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 1.6, ease: EASE, delay: START + 0.3 }}
      className="relative w-full max-w-[440px] lg:max-w-[500px] aspect-square"
      style={{ perspective: 1200 }}
    >
      <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
        {/* rings */}
        <div className="absolute inset-[4%] rounded-full border border-white/[0.07]" />
        <div className="absolute inset-[4%] rounded-full border-conic" style={{ borderRadius: '9999px' }} />
        <div className="absolute inset-[22%] rounded-full border border-dashed border-white/[0.09]" />
        <div className="absolute inset-[36%] rounded-full border border-white/[0.06] bg-[radial-gradient(circle,rgba(70,85,214,0.15),transparent_70%)]" />

        {ring(ORBIT_OUTER, 46, 70)}
        {ring(ORBIT_INNER, 28, 50, true)}

        {/* centre mark */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[26%] aspect-square flex items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-white/20" style={{ animation: 'pulse-ring 3s ease-out infinite' }} />
            <span className="absolute inset-0 rounded-full border border-white/20" style={{ animation: 'pulse-ring 3s ease-out 1.5s infinite' }} />
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.14),rgba(255,255,255,0.02)_60%,transparent_70%)]" />
            <Image
              src={mark}
              alt=""
              priority
              className="relative w-[62%] h-auto drop-shadow-[0_0_30px_rgba(255,255,255,0.35)]"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-ink">
      <Aurora />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-28 lg:pt-28 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: START }}
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md pl-2 pr-4 py-1.5 mb-10 text-xs text-silver-300"
          >
            <span className="rounded-full bg-gradient-to-b from-white to-silver-300 text-ink font-semibold px-2.5 py-0.5">
              Est. 2024
            </span>
            Enterprise Technology Partner
          </motion.div>

          {/* Headline — word mask reveal */}
          <motion.h1
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.08, delayChildren: START + 0.1 }}
            className="font-semibold tracking-[-0.045em] leading-[0.98] text-silver-50 mb-8"
            style={{ fontSize: 'clamp(2.75rem, 5.4vw, 5rem)' }}
          >
            {HEADLINE.map((line, li) => (
              <span key={li} className="block">
                {line.map((word) => (
                  <span key={word.text} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em] mr-[0.22em]">
                    <motion.span
                      variants={wordVariants}
                      className={`inline-block ${
                        word.accent ? 'font-display italic tracking-normal text-silver-sheen pr-[0.05em]' : ''
                      }`}
                    >
                      {word.text}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: EASE, delay: START + 0.6 }}
            className="text-lg md:text-xl text-silver-400 max-w-xl mb-12 leading-relaxed"
          >
            Custom software, ERP, healthcare and retail platforms, and managed IT &mdash; crafted with
            precision for organisations that intend to lead.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: START + 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button onClick={() => scrollToId('#services')} className="btn-silver group">
              Explore Solutions
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button onClick={() => openDemo()} className="btn-ghost">
              Request a Demo
            </button>
          </motion.div>

          {/* Regions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: START + 1.1 }}
            className="mt-12 sm:mt-16 flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2.5"
          >
            <span className="w-full sm:w-auto text-[0.65rem] uppercase tracking-[0.3em] text-silver-600">Operating in</span>
            {REGIONS.map((r, i) => (
              <span key={r} className="flex items-center gap-5 sm:gap-6 text-sm text-silver-300">
                {i > 0 && <span className="hidden sm:inline-block w-1 h-1 rotate-45 bg-silver-600" />}
                {r}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="hidden md:flex justify-center">
          <BrandOrbit />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: START + 1.4, duration: 0.8 }}
        onClick={() => scrollToId('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:[@media(min-height:901px)]:flex flex-col items-center gap-3 text-silver-500 hover:text-white transition-colors"
        aria-label="Scroll to About"
      >
        <span className="text-[0.6rem] tracking-[0.4em] uppercase">Scroll</span>
        <span className="relative w-px h-12 bg-white/10 overflow-hidden">
          <motion.span
            className="absolute left-0 top-0 w-px h-4 bg-gradient-to-b from-transparent to-white"
            animate={{ y: [-16, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.button>
    </section>
  )
}
