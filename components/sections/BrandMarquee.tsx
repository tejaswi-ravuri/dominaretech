import Marquee from '@/components/ui/Marquee'

const ITEMS = [
  'Custom Applications',
  'Hive ERP',
  'Hive HMS',
  'Salon Management',
  'Hive Pharmacy',
  'Dominare Infra Services',
  'Vision Digital Boards',
]

/** Editorial band of offerings in large serif italics — separates hero from content. */
export default function BrandMarquee() {
  return (
    <section aria-label="Our offerings" className="relative py-10 border-y border-white/[0.06] bg-ink-2">
      <Marquee duration={45}>
        {ITEMS.map((item) => (
          <span key={item} className="flex items-center">
            <span className="font-display italic text-4xl md:text-6xl text-silver px-8 md:px-12 whitespace-nowrap leading-tight">
              {item}
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" className="text-silver-500 flex-shrink-0" aria-hidden="true">
              <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </Marquee>
    </section>
  )
}
