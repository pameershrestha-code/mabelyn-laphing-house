import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown, ArrowRight, Clock, MapPin } from 'lucide-react'
import { BRAND, TOUR_STOPS, type TourStop } from '../data/menuData'

interface SceneImageProps {
  stop: TourStop
  index: number
  total: number
  scrollYProgress: MotionValue<number>
}

function SceneImage({ stop, index, total, scrollYProgress }: SceneImageProps) {
  // Divide [0, 1] evenly across N stops with zero-dip layered crossfade:
  // Each incoming layer dissolves 0 -> 1 over the opaque previous layer,
  // and only drops back to 0 once the next layer has fully covered it.
  const segment = 1 / total
  const start = index * segment
  const end = (index + 1) * segment
  const fade = segment * 0.28

  const opacityInput =
    index === 0
      ? [0, end + fade, Math.min(1, end + fade + 0.02)]
      : index === total - 1
        ? [Math.max(0, start - fade), start + fade, 1]
        : [
            Math.max(0, start - fade),
            start + fade,
            Math.min(0.98, end + fade),
            Math.min(1, end + fade + 0.02),
          ]

  const opacityOutput =
    index === 0
      ? [1, 1, 0]
      : index === total - 1
        ? [0, 1, 1]
        : [0, 1, 1, 0]

  const opacity = useTransform(scrollYProgress, opacityInput, opacityOutput)

  // Subtle Ken Burns zoom (1.0 -> 1.08) across each scene's visible scroll window
  const zoomStart = Math.max(0, start - fade)
  const zoomEnd = Math.min(1, end + fade)
  const scale = useTransform(scrollYProgress, [zoomStart, zoomEnd], [1.0, 1.08])

  return (
    <motion.div
      style={{ opacity, zIndex: index }}
      className="absolute inset-0 will-change-[opacity]"
      aria-hidden="true"
    >
      <motion.img
        src={stop.image}
        alt={stop.alt}
        style={{ scale, objectPosition: stop.objectPosition ?? 'center center' }}
        loading={index <= 1 ? 'eager' : 'lazy'}
        decoding={index === 0 ? 'sync' : 'async'}
        className="h-full w-full object-cover will-change-transform"
      />
    </motion.div>
  )
}

export function VirtualWalkthrough() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Continuous progress bar fill for the vertical step rail
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const raw = Math.floor(latest * TOUR_STOPS.length)
    const clamped = Math.min(TOUR_STOPS.length - 1, Math.max(0, raw))
    if (clamped !== activeIndex) {
      setActiveIndex(clamped)
    }
  })

  const scrollToStep = (index: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const sectionTop = window.scrollY + rect.top
    const scrollableDistance = el.offsetHeight - window.innerHeight
    const targetProgress =
      index === 0
        ? 0
        : (index + 0.35) / TOUR_STOPS.length
    const clampedProgress = Math.min(0.99, Math.max(0, targetProgress))
    window.scrollTo({
      top: sectionTop + scrollableDistance * clampedProgress,
      behavior: 'smooth',
    })
  }

  const activeStop = TOUR_STOPS[activeIndex]

  return (
    <section
      id="tour"
      ref={containerRef}
      aria-label="Virtual Courtyard Walkthrough"
      className="relative h-[400vh] bg-[#16110E] md:h-[520vh]"
    >
      {/* Sticky full-bleed viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#16110E]">
        {/* Stacked crossfading photographs */}
        {TOUR_STOPS.map((stop, idx) => (
          <SceneImage
            key={stop.step}
            stop={stop}
            index={idx}
            total={TOUR_STOPS.length}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Layered atmospheric scrim for crisp editorial legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-t from-[#16110E]/92 via-[#16110E]/38 to-[#16110E]/68"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[8] bg-gradient-to-r from-[#16110E]/72 via-[#16110E]/22 to-transparent"
        />

        {/* Foreground editorial copy container */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-24 pt-28 sm:px-8 md:pb-16 lg:px-12">
          <div className="max-w-2xl pr-14 sm:pr-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStop.step}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Step indicator pill */}
                <div className="mb-3.5 inline-flex items-center gap-2.5 rounded-full border border-[#E69F38]/35 bg-[#16110E]/65 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="font-mono text-xs font-semibold tracking-widest text-[#E69F38]">
                    STEP {activeStop.step} / 06
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#E69F38]/70" />
                  <span className="text-xs font-medium tracking-wide text-[#FAF6F0]/90">
                    {activeStop.label}
                  </span>
                </div>

                {/* Headline */}
                {activeStop.isHero ? (
                  <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#FAF6F0] drop-shadow-sm sm:text-5xl md:text-6xl">
                    {activeStop.headline}
                  </h1>
                ) : (
                  <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#FAF6F0] drop-shadow-sm sm:text-5xl md:text-6xl">
                    {activeStop.headline}
                  </h2>
                )}

                {/* Subtitle or narrative copy */}
                {activeStop.subtitle && (
                  <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-[#FAF6F0]/90 sm:text-base">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 shrink-0 text-[#E69F38]" />
                      {BRAND.shortLocation}
                    </span>
                    <span className="hidden text-[#E69F38]/60 sm:inline">•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 shrink-0 text-[#E69F38]" />
                      Open Daily 9:00 AM – 8:00 PM
                    </span>
                  </p>
                )}

                {activeStop.copy && (
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#FAF6F0]/88 sm:text-lg">
                    {activeStop.copy}
                  </p>
                )}

                {/* Hero CTAs on Step 01 */}
                {activeStop.isHero ? (
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToStep(1)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C84B31] px-5 py-3 text-sm font-semibold text-[#FAF6F0] shadow-[0_8px_24px_rgba(200,75,49,0.42)] transition-all hover:bg-[#B23F27] active:scale-[0.98]"
                    >
                      <span>Scroll to Walk Inside</span>
                      <ArrowDown className="h-4 w-4 animate-bounce" />
                    </button>
                    <a
                      href="#menu"
                      className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/30 bg-[#16110E]/55 px-5 py-3 text-sm font-semibold text-[#FAF6F0] backdrop-blur-md transition-all hover:border-[#E69F38]/70 hover:bg-[#16110E]/80"
                    >
                      <span>Jump to Menu</span>
                      <ArrowRight className="h-4 w-4 text-[#E69F38]" />
                    </a>
                  </div>
                ) : activeIndex === TOUR_STOPS.length - 1 ? (
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#signatures"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E69F38] px-5 py-2.5 text-sm font-semibold text-[#16110E] shadow-lg transition-all hover:bg-[#F3BC66]"
                    >
                      <span>Explore Signature Dishes</span>
                      <ArrowDown className="h-4 w-4" />
                    </a>
                    <a
                      href="#menu"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#16110E]/60 px-5 py-2.5 text-sm font-semibold text-[#FAF6F0] backdrop-blur-md transition-all hover:border-[#E69F38]/70"
                    >
                      <span>View Full Menu</span>
                    </a>
                  </div>
                ) : (
                  <div className="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#E69F38]/90">
                    <span>Keep scrolling to continue inside</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Sleek Vertical Progress Indicator (01–06) */}
        <aside
          aria-label="Walkthrough Steps"
          className="absolute right-3 top-1/2 z-20 flex -translate-y-1/2 flex-col items-end gap-2.5 sm:right-6 lg:right-10"
        >
          <div className="relative flex flex-col items-center gap-3 rounded-full border border-white/12 bg-[#16110E]/55 px-2 py-3.5 backdrop-blur-md sm:px-2.5">
            {/* Background progress track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 top-5 w-[2px] rounded-full bg-white/15"
            >
              <motion.div
                style={{ scaleY: railScaleY, transformOrigin: 'top' }}
                className="h-full w-full rounded-full bg-[#E69F38]"
              />
            </div>

            {TOUR_STOPS.map((stop, idx) => {
              const isActive = idx === activeIndex
              const isPassed = idx < activeIndex
              return (
                <button
                  key={stop.step}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={`Go to Step ${stop.step}: ${stop.headline}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="group relative z-10 flex cursor-pointer items-center justify-center focus:outline-none"
                >
                  {/* Hover/active tooltip label on desktop */}
                  <span
                    className={`pointer-events-none absolute right-8 hidden whitespace-nowrap rounded-md bg-[#16110E]/85 px-2 py-1 text-[11px] font-medium tracking-wide text-[#FAF6F0] backdrop-blur-sm transition-all md:block ${
                      isActive
                        ? 'translate-x-0 opacity-100'
                        : 'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  >
                    {stop.step} · {stop.label}
                  </span>

                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition-all duration-300 ${
                      isActive
                        ? 'scale-110 bg-[#E69F38] text-[#16110E] shadow-[0_0_16px_rgba(230,159,56,0.65)]'
                        : isPassed
                          ? 'bg-[#C84B31] text-[#FAF6F0]'
                          : 'bg-[#16110E]/90 text-[#FAF6F0]/65 ring-1 ring-white/25 group-hover:text-[#FAF6F0] group-hover:ring-[#E69F38]/60'
                    }`}
                  >
                    {stop.step}
                  </span>
                </button>
              )
            })}
          </div>
        </aside>

        {/* Persistent subtle "Skip Tour → Menu" pill button */}
        <a
          href="#menu"
          className="absolute right-4 top-20 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#16110E]/72 px-3.5 py-2 text-xs font-semibold text-[#FAF6F0]/90 shadow-lg backdrop-blur-md transition-all hover:border-[#E69F38]/70 hover:bg-[#16110E] hover:text-[#E69F38] md:bottom-8 md:right-8 md:top-auto"
        >
          <span>Skip Tour</span>
          <span aria-hidden="true" className="text-[#E69F38]">
            →
          </span>
          <span>Menu</span>
        </a>
      </div>
    </section>
  )
}
