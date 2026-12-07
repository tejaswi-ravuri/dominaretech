'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, MonitorPlay, Users, X, CalendarCheck } from 'lucide-react'
import { WhatsAppIcon, whatsappUrl } from '@/components/ui/WhatsApp'
import { EASE } from '@/lib/motion'

/* ------------------------------------------------------------------ */
/* Opening the modal from anywhere: call openDemo('Hive ERP')          */
/* ------------------------------------------------------------------ */

const OPEN_EVENT = 'dominare:open-demo'

export const DEMO_PRODUCTS = [
  'Hive ERP',
  'Hive HMS',
  'Hive Pharmacy',
  'Salon Management',
  'Vision Digital Boards',
  'Custom Applications',
] as const

export function openDemo(product?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { product } }))
}

/* ------------------------------------------------------------------ */

const INDUSTRIES = ['Education', 'Healthcare', 'Pharmacy', 'Retail', 'Salon & Spa', 'Manufacturing', 'Other']
const TEAM_SIZES = ['1–10', '11–50', '51–200', '200+']
const COUNTRIES = ['India', 'Sri Lanka', 'UAE', 'United Kingdom', 'Other']
const TIME_SLOTS = ['Morning (9–12)', 'Afternoon (12–4)', 'Evening (4–8)']
const MODES = ['Online (video call)', 'In person']

const STEPS = ['Products', 'Organisation', 'Your details'] as const

interface DemoForm {
  products: string[]
  organisation: string
  industry: string
  teamSize: string
  country: string
  name: string
  phone: string
  email: string
  date: string
  slot: string
  mode: string
  notes: string
}

const INITIAL: DemoForm = {
  products: [],
  organisation: '',
  industry: '',
  teamSize: '',
  country: 'India',
  name: '',
  phone: '',
  email: '',
  date: '',
  slot: '',
  mode: MODES[0],
  notes: '',
}

const BENEFITS = [
  { icon: MonitorPlay, text: 'Live walkthrough tailored to your workflows' },
  { icon: Clock, text: '30 minutes, at a time that suits you' },
  { icon: Users, text: 'Q&A with a product specialist, not a script' },
  { icon: Check, text: 'No commitment and no credit card' },
]

function todayISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function formatDate(iso: string) {
  if (!iso) return ''
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

function buildMessage(f: DemoForm) {
  const when = [formatDate(f.date), f.slot].filter(Boolean).join(', ')
  return [
    '*Demo request from dominaretech.com*',
    '',
    `*Interested in:* ${f.products.join(', ')}`,
    '',
    `*Name:* ${f.name.trim()}`,
    `*Phone:* ${f.phone.trim()}`,
    ...(f.email.trim() ? [`*Email:* ${f.email.trim()}`] : []),
    `*Organisation:* ${f.organisation.trim()}`,
    `*Industry:* ${f.industry}`,
    `*Team size:* ${f.teamSize}`,
    `*Country:* ${f.country}`,
    '',
    `*Preferred time:* ${when || 'Flexible'}`,
    `*Demo mode:* ${f.mode}`,
    ...(f.notes.trim() ? ['', '*Notes:*', f.notes.trim()] : []),
  ].join('\n')
}

/* ------------------------------------------------------------------ */

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ${
        selected
          ? 'border-white/60 bg-white text-ink shadow-[0_8px_24px_-10px_rgba(220,225,235,0.6)]'
          : 'border-white/10 bg-white/[0.03] text-silver-300 hover:border-white/25 hover:text-white'
      }`}
    >
      {selected && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
      {children}
    </button>
  )
}

function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="block text-[0.65rem] uppercase tracking-[0.25em] text-silver-500 mb-2.5">
      {children}
    </label>
  )
}

export default function DemoRequestModal() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [form, setForm] = useState<DemoForm>(INITIAL)
  const [waLink, setWaLink] = useState('')
  const [error, setError] = useState('')
  const panelRef = useRef<HTMLDivElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  const reset = useCallback(() => {
    setStep(0)
    setDir(1)
    setForm(INITIAL)
    setWaLink('')
    setError('')
  }, [])

  // Listen for openDemo() calls
  useEffect(() => {
    const onOpen = (e: Event) => {
      const product = (e as CustomEvent<{ product?: string }>).detail?.product
      lastFocus.current = document.activeElement as HTMLElement
      reset()
      if (product) setForm((f) => ({ ...f, products: [product] }))
      setOpen(true)
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOpen)
  }, [reset])

  const close = useCallback(() => {
    setOpen(false)
    lastFocus.current?.focus?.()
  }, [])

  // Scroll lock + Escape
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    const t = setTimeout(() => panelRef.current?.focus(), 50)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      clearTimeout(t)
    }
  }, [open, close])

  const set = <K extends keyof DemoForm>(key: K, value: DemoForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setError('')
  }

  const toggleProduct = (p: string) =>
    set('products', form.products.includes(p) ? form.products.filter((x) => x !== p) : [...form.products, p])

  const validate = (s: number): string => {
    if (s === 0 && form.products.length === 0) return 'Pick at least one product to see.'
    if (s === 1) {
      if (!form.organisation.trim()) return 'Please enter your organisation name.'
      if (!form.industry) return 'Please choose your industry.'
      if (!form.teamSize) return 'Please choose your team size.'
    }
    if (s === 2) {
      if (!form.name.trim()) return 'Please enter your name.'
      if (form.phone.replace(/\D/g, '').length < 7) return 'Please enter a valid phone or WhatsApp number.'
      if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) return 'That email address doesn’t look right.'
    }
    return ''
  }

  const next = () => {
    const msg = validate(step)
    if (msg) return setError(msg)
    setDir(1)
    setStep((s) => s + 1)
  }

  const back = () => {
    setError('')
    setDir(-1)
    setStep((s) => s - 1)
  }

  // Delivery is via WhatsApp: the request is pre-typed in a chat to our number,
  // and the visitor presses send there. No backend involved.
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < STEPS.length - 1) return next()
    const msg = validate(2)
    if (msg) return setError(msg)
    const link = whatsappUrl(buildMessage(form))
    setWaLink(link)
    // Opened synchronously inside the submit gesture so popup blockers allow it.
    window.open(link, '_blank', 'noopener,noreferrer')
    setDir(1)
    setStep(STEPS.length)
  }

  const done = step === STEPS.length

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="demo-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:p-6"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={close} aria-hidden="true" />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-title"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative w-full max-w-5xl max-h-[92vh] sm:max-h-[88vh] overflow-hidden rounded-t-3xl sm:rounded-3xl border border-white/10 bg-[#0a0c11] shadow-[0_40px_120px_-30px_rgba(0,0,0,1)] grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] outline-none"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-silver-300 hover:text-white hover:border-white/30 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Side panel */}
            <aside className="hidden lg:flex flex-col justify-between p-10 border-r border-white/[0.06] relative overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{ background: 'radial-gradient(ellipse 80% 60% at 0% 0%, rgba(70,85,214,0.18), transparent 70%)' }}
              />
              <div className="relative">
                <p className="text-[0.65rem] uppercase tracking-[0.3em] text-silver-500 mb-4">Free live demo</p>
                <h2 className="text-silver-50 text-3xl font-semibold tracking-tight leading-tight">
                  See Dominare <span className="font-display italic font-normal text-silver-sheen">in action</span>
                </h2>
                <p className="mt-4 text-silver-400 text-sm leading-relaxed">
                  Tell us a little about your organisation and we&rsquo;ll set up a demo built around how you work.
                </p>
                <ul className="mt-8 space-y-4">
                  {BENEFITS.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-3.5">
                      <span className="icon-metal w-9 h-9 flex-shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.6} />
                      </span>
                      <span className="text-silver-200 text-sm">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="relative mt-10 pt-6 border-t border-white/[0.06] text-silver-500 text-xs leading-relaxed">
                Trusted by schools and organisations across India, Sri Lanka, Dubai and the UK.
              </p>
            </aside>

            {/* Form side */}
            <div className="flex flex-col min-h-0 overflow-y-auto">
              <div className="px-6 pt-7 sm:px-10 sm:pt-10">
                <h2 id="demo-title" className="lg:hidden text-silver-50 text-2xl font-semibold tracking-tight pr-12">
                  Request a <span className="font-display italic font-normal">live demo</span>
                </h2>
                <h3 className="hidden lg:block text-silver-50 text-xl font-semibold pr-12">Request a demo</h3>

                {/* Progress */}
                {!done && (
                  <div className="mt-6">
                    <div className="flex gap-2">
                      {STEPS.map((s, i) => (
                        <div key={s} className="flex-1 h-1 rounded-full bg-white/[0.08] overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-silver-300 to-white"
                            initial={false}
                            animate={{ width: i <= step ? '100%' : '0%' }}
                            transition={{ duration: 0.5, ease: EASE }}
                          />
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-xs text-silver-500">
                      Step {step + 1} of {STEPS.length} · <span className="text-silver-300">{STEPS[step]}</span>
                    </p>
                  </div>
                )}
              </div>

              <form onSubmit={submit} noValidate className="flex-1 flex flex-col px-6 pb-6 sm:px-10 sm:pb-10">
                <div className="flex-1 relative pt-6">
                  <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div
                      key={step}
                      custom={dir}
                      initial={{ opacity: 0, x: dir * 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: dir * -30 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      {step === 0 && (
                        <div>
                          <p className="text-silver-100 text-lg">What would you like to see?</p>
                          <p className="text-silver-500 text-sm mt-1 mb-6">Choose one or more.</p>
                          <div className="flex flex-wrap gap-2.5">
                            {DEMO_PRODUCTS.map((p) => (
                              <Chip key={p} selected={form.products.includes(p)} onClick={() => toggleProduct(p)}>
                                {p}
                              </Chip>
                            ))}
                          </div>
                        </div>
                      )}

                      {step === 1 && (
                        <div className="space-y-6">
                          <div>
                            <Label htmlFor="demo-org">Organisation name *</Label>
                            <input
                              id="demo-org"
                              className="form-input"
                              placeholder="School, hospital or company"
                              value={form.organisation}
                              onChange={(e) => set('organisation', e.target.value)}
                              autoComplete="organization"
                            />
                          </div>
                          <div>
                            <Label>Industry *</Label>
                            <div className="flex flex-wrap gap-2">
                              {INDUSTRIES.map((x) => (
                                <Chip key={x} selected={form.industry === x} onClick={() => set('industry', x)}>
                                  {x}
                                </Chip>
                              ))}
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                              <Label>Team size *</Label>
                              <div className="flex flex-wrap gap-2">
                                {TEAM_SIZES.map((x) => (
                                  <Chip key={x} selected={form.teamSize === x} onClick={() => set('teamSize', x)}>
                                    {x}
                                  </Chip>
                                ))}
                              </div>
                            </div>
                            <div>
                              <Label htmlFor="demo-country">Country</Label>
                              <select
                                id="demo-country"
                                className="form-input"
                                style={{ colorScheme: 'dark' }}
                                value={form.country}
                                onChange={(e) => set('country', e.target.value)}
                              >
                                {COUNTRIES.map((c) => (
                                  <option key={c} value={c}>
                                    {c}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <Label htmlFor="demo-name">Full name *</Label>
                              <input
                                id="demo-name"
                                className="form-input"
                                placeholder="Your name"
                                autoComplete="name"
                                value={form.name}
                                onChange={(e) => set('name', e.target.value)}
                              />
                            </div>
                            <div>
                              <Label htmlFor="demo-phone">Phone / WhatsApp *</Label>
                              <input
                                id="demo-phone"
                                type="tel"
                                className="form-input"
                                placeholder="+91 98765 43210"
                                autoComplete="tel"
                                value={form.phone}
                                onChange={(e) => set('phone', e.target.value)}
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="demo-email">Email</Label>
                            <input
                              id="demo-email"
                              type="email"
                              className="form-input"
                              placeholder="you@company.com"
                              autoComplete="email"
                              value={form.email}
                              onChange={(e) => set('email', e.target.value)}
                            />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <Label htmlFor="demo-date">Preferred date</Label>
                              <input
                                id="demo-date"
                                type="date"
                                min={todayISO()}
                                className="form-input"
                                style={{ colorScheme: 'dark' }}
                                value={form.date}
                                onChange={(e) => set('date', e.target.value)}
                              />
                            </div>
                            <div>
                              <Label htmlFor="demo-mode">Demo mode</Label>
                              <select
                                id="demo-mode"
                                className="form-input"
                                style={{ colorScheme: 'dark' }}
                                value={form.mode}
                                onChange={(e) => set('mode', e.target.value)}
                              >
                                {MODES.map((m) => (
                                  <option key={m} value={m}>
                                    {m}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <div>
                            <Label>Preferred time</Label>
                            <div className="flex flex-wrap gap-2">
                              {TIME_SLOTS.map((x) => (
                                <Chip key={x} selected={form.slot === x} onClick={() => set('slot', form.slot === x ? '' : x)}>
                                  {x}
                                </Chip>
                              ))}
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="demo-notes">Anything we should know?</Label>
                            <textarea
                              id="demo-notes"
                              rows={2}
                              className="form-input resize-none"
                              placeholder="Current software, number of branches, key problems…"
                              value={form.notes}
                              onChange={(e) => set('notes', e.target.value)}
                            />
                          </div>
                        </div>
                      )}

                      {done && (
                        <div className="flex flex-col items-center justify-center text-center gap-5 py-6 sm:py-10">
                          <div className="relative w-20 h-20 flex items-center justify-center">
                            <span className="absolute inset-0 rounded-full border border-white/30" style={{ animation: 'pulse-ring 2s ease-out infinite' }} />
                            <div className="icon-metal w-20 h-20 !rounded-full">
                              <CalendarCheck className="w-8 h-8" strokeWidth={1.5} />
                            </div>
                          </div>
                          <h3 className="font-display text-4xl text-silver-50">Almost there</h3>
                          <p className="text-silver-300 text-sm max-w-sm leading-relaxed">
                            Your demo request is ready in WhatsApp. Press <span className="text-white font-medium">Send</span> there
                            and our team will confirm a slot with you, usually within a few hours.
                          </p>
                          <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
                            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-silver !py-2.5 !px-6 !text-sm">
                              <WhatsAppIcon className="w-4 h-4" />
                              WhatsApp didn&rsquo;t open?
                            </a>
                            <button type="button" onClick={close} className="btn-ghost !py-2.5 !px-6 !text-sm">
                              Done
                            </button>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {!done && (
                  <>
                    <p role="alert" className="min-h-[1.25rem] mt-5 text-sm text-red-300/90">
                      {error}
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      {step > 0 ? (
                        <button type="button" onClick={back} className="btn-ghost !py-2.5 !px-5 !text-sm">
                          <ArrowLeft className="w-4 h-4" />
                          Back
                        </button>
                      ) : (
                        <span className="text-silver-600 text-xs hidden sm:block">Takes under a minute.</span>
                      )}
                      {step < STEPS.length - 1 ? (
                        <button type="submit" className="btn-silver group !py-2.5 !px-6 !text-sm ml-auto">
                          Continue
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </button>
                      ) : (
                        <button type="submit" className="btn-silver group !py-2.5 !px-6 !text-sm ml-auto">
                          <WhatsAppIcon className="w-4 h-4" />
                          Send request via WhatsApp
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
