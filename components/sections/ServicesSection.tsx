'use client'

import { motion } from 'framer-motion'
import {
  Code2,
  Boxes,
  HeartPulse,
  Scissors,
  Pill,
  Server,
  MonitorPlay,
  ArrowUpRight,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { openDemo } from '@/components/ui/DemoRequest'
import { containerVariants, fadeUpVariants, viewportConfig, trackSpotlight, scrollToId } from '@/lib/motion'

interface Service {
  icon: LucideIcon
  title: string
  kind: 'Service' | 'Product'
  description: string
  /** Bento grid placement on large screens */
  span: string
}

const SERVICES: Service[] = [
  {
    icon: Code2,
    title: 'Custom Applications',
    kind: 'Service',
    description: 'Tailor-made web and mobile applications built around your workflows — designed for performance, security, and long-term scalability.',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    icon: Boxes,
    title: 'Hive ERP',
    kind: 'Product',
    description: 'A complete ERP suite unifying finance, inventory, procurement, sales, and HR — giving you real-time visibility across your entire business.',
    span: '',
  },
  {
    icon: HeartPulse,
    title: 'Hive HMS',
    kind: 'Product',
    description: 'End-to-end hospital management covering patient registration, OPD/IPD, billing, labs, and pharmacy — built for clinics and multi-specialty hospitals.',
    span: '',
  },
  {
    icon: Scissors,
    title: 'Salon Management',
    kind: 'Product',
    description: 'Appointments, staff scheduling, billing, memberships, and customer loyalty — everything a modern salon or spa needs in one place.',
    span: '',
  },
  {
    icon: Pill,
    title: 'Hive Pharmacy',
    kind: 'Product',
    description: 'Smart pharmacy management with batch and expiry tracking, GST-ready billing, stock alerts, and supplier management.',
    span: '',
  },
  {
    icon: Server,
    title: 'Dominare Infra Services',
    kind: 'Service',
    description: 'Managed IT services — infrastructure setup, monitoring, cloud, networking, and support that keep your operations running without interruption.',
    span: 'lg:col-span-2',
  },
  {
    icon: MonitorPlay,
    title: 'Vision Digital Boards',
    kind: 'Product',
    description: 'Interactive digital display boards for classrooms, boardrooms, and retail — with remote content management and smart collaboration tools.',
    span: 'lg:col-span-2',
  },
]

/** Decorative code-window for the featured tile */
function CodeArt() {
  const lines = [
    ['const', ' app = ', 'dominare', '.build({'],
    ['  ', 'workflows', ': yours,'],
    ['  ', 'scale', ': ', '"enterprise"', ','],
    ['  ', 'secure', ': ', 'true'],
    ['})'],
  ]
  return (
    <div className="relative mt-10 rounded-2xl border border-white/10 bg-[#07090d]/80 overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/5" />
      </div>
      <pre className="px-5 py-5 text-[0.8rem] leading-7 font-mono text-silver-500 overflow-hidden">
        {lines.map((parts, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
          >
            <span className="text-silver-700 mr-4 select-none">{i + 1}</span>
            {parts.map((p, j) => (
              <span key={j} className={j % 2 === 1 ? 'text-silver-200' : ''}>
                {p}
              </span>
            ))}
            {i === lines.length - 1 && (
              <span className="inline-block w-2 h-4 ml-1 align-middle bg-silver-300" style={{ animation: 'dotPulse 1s steps(2) infinite' }} />
            )}
          </motion.div>
        ))}
      </pre>
    </div>
  )
}

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-ink-2 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="What We Do"
          title={<>Products &amp; services, <em>built to scale</em></>}
          subtitle="From custom applications to ready-to-deploy business platforms — every solution we build is engineered for performance, security, and long-term value."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(250px,auto)] gap-4"
        >
          {SERVICES.map((service, i) => {
            const featured = i === 0
            return (
              <motion.button
                key={service.title}
                type="button"
                variants={fadeUpVariants}
                onMouseMove={trackSpotlight}
                onClick={() => (service.kind === 'Product' ? openDemo(service.title) : scrollToId('#contact'))}
                className={`card-lux group text-left p-6 sm:p-7 lg:p-8 flex flex-col ${service.span} ${featured ? 'border-conic sm:col-span-2' : ''}`}
              >
                <div className="flex items-start justify-between mb-6 sm:mb-8">
                  <div className={`icon-metal ${featured ? 'w-14 h-14' : 'w-11 h-11'}`}>
                    <service.icon className={featured ? 'w-6 h-6' : 'w-5 h-5'} strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[0.6rem] uppercase tracking-[0.25em] text-silver-500 border border-white/10 rounded-full px-2.5 py-1">
                      {service.kind}
                    </span>
                    <span className="font-display italic text-2xl text-silver-700 group-hover:text-silver-400 transition-colors duration-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <h3
                  className={`text-silver-50 font-semibold tracking-tight mb-3 ${
                    featured ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl'
                  }`}
                >
                  {service.title}
                </h3>
                <p className={`text-silver-400 leading-relaxed ${featured ? 'text-base max-w-md' : 'text-sm'}`}>
                  {service.description}
                </p>

                {featured && (
                  <div className="hidden sm:block">
                    <CodeArt />
                  </div>
                )}

                <div className="mt-auto pt-6 sm:pt-8 flex items-center gap-2 text-sm text-silver-300 group-hover:text-white transition-colors">
                  <span className="link-draw">
                    {service.kind === 'Product' ? 'Request a demo' : 'Discuss your project'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
