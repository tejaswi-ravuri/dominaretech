'use client'

import { motion } from 'framer-motion'
import {
  Database,
  Users,
  Bot,
  UserCog,
  BarChart2,
  GitBranch,
  ArrowUpRight,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { containerVariants, fadeUpVariants, cardHover, viewportConfig, trackSpotlight } from '@/lib/motion'

interface Product {
  icon: LucideIcon
  name: string
  tagline: string
  description: string
  features: string[]
  color: string
  bgColor: string
}

const PRODUCTS: Product[] = [
  {
    icon: Database,
    name: 'ERP Platform',
    tagline: 'Enterprise Resource Planning',
    description: 'A fully integrated, modular ERP system built for complex multi-entity operations with real-time visibility across finance, operations, and supply chain.',
    features: [
      'Multi-entity and multi-currency support',
      'Real-time financial reporting and dashboards',
      'Module-based architecture for flexibility',
      'Open API for third-party integration',
    ],
    color: '#60a5fa',
    bgColor: 'rgba(96, 165, 250, 0.08)',
  },
  {
    icon: Users,
    name: 'CRM Suite',
    tagline: 'Customer Relationship Management',
    description: 'An intelligent CRM platform that gives your teams a 360° customer view and the automation tools to close deals faster and retain clients longer.',
    features: [
      '360° unified customer profiles',
      'AI-powered sales pipeline insights',
      'Automated email and campaign workflows',
      'Advanced analytics and forecasting',
    ],
    color: '#a78bfa',
    bgColor: 'rgba(167, 139, 250, 0.08)',
  },
  {
    icon: Bot,
    name: 'AI Assistants',
    tagline: 'Intelligent Workplace Agents',
    description: 'Conversational AI agents trained on your business data — handling queries, automating workflows, and surfacing insights across your organisation.',
    features: [
      'Custom NLP and domain fine-tuning',
      'Multi-channel deployment (web, Slack, Teams)',
      'Workflow orchestration and automation',
      'Audit logs and governance controls',
    ],
    color: '#34d399',
    bgColor: 'rgba(52, 211, 153, 0.08)',
  },
  {
    icon: UserCog,
    name: 'HRMS',
    tagline: 'Human Resource Management',
    description: 'A comprehensive HR platform covering the entire employee lifecycle — from onboarding to payroll, performance management, and offboarding.',
    features: [
      'Automated payroll engine with compliance',
      'Leave, attendance, and shift management',
      'Continuous performance review framework',
      'Employee self-service portal',
    ],
    color: '#fb923c',
    bgColor: 'rgba(251, 146, 60, 0.08)',
  },
  {
    icon: BarChart2,
    name: 'Analytics Dashboard',
    tagline: 'Business Intelligence Platform',
    description: 'Enterprise-grade BI that connects to every data source in your stack — delivering live dashboards, predictive models, and boardroom-ready reports.',
    features: [
      'Live data streaming from 50+ connectors',
      'Drag-and-drop custom dashboard builder',
      'Predictive analytics and trend modelling',
      'Scheduled reports and export suite',
    ],
    color: '#fbbf24',
    bgColor: 'rgba(251, 191, 36, 0.08)',
  },
  {
    icon: GitBranch,
    name: 'Workflow Automation',
    tagline: 'Process Orchestration Engine',
    description: 'A visual, no-code workflow builder that lets your teams automate complex business processes without engineering dependencies.',
    features: [
      'Visual drag-and-drop process builder',
      'Trigger, condition, and action logic',
      'Cross-system integration hub',
      'Full audit trail and version control',
    ],
    color: '#ec4899',
    bgColor: 'rgba(236, 72, 153, 0.08)',
  },
]

export default function ProductsSection() {
  return (
    <section id="products" className="section-padding bg-ink-2 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(70,85,214,0.1), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Our Platforms"
          title={<>Purpose-built <em>enterprise</em> platforms</>}
          subtitle="Integrated products designed to work together or independently — adopt what you need, when you need it."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="no-scrollbar flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-2 md:pb-0"
        >
          {PRODUCTS.map((product, i) => (
            <motion.div
              key={product.name}
              variants={fadeUpVariants}
              whileHover={cardHover}
              onMouseMove={trackSpotlight}
              className="card-lux p-6 sm:p-8 group flex flex-col flex-shrink-0 w-[85%] sm:w-[60%] md:w-auto snap-center"
            >
              <div className="flex items-center justify-between mb-6 sm:mb-10">
                <div className="icon-metal w-12 h-12 transition-transform duration-700 group-hover:rotate-[8deg]">
                  <product.icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="font-display italic text-2xl text-silver-700 group-hover:text-silver-400 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <p className="text-[0.65rem] uppercase tracking-[0.25em] text-silver-500 mb-3">{product.tagline}</p>
              <h3 className="font-display text-3xl text-silver-50 mb-4">{product.name}</h3>
              <p className="text-silver-400 text-sm leading-relaxed mb-8">{product.description}</p>

              <ul className="space-y-3 flex-1">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-[0.45rem] w-1 h-1 rotate-45 bg-silver-300 flex-shrink-0" />
                    <span className="text-silver-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <p className="md:hidden mt-5 flex items-center justify-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-silver-500">
          Swipe to explore
          <ArrowUpRight className="w-3.5 h-3.5 rotate-45" />
        </p>
      </div>
    </section>
  )
}
