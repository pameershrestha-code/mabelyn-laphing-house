import { motion } from 'framer-motion'
import { CalendarDays, PhoneCall, Users, UtensilsCrossed } from 'lucide-react'
import { BRAND } from '../data/menuData'

export function SeminarHallBanner() {
  return (
    <section
      id="seminar-hall"
      className="scroll-mt-16 bg-[#FAF6F0] pb-20 pt-4 text-[#1E1713] sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-[#C84B31]/25 bg-gradient-to-br from-[#2B1B14] via-[#211510] to-[#16110E] text-[#FAF6F0] shadow-[0_20px_54px_rgba(22,17,14,0.22)]"
        >
          {/* Subtle courtyard ambiance thumbnail on right for desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 lg:block"
          >
            <img
              src="/images/04-courtyard.jpg"
              alt=""
              className="h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#211510] via-[#211510]/80 to-transparent" />
          </div>

          {/* Warm accent glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#C84B31]/20 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E69F38]/40 bg-[#E69F38]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3BC66]">
                <Users className="h-3.5 w-3.5" />
                <span>Custom Orders & Seminar Hall</span>
              </span>

              <h2 className="font-display mt-4 text-3xl font-semibold leading-tight tracking-tight text-[#FAF6F0] sm:text-4xl">
                Hosting a Gathering or Need Custom Orders?
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF6F0]/85 sm:text-lg">
                Custom khaja, khana, and nasta sets prepared to order—plus a
                well-equipped Seminar Hall available for meetings, family
                gatherings, and group events.
              </p>

              {/* Authentic Nepali Subtitle */}
              <p
                lang="ne"
                className="font-devanagari mt-4 border-l-2 border-[#E69F38] pl-4 text-sm leading-relaxed text-[#F3BC66]/95 sm:text-base"
              >
                यहाँ अर्डर अनुसार खाजा, खाना, नास्ता तयार गरिनुका साथै सेमिनार
                हलको समेत राम्रो व्यवस्था रहेको छ।
              </p>

              {/* Highlights */}
              <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-medium text-[#FAF6F0]/85">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#E69F38]" />
                  Custom Khaja, Khana & Nasta Sets
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-[#E69F38]" />
                  Meetings, Family & Group Events
                </span>
              </div>
            </div>

            {/* Direct CTA Column */}
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <a
                href={BRAND.primaryPhoneHref}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C84B31] px-6 py-4 text-sm font-semibold text-[#FAF6F0] shadow-[0_10px_28px_rgba(200,75,49,0.45)] transition-all hover:bg-[#B23F27] active:scale-[0.98] sm:w-auto sm:text-base"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Book / Inquire by Phone</span>
              </a>

              <p className="text-center text-xs text-[#FAF6F0]/70 lg:text-right">
                Call{' '}
                <a
                  href={BRAND.primaryPhoneHref}
                  className="font-semibold text-[#F3BC66] underline-offset-4 hover:underline"
                >
                  {BRAND.primaryPhone}
                </a>{' '}
                or{' '}
                <a
                  href={BRAND.secondaryPhoneHref}
                  className="font-semibold text-[#F3BC66] underline-offset-4 hover:underline"
                >
                  {BRAND.secondaryPhone}
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
