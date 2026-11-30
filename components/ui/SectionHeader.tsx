'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { containerVariants, fadeUpVariants, viewportConfig } from '@/lib/motion'

interface SectionHeaderProps {
  label: string
  /** Wrap the accent word(s) in <em> to render them in the silver serif italic. */
  title: ReactNode
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  centered = true,
  className = '',
}: SectionHeaderProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={`${centered ? 'text-center' : 'text-left'} mb-16 lg:mb-20 ${className}`}
    >
      <motion.div variants={fadeUpVariants} className="mb-6">
        <span className="eyebrow">{label}</span>
      </motion.div>

      <motion.h2
        variants={fadeUpVariants}
        className={`section-title mb-6 max-w-4xl ${centered ? 'mx-auto' : ''}`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUpVariants}
          className={`text-base md:text-lg text-silver-400 leading-relaxed max-w-2xl ${centered ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
