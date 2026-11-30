'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Gem } from 'lucide-react'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import {
  containerVariants,
  fadeUpVariants,
  viewportConfig,
  trackSpotlight,
} from '@/lib/motion'

type Stat =
  | { target: number; suffix: string; static?: never; label: string; description: string }
  | { static: string; target?: never; suffix?: never; label: string; description: string }

const STATS: Stat[] = [
  { target: 50, suffix: '+', label: 'Enterprise Clients', description: 'India, Sri Lanka, Dubai & UK' },
  { target: 4, suffix: '+', label: 'Industries Served', description: 'Diverse sector expertise' },
  { static: '99.9%', label: 'Reliability SLA', description: 'Uptime guaranteed' },
  { static: '24/7', label: 'Support Coverage', description: 'Always-on enterprise support' },
]

const VALUES = [
  { icon: Target, label: 'Mission', text: 'To empower organisations with transformative technology that drives measurable business outcomes and lasting competitive advantage.' },
  { icon: Eye, label: 'Vision', text: 'To be the most trusted enterprise technology partner globally — building the digital infrastructure that powers the next generation of industry leaders.' },
  { icon: Gem, label: 'Values', text: 'Integrity in every engagement, excellence in every deliverable, and partnership in every client relationship — from first deployment to long-term growth.' },
]

const CORE_VALUES = [
  'Client-First Thinking',
  'Technical Excellence',
  'Radical Transparency',
  'Continuous Innovation',
  'Security by Design',
  'Global Mindset',
]

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-ink relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 85% 20%, rgba(70,85,214,0.08), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Statement */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-24"
        >
          <motion.div variants={fadeUpVariants} className="lg:col-span-3">
            <span className="eyebrow">Who We Are</span>
          </motion.div>
          <div className="lg:col-span-9">
            <motion.h2 variants={fadeUpVariants} className="section-title mb-10">
              We build the systems that quietly <em>run</em> ambitious businesses.
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.p variants={fadeUpVariants} className="text-silver-400 leading-relaxed">
                Founded on the belief that technology should be a force multiplier for human ambition,
                Dominare has grown into an enterprise solutions partner trusted by organisations across
                industries and borders.
              </motion.p>
              <motion.p variants={fadeUpVariants} className="text-silver-400 leading-relaxed">
                We pair deep technical expertise with strategic thinking &mdash; solving today&rsquo;s problems
                while laying the foundation for tomorrow&rsquo;s opportunities. Every engagement is a partnership
                built on transparency and results.
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* Stats — hairline grid, no boxes */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08] mb-16 lg:mb-24"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariants}
              className={`group relative py-8 sm:py-12 px-4 sm:px-6 lg:px-8 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-white/[0.08]`}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              <div className="text-silver font-semibold tracking-[-0.04em] mb-3 leading-none" style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)' }}>
                {stat.target != null ? (
                  <AnimatedCounter target={stat.target} suffix={stat.suffix ?? ''} duration={2200} />
                ) : (
                  stat.static
                )}
              </div>
              <div className="text-silver-100 font-medium text-sm mb-1">{stat.label}</div>
              <div className="text-silver-500 text-xs">{stat.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mission / Vision / Values */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid md:grid-cols-3 gap-5 mb-14"
        >
          {VALUES.map(({ icon: Icon, label, text }, i) => (
            <motion.div
              key={label}
              variants={fadeUpVariants}
              onMouseMove={trackSpotlight}
              className="card-lux p-6 sm:p-8 lg:p-10"
            >
              <div className="flex items-center justify-between mb-6 sm:mb-10">
                <div className="icon-metal w-12 h-12">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="font-display italic text-3xl text-silver-600">0{i + 1}</span>
              </div>
              <h3 className="font-display text-3xl text-silver-50 mb-3">{label}</h3>
              <p className="text-silver-400 text-sm leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Core values */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <motion.span variants={fadeUpVariants} className="w-full lg:w-auto text-center text-[0.65rem] uppercase tracking-[0.3em] text-silver-600 mb-2 lg:mb-0 lg:mr-2">
            Core values
          </motion.span>
          {CORE_VALUES.map((value) => (
            <motion.span
              key={value}
              variants={fadeUpVariants}
              className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-silver-300 hover:border-white/30 hover:text-white transition-colors duration-300"
            >
              {value}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
