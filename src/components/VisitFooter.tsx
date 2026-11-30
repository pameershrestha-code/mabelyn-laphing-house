import {
  ArrowUp,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Phone,
} from 'lucide-react'
import { BRAND } from '../data/menuData'

export function VisitFooter() {
  return (
    <footer
      id="visit"
      className="scroll-mt-16 bg-[#16110E] pb-24 pt-16 text-[#FAF6F0] sm:pt-20 md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow */}
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E69F38]">
              Visit Us in Lubhu
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#FAF6F0] sm:text-4xl">
              Find Our Courtyard
            </h2>
          </div>
          <p className="text-sm text-[#FAF6F0]/70">
            Near Mahalaxmi Campus • Easy access along NH15
          </p>
        </div>

        {/* Two-Column Dark Footer Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-white/12 bg-[#211915] shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:grid-cols-12">
          {/* Left Column: Interactive Embedded Google Map */}
          <div className="flex flex-col border-b border-white/10 lg:col-span-7 lg:border-b-0 lg:border-r">
            <div className="relative h-72 w-full bg-[#1B1410] sm:h-80 lg:h-full lg:min-h-[380px]">
              <iframe
                title="Mabelyn Laphing House Location Map — Mahalaxmi Campus, Lubhu, Lalitpur"
                src={BRAND.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1B1410] px-5 py-3.5">
              <span className="text-xs text-[#FAF6F0]/70">
                27.6409° N, 85.3796° E • Mahalaxmi Campus, Lubhu
              </span>
              <a
                href={BRAND.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E69F38] px-4 py-2 text-xs font-bold text-[#16110E] transition-colors hover:bg-[#F3BC66]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact, Hours & Route Callout */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                  {BRAND.name}
                </h3>
                <p className="mt-1 text-sm text-[#E69F38]">{BRAND.tagline}</p>
              </div>

              {/* Route Note Badge */}
              <div className="rounded-2xl border border-[#E69F38]/40 bg-[#E69F38]/12 p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E69F38] text-[#16110E]">
                    <Compass className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F3BC66]">
                      Hilltop Route Note
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF6F0]/92">
                      {BRAND.routeNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Info rows */}
              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C84B31]" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]/55">
                      Address
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-[#FAF6F0]/90">
                      {BRAND.fullAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C84B31]" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]/55">
                      Opening Hours
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#FAF6F0]/90">
                      {BRAND.hours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C84B31]" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0]/55">
                      Order & Inquiry Phone
                    </dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-2 text-base font-semibold tabular-nums">
                      <a
                        href={BRAND.primaryPhoneHref}
                        className="rounded-lg bg-white/8 px-3 py-1 text-[#FAF6F0] transition-colors hover:bg-[#C84B31]"
                      >
                        {BRAND.primaryPhone}
                      </a>
                      <span className="text-[#FAF6F0]/40">•</span>
                      <a
                        href={BRAND.secondaryPhoneHref}
                        className="rounded-lg bg-white/8 px-3 py-1 text-[#FAF6F0] transition-colors hover:bg-[#C84B31]"
                      >
                        {BRAND.secondaryPhone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="border-t border-white/10 pt-5">
              <a
                href={BRAND.primaryPhoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C84B31] px-5 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#B23F27]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BRAND.primaryPhone} Now</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF6F0]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Devisthan, Lubhu,
            Lalitpur, Nepal.
          </p>
          <a
            href="#tour"
            className="inline-flex items-center gap-1.5 font-medium text-[#FAF6F0]/75 transition-colors hover:text-[#E69F38]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
