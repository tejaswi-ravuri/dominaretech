'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'
import Marquee from '@/components/ui/Marquee'
import { containerVariants, fadeUpVariants, viewportConfig, trackSpotlight } from '@/lib/motion'

interface Client {
  name: string
  /** Path under /public, e.g. '/clients/acme.png'. Leave undefined to show the name as a placeholder. */
  logo?: string
}

// Add new clients here; logo files live in public/clients/
const CLIENTS: Client[] = [
  { name: 'Krishnaveni Talent School', logo: '/clients/krishnaveni-talent-school.jpg' },
  { name: 'The Masterminds School', logo: '/clients/the-masterminds-school.webp' },
  { name: 'Oakley International School', logo: '/clients/oakley-international-school.png' },
  { name: 'GMR International School', logo: '/clients/gmr-international-school.png' },
  { name: "St. Martin's High School", logo: '/clients/st-martins-high-school.png' },
  { name: 'Alsarah Group', logo: '/clients/alsarah-group.png' },
]

/** Logo plaque + name. Shared by the phone marquee and the tablet/desktop grid. */
function ClientCardContent({ client }: { client: Client }) {
  return (
    <>
      {client.logo ? (
        <div className="relative h-16 sm:h-24 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center px-4 py-3 sm:px-7 sm:py-4 overflow-hidden shadow-[inset_0_1px_0_#fff,inset_0_-1px_0_rgba(0,0,0,0.08)]">
          {/* light sweep on hover */}
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/70 to-transparent z-10 pointer-events-none" />
          <Image
            src={client.logo}
            alt={client.name}
            width={200}
            height={80}
            className="h-auto w-auto max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <div className="h-16 sm:h-24 flex items-center justify-center text-center text-sm sm:text-base text-silver-400 font-medium px-2">
          {client.name}
        </div>
      )}
      <div className="flex items-center justify-between gap-2 px-1.5 sm:px-2 pt-2.5 sm:pt-3 pb-1">
        <span className="text-[0.7rem] leading-snug sm:text-sm text-silver-200 truncate sm:whitespace-normal sm:overflow-visible">{client.name}</span>
        <span className="hidden sm:block w-1.5 h-1.5 flex-shrink-0 rotate-45 bg-silver-500 group-hover:bg-white transition-colors" />
      </div>
    </>
  )
}

export default function ClientsSection() {
  return (
    <section id="clients" className="section-padding bg-ink-2 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 100%, rgba(220,225,235,0.06), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Our Clients"
          title={<>Trusted by <em>growing</em> institutions</>}
          subtitle="Schools and organisations across India, Sri Lanka, Dubai and the UK rely on Dominare to run their operations."
        />

        {/* Phones: continuously scrolling logo strip (pauses while touched) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.8 }}
          className="sm:hidden -mx-6"
        >
          <Marquee duration={22}>
            {CLIENTS.map((client) => (
              <div key={client.name} className="card-lux group w-48 mx-1.5 p-1.5 !rounded-2xl">
                <ClientCardContent client={client} />
              </div>
            ))}
          </Marquee>
        </motion.div>

        {/* Tablet & desktop: centred grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="hidden sm:flex flex-wrap justify-center gap-5"
        >
          {CLIENTS.map((client) => (
            <motion.div
              key={client.name}
              variants={fadeUpVariants}
              onMouseMove={trackSpotlight}
              className="card-lux group sm:w-[calc(50%-0.625rem)] md:w-[calc(33.333%-0.834rem)] lg:w-[calc(25%-0.9375rem)] p-2.5 !rounded-3xl"
            >
              <ClientCardContent client={client} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
