import { motion } from 'framer-motion'
import { ArrowUpRight, Flame, Sparkles } from 'lucide-react'
import {
  BRAND,
  SIGNATURE_CARDS,
  VALUE_COMBOS,
  type MenuTabId,
} from '../data/menuData'

interface SignatureHighlightsProps {
  onSelectCategory: (tabId: MenuTabId) => void
}

export function SignatureHighlights({
  onSelectCategory,
}: SignatureHighlightsProps) {
  return (
    <section
      id="signatures"
      className="warm-grain relative bg-[#FAF6F0] py-20 text-[#1E1713] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C84B31]">
              <Flame className="h-3.5 w-3.5" />
              <span>House Favorites</span>
            </p>
            <h2 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#1E1713] sm:text-4xl lg:text-5xl">
              {BRAND.tagline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#65574E] sm:text-base">
            Every bowl is crafted fresh in our Devisthan kitchen. Tap any dish
            below to jump straight to its full menu section.
          </p>
        </div>

        {/* 6-Card Editorial Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_CARDS.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => onSelectCategory(card.targetTab)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E6DDD1] bg-[#FFFDF9] text-left shadow-[0_2px_14px_rgba(30,23,19,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C84B31]/40 hover:shadow-[0_14px_34px_rgba(30,23,19,0.11)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B31]"
            >
              {/* Photo Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#211915]">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16110E]/60 via-transparent to-transparent" />

                {/* Top tag */}
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#16110E]/75 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FAF6F0] backdrop-blur-sm">
                  {card.tag}
                </span>

                {/* Bottom price pill */}
                <span className="absolute bottom-3.5 left-3.5 rounded-full bg-[#FAF6F0]/95 px-3 py-1 text-xs font-bold tabular-nums text-[#C84B31] shadow-sm">
                  {card.startingPrice}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-[#1E1713] transition-colors group-hover:text-[#C84B31]">
                      {card.title}
                    </h3>
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2EAE0] text-[#65574E] transition-all group-hover:bg-[#C84B31] group-hover:text-[#FAF6F0]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#65574E]">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 border-t border-[#EFE7DC] pt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#C84B31]">
                  <span>View in Full Menu</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Featured Dark-Amber Highlight Strip: Value Combo Offers */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="relative mt-14 overflow-hidden rounded-3xl border border-[#E69F38]/30 bg-gradient-to-br from-[#16110E] via-[#241913] to-[#342014] p-6 text-[#FAF6F0] shadow-[0_18px_50px_rgba(22,17,14,0.22)] sm:p-8 lg:p-10"
        >
          {/* Warm amber radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E69F38]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#C84B31]/15 blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-6 md:flex-row md:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E69F38]/40 bg-[#E69F38]/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3BC66]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Value Combo Offers</span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-[#FAF6F0] sm:text-3xl">
                  Courtyard Combos Made for Sharing
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onSelectCategory('momo-combos')}
                className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-[#E69F38]/40 bg-white/6 px-4 py-2 text-xs font-semibold text-[#F3BC66] transition-colors hover:bg-[#E69F38] hover:text-[#16110E]"
              >
                <span>See Momo & Combos Tab</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {VALUE_COMBOS.map((combo) => (
                <div
                  key={combo.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm transition-colors hover:border-[#E69F38]/45 hover:bg-white/[0.07]"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#C84B31]/25 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#F3BC66]">
                      {combo.badge}
                    </span>
                    <h4 className="font-display mt-3 text-lg font-semibold leading-snug text-[#FAF6F0]">
                      {combo.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FAF6F0]/70">
                      {combo.details}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-3.5">
                    <p className="text-sm font-bold tabular-nums text-[#E69F38] sm:text-base">
                      {combo.priceLabel}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
