import Link from "next/link";
import { Users, HeartHandshake, ShieldCheck, MapPin, ArrowRight } from "lucide-react";

export function FarmerNetworkSection() {
  return (
    <section className="bg-ivory-50 py-16 sm:py-20 lg:py-24 border-b border-beige-200">
      <div className="section-shell">
        <div className="rounded-3xl border border-beige-300 bg-white p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            
            {/* Left Column: Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-800">
                <Users className="h-3.5 w-3.5 text-gold-600" />
                <span>Grassroots Partnership · Bihar Agricultural Belts</span>
              </div>

              <h2 className="mt-4 font-serif text-[30px] sm:text-[38px] lg:text-[44px] font-bold text-charcoal-900 leading-tight">
                Growing Together
              </h2>
              <span className="ornament-line mt-3 block" aria-hidden="true" />

              <p className="mt-4 text-[16px] sm:text-[17.5px] leading-relaxed text-charcoal-800 font-normal">
                Working with farming communities and sourcing partners across Bihar to bring authentic makhana from its place of origin.
              </p>

              {/* 4 Authentic Statistics from Avrelle Agro Presentation */}
              <div className="mt-8 grid grid-cols-2 gap-4 text-center sm:text-left">
                <div className="rounded-2xl border border-beige-200 bg-ivory-50 p-4">
                  <span className="font-serif text-[26px] sm:text-[32px] font-bold text-charcoal-900 block">
                    11,000+
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-700 block mt-0.5">
                    Farmers Empowered
                  </span>
                  <p className="text-[12px] text-muted-grey mt-1">
                    Direct partnerships across Purnea, Darbhanga &amp; Madhubani.
                  </p>
                </div>

                <div className="rounded-2xl border border-beige-200 bg-ivory-50 p-4">
                  <span className="font-serif text-[26px] sm:text-[32px] font-bold text-charcoal-900 block">
                    7 FPCs
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-700 block mt-0.5">
                    Producer Companies
                  </span>
                  <p className="text-[12px] text-muted-grey mt-1">
                    Direct procurement eliminating multi-layered intermediaries.
                  </p>
                </div>

                <div className="rounded-2xl border border-beige-200 bg-ivory-50 p-4">
                  <span className="font-serif text-[26px] sm:text-[32px] font-bold text-charcoal-900 block">
                    70%
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-700 block mt-0.5">
                    Women Workforce
                  </span>
                  <p className="text-[12px] text-muted-grey mt-1">
                    Women-led collection, traditional grading &amp; sorting centers.
                  </p>
                </div>

                <div className="rounded-2xl border border-beige-200 bg-ivory-50 p-4">
                  <span className="font-serif text-[26px] sm:text-[32px] font-bold text-charcoal-900 block">
                    Fair &amp; Prompt
                  </span>
                  <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-700 block mt-0.5">
                    Digital Settlement
                  </span>
                  <p className="text-[12px] text-muted-grey mt-1">
                    Calibrated digital weighment and transparent grower payments.
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8">
                <Link
                  href="/farmer-network"
                  className="btn-gold inline-flex items-center gap-2 !py-3.5 !px-7 !text-[13px] shadow-sm hover:shadow"
                >
                  <span>Meet Our Network</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Visual Feature Card */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-beige-300 bg-ivory-100 p-2 sm:p-3 shadow-md">
                <div className="overflow-hidden rounded-xl bg-ivory-200 aspect-[4/3] relative">
                  <img
                    src="/brand/makhana_hero_new.png"
                    alt="Authentic Bihar makhana wetland farming community"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-xs px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider">
                      <MapPin className="h-3 w-3 text-gold-300" />
                      North Bihar Wetland Clusters
                    </span>
                    <p className="mt-1 font-serif text-[16px] font-bold">
                      Sustaining livelihoods &amp; wetland ecosystems
                    </p>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
                  <div className="flex items-center gap-2 rounded-lg bg-white p-2.5 border border-beige-200">
                    <HeartHandshake className="h-4 w-4 text-gold-600 shrink-0" />
                    <span className="font-medium text-charcoal-800">Direct Farmer Remuneration</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-white p-2.5 border border-beige-200">
                    <ShieldCheck className="h-4 w-4 text-gold-600 shrink-0" />
                    <span className="font-medium text-charcoal-800">100% Traceable Harvest</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

