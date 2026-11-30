'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Lightbulb,
  FlaskConical,
  Globe,
  ShieldCheck,
  Users,
  Layers,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { containerVariants, fadeUpVariants, viewportConfig, EASE, trackSpotlight } from '@/lib/motion'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  points: string[]
  stat?: string
  statLabel?: string
}

const FEATURES: Feature[] = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We operate at the forefront of technology — investing continuously in R&D, emerging frameworks, and breakthrough methodologies that give our clients a first-mover advantage.',
    points: [
      'Rapid prototyping and MVP delivery',
      'Technology scouting and evaluation',
      'Innovation lab for emerging use cases',
    ],
  },
  {
    icon: FlaskConical,
    title: 'Research Driven',
    description: 'Every solution we architect is grounded in rigorous research — combining industry analysis, peer-reviewed methodology, and empirical data to inform every technical decision.',
    points: [
      'Evidence-based architecture decisions',
      'Industry benchmarking and best practices',
      'Academic partnerships for AI research',
      'Continuous internal knowledge publishing',
    ],
    stat: '200+',
    statLabel: 'Research Papers Referenced',
  },
  {
    icon: Globe,
    title: 'Global Delivery',
    description: 'Our distributed delivery model ensures seamless project execution across time zones — with dedicated teams, localised expertise, and consistent quality from inception to go-live.',
    points: [
      'Regional support across India, Sri Lanka, Dubai & UK',
      'Localisation and compliance per market',
      'ISO-certified delivery processes',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    description: 'Security is never an afterthought at Dominare. We embed security by design into every layer of the systems we build — from network architecture to application code to data governance.',
    points: [
      'SOC 2 Type I and ISO 27001 aligned',
      'OWASP secure coding standards',
      'Zero-trust architecture by default',
      'Quarterly security posture reviews',
    ],
    stat: '0',
    statLabel: 'Major Breaches in Our History',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Our team brings decades of combined experience across enterprise software, cloud, AI, and digital transformation — with a culture of mentorship, mastery, and continuous learning.',
    points: [
      'Average 4 years of enterprise experience',
      'Certified architects across major platforms',
      'Continuous professional development programs',
      'Cross-functional agile delivery squads',
    ],
    stat: '10+',
    statLabel: 'Certified Engineers',
  },
  {
    icon: Layers,
    title: 'Scalable Architecture',
    description: 'We design systems that grow with your business — leveraging microservices, cloud-native patterns, and modular design principles that eliminate architectural debt from day one.',
    points: [
      'Cloud-native and microservices by default',
      'API-first integration philosophy',
      'Horizontal scalability baked into design',
      'Architecture governance and review boards',
    ],
    stat: '25K+',
    statLabel: 'Users Supported Daily',
  },
]

export default function WhyDominareSection() {
  const [activeFeature, setActiveFeature] = useState(0)
  const active = FEATURES[activeFeature]
  const num = (i: number) => String(i + 1).padStart(2, '0')

  return (
    <section id="why" className="section-padding bg-ink relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 100% 50%, rgba(106,75,196,0.08), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Why Dominare"
          title={<>What sets us <em>apart</em></>}
          subtitle="We don't just deliver technology — we deliver outcomes. Here's what makes Dominare the partner of choice for growing organisations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
          {/* Numbered index — left */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="no-scrollbar snap-x lg:col-span-5 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible -mx-6 px-6 lg:mx-0 lg:px-0 gap-2 lg:gap-0 pb-2 lg:pb-0 lg:border-t border-white/[0.08]"
            role="tablist"
          >
            {FEATURES.map((feature, i) => {
              const isOn = activeFeature === i
              return (
                <motion.button
                  key={feature.title}
                  variants={fadeUpVariants}
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => setActiveFeature(i)}
                  className={`snap-start relative flex-shrink-0 lg:flex-shrink flex items-center gap-5 text-left px-5 lg:px-2 py-3 lg:py-6 rounded-full lg:rounded-none border lg:border-0 lg:border-b border-white/[0.08] transition-colors duration-500 ${
                    isOn ? 'text-white bg-white/[0.05] lg:bg-transparent' : 'text-silver-500 hover:text-silver-200'
                  }`}
                >
                  {isOn && (
                    <motion.span
                      layoutId="why-indicator"
                      className="hidden lg:block absolute left-0 right-0 -bottom-px h-px bg-gradient-to-r from-white via-silver-300 to-transparent"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span
                    className={`hidden lg:inline font-display italic text-xl w-8 transition-colors duration-500 ${
                      isOn ? 'text-silver-300' : 'text-silver-700'
                    }`}
                  >
                    {num(i)}
                  </span>
                  <span className="font-medium text-sm lg:text-xl tracking-tight whitespace-nowrap lg:whitespace-normal">
                    {feature.title}
                  </span>
                  <feature.icon
                    className={`hidden lg:block ml-auto w-5 h-5 transition-all duration-500 ${
                      isOn ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'
                    }`}
                    strokeWidth={1.5}
                  />
                </motion.button>
              )
            })}
          </motion.div>

          {/* Detail panel — right */}
          <div className="lg:col-span-7">
            <div onMouseMove={trackSpotlight} className="card-lux h-full p-6 sm:p-8 lg:p-12 sm:min-h-[440px]">
              {/* Oversized index numeral */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={`n-${activeFeature}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="absolute -right-4 -bottom-16 font-display italic leading-none text-[10rem] sm:text-[16rem] text-white/[0.035] select-none pointer-events-none"
                  aria-hidden="true"
                >
                  {num(activeFeature)}
                </motion.span>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature}
                  initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="relative"
                  role="tabpanel"
                >
                  <div className="flex items-start justify-between gap-6 mb-6 sm:mb-10">
                    <div className="icon-metal w-14 h-14">
                      <active.icon className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    {active.stat && (
                      <div className="text-right">
                        <div className="text-silver font-semibold tracking-[-0.04em] text-4xl sm:text-5xl lg:text-6xl leading-none">
                          {active.stat}
                        </div>
                        <div className="text-[0.65rem] uppercase tracking-[0.25em] text-silver-500 mt-3">
                          {active.statLabel}
                        </div>
                      </div>
                    )}
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-silver-50 mb-4 sm:mb-5">{active.title}</h3>
                  <p className="text-silver-400 leading-relaxed mb-10 text-base lg:text-lg max-w-xl">
                    {active.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                    {active.points.map((point, i) => (
                      <motion.div
                        key={point}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.07, duration: 0.5, ease: EASE }}
                        className="flex items-start gap-3 border-t border-white/[0.06] pt-4"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rotate-45 bg-gradient-to-br from-white to-silver-500 flex-shrink-0" />
                        <span className="text-silver-300 text-sm leading-relaxed">{point}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

