import { useEffect, useState } from 'react'
import { MapPin, Phone, UtensilsCrossed } from 'lucide-react'
import { BRAND } from '../data/menuData'

const NAV_LINKS = [
  { label: 'Virtual Tour', href: '#tour' },
  { label: 'Signature Dishes', href: '#signatures' },
  { label: 'Full Menu', href: '#menu' },
  { label: 'Seminar Hall', href: '#seminar-hall' },
  { label: 'Visit Us', href: '#visit' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#16110E]/88 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.28)]'
            : 'bg-gradient-to-b from-[#16110E]/80 via-[#16110E]/40 to-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Wordmark */}
          <a
            href="#tour"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C84B31] text-xs font-bold tracking-wider text-[#FAF6F0] shadow-sm ring-1 ring-[#E69F38]/40 transition-transform duration-200 group-hover:scale-105">
              M
            </span>
            <div className="leading-tight">
              <span className="font-display block text-base font-semibold tracking-tight text-[#FAF6F0] sm:text-lg">
                {BRAND.name}
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#E69F38]/90 sm:block">
                Devisthan • Lubhu, Lalitpur
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-[#FAF6F0]/80 transition-colors hover:bg-white/10 hover:text-[#FAF6F0]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right CTAs */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={BRAND.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3.5 py-2 text-xs font-semibold text-[#FAF6F0] backdrop-blur-sm transition-all hover:border-[#E69F38]/60 hover:bg-white/15 sm:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 text-[#E69F38]" />
              <span>Directions</span>
            </a>

            <a
              href={BRAND.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C84B31] px-3.5 py-2 text-xs font-semibold text-[#FAF6F0] shadow-[0_4px_14px_rgba(200,75,49,0.4)] transition-all hover:bg-[#B23F27] active:scale-[0.98] sm:px-4 sm:text-sm"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call to Order</span>
            </a>
          </div>
        </nav>
      </header>

      {/* Compact Mobile Bottom Action Bar */}
      <div
        role="region"
        aria-label="Quick Mobile Actions"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/12 bg-[#16110E]/95 px-3 py-2 backdrop-blur-lg md:hidden"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href="#menu"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-white/8 py-2 text-[11px] font-semibold text-[#FAF6F0] transition-colors active:bg-white/15"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#E69F38]" />
            <span>Menu</span>
          </a>

          <a
            href={BRAND.primaryPhoneHref}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#C84B31] py-2 text-[11px] font-semibold text-[#FAF6F0] shadow-sm transition-colors active:bg-[#A93B24]"
          >
            <Phone className="h-4 w-4" />
            <span>Call</span>
          </a>

          <a
            href={BRAND.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-white/8 py-2 text-[11px] font-semibold text-[#FAF6F0] transition-colors active:bg-white/15"
          >
            <MapPin className="h-4 w-4 text-[#E69F38]" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </>
  )
}
