'use client'

import { motion } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'
import Marquee from '@/components/ui/Marquee'
import { containerVariants, fadeUpVariants, viewportConfig } from '@/lib/motion'

interface Tech {
  name: string
  color: string
  category: string
  abbr: string
}

const TECH_STACK: Tech[] = [
  { name: 'React', color: '#61DAFB', category: 'Frontend', abbr: 'Re' },
  { name: 'Next.js', color: '#ffffff', category: 'Frontend', abbr: 'N' },
  { name: 'TypeScript', color: '#3178C6', category: 'Frontend', abbr: 'TS' },
  { name: 'Node.js', color: '#68A063', category: 'Backend', abbr: 'No' },
  { name: 'Python', color: '#FFD43B', category: 'Backend', abbr: 'Py' },
  { name: 'Java', color: '#F89820', category: 'Backend', abbr: 'Jv' },
  { name: 'Azure', color: '#0078D4', category: 'Cloud', abbr: 'Az' },
  { name: 'AWS', color: '#FF9900', category: 'Cloud', abbr: 'AW' },
  { name: 'Docker', color: '#2496ED', category: 'DevOps', abbr: 'Do' },
  { name: 'Kubernetes', color: '#326CE5', category: 'DevOps', abbr: 'K8' },
  { name: 'TensorFlow', color: '#FF6F00', category: 'AI/ML', abbr: 'TF' },
  { name: 'OpenAI', color: '#10A37F', category: 'AI/ML', abbr: 'OA' },
  { name: 'MongoDB', color: '#47A248', category: 'Database', abbr: 'Mg' },
  { name: 'PostgreSQL', color: '#336791', category: 'Database', abbr: 'PG' },
  { name: 'Redis', color: '#DC382D', category: 'Database', abbr: 'Rd' },
  { name: 'Terraform', color: '#7B42BC', category: 'DevOps', abbr: 'Tf' },
]

function TechChip({ tech }: { tech: Tech }) {
  return (
    <div className="group mx-2 flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-white/[0.01] pl-2 pr-5 py-2 hover:border-white/20 transition-colors duration-300">
      <span className="icon-metal w-10 h-10 !rounded-xl text-[0.7rem] font-bold tracking-tight text-silver-100">
        {tech.abbr}
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-medium text-silver-100 whitespace-nowrap">{tech.name}</span>
        <span className="text-[0.6rem] uppercase tracking-[0.2em] text-silver-600">{tech.category}</span>
      </span>
      <span
        className="ml-1 w-1.5 h-1.5 rounded-full opacity-40 group-hover:opacity-100 transition-opacity"
        style={{ background: tech.color, boxShadow: `0 0 10px ${tech.color}` }}
      />
    </div>
  )
}

const STATS = [
  { value: '16+', label: 'Core Technologies' },
  { value: '50+', label: 'Integrations Supported' },
  { value: '100%', label: 'Cloud-Native Capable' },
  { value: '24/7', label: 'Platform Monitoring' },
]

export default function TechStackSection() {
  const half = Math.ceil(TECH_STACK.length / 2)
  const rowA = TECH_STACK.slice(0, half)
  const rowB = TECH_STACK.slice(half)

  return (
    <section id="tech-stack" className="section-padding bg-ink relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Innovation Stack"
          title={<>Technology we <em>master</em></>}
          subtitle="Our engineers are certified and battle-tested across the technologies that power modern enterprises — from cloud-native infrastructure to AI at production scale."
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportConfig}
        transition={{ duration: 1 }}
        className="space-y-4"
      >
        <Marquee duration={45}>
          {rowA.map((t) => (
            <TechChip key={t.name} tech={t} />
          ))}
        </Marquee>
        <Marquee duration={50} reverse>
          {rowB.map((t) => (
            <TechChip key={t.name} tech={t} />
          ))}
        </Marquee>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 border-y border-white/[0.08]"
        >
          {STATS.map(({ value, label }, i) => (
            <motion.div
              key={label}
              variants={fadeUpVariants}
              className={`py-10 text-center ${i > 0 ? 'md:border-l' : ''} ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t md:border-t-0' : ''} border-white/[0.08]`}
            >
              <div className="text-silver font-semibold tracking-[-0.04em] text-4xl md:text-5xl mb-2">{value}</div>
              <div className="text-silver-500 text-xs uppercase tracking-[0.2em]">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
