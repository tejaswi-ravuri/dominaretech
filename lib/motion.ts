import type { Variants } from 'framer-motion'
import type { MouseEvent } from 'react'

/** Signature easing — fast start, long graceful settle */
export const EASE = [0.22, 1, 0.36, 1] as const

export const viewportConfig = {
  once: true,
  margin: '-80px',
}

export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
}

export const containerVariantsFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.02 },
  },
}

/** Rise + un-blur: the default entrance across the site */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: EASE },
  },
}

export const fadeUpFastVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
}

export const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: EASE },
  },
}

export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -50, filter: 'blur(6px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1, ease: EASE } },
}

export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 50, filter: 'blur(6px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1, ease: EASE } },
}

/** Word-mask reveal: each word slides up out of an overflow-hidden line */
export const wordVariants: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 1, ease: EASE } },
}

export const cardHover = {
  y: -6,
  transition: { duration: 0.4, ease: EASE },
}

export const cardTap = {
  scale: 0.985,
  transition: { duration: 0.1 },
}

export const subtleCardHover = {
  y: -4,
  transition: { duration: 0.3, ease: 'easeOut' },
}

/** Feeds cursor position to `.card-lux` so its spotlight + silver edge follow the mouse */
export function trackSpotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  el.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export function scrollToId(href: string) {
  const el = document.getElementById(href.replace('#', ''))
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
