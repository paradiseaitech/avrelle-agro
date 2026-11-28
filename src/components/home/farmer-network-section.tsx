import Link from "next/link";
import { Users, HeartHandshake, ShieldCheck, MapPin, ArrowRight, Sprout, Building2, Globe2 } from "lucide-react";

const SOURCING_HIGHLIGHTS = [
  {
    title: "Own Integrated Farming",
    desc: "Direct farming operations anchoring production and best-practice cultivation.",
    icon: Sprout,
  },
  {
    title: "7 FPC Network",
    desc: "Collaborative coordination with seven Farmer Producer Companies across Bihar.",
    icon: Building2,
  },
  {
    title: "Coverage Across 7 Districts",
    desc: "Grassroots presence spanning all major Makhana-producing belts.",
    icon: MapPin,
  },
  {
    title: "Direct Raw Material Procurement",
    desc: "Transparent intake of raw Guria seeds directly from local producers.",
    icon: HeartHandshake,
  },
  {
    title: "Bihar-Origin Makhana",
    desc: "Preserving authentic regional terroir and close connection with origin.",
    icon: Globe2,
  },
];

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
                <span>Integrated Sourcing &middot; 7-District Producer Network</span>
              </div>

              <h2 className="mt-4 font-serif text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-charcoal-900 leading-tight">
                Integrated Farming &amp; Direct Farmer Sourcing
              </h2>
              <span className="ornament-line mt-3 block" aria-hidden="true" />

              <p className="mt-4 text-[15.5px] sm:text-[17px] leading-relaxed text-charcoal-800 font-normal">
                Avrelle&apos;s raw material procurement is built on an integrated farming model, supported by its own farming operations and a network of seven Farmer Producer Companies (FPCs) spread across all seven Makhana-producing districts of Bihar.
              </p>

              <p className="mt-3 text-[14px] sm:text-[15px] leading-relaxed text-muted-grey font-normal">
                Through this sourcing network, we connect directly with farming communities and local producers to strengthen raw material procurement, improve supply-chain coordination and maintain a closer connection with Makhana&apos;s place of origin.
              </p>

              {/* Sourcing Highlights Infographic */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                {SOURCING_HIGHLIGHTS.slice(0, 4).map((h) => {
                  const Icon = h.icon;
                  return (
                    <div key={h.title} className="rounded-xl border border-beige-200 bg-ivory-50/70 p-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold-100 text-gold-800 shrink-0">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-[13px] font-serif font-bold text-charcoal-900">
                          {h.title}
                        </span>
                      </div>
                      <p className="text-[12px] text-muted-grey mt-1.5 leading-snug">
                        {h.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* 5th Highlight as full width strip */}
              <div className="mt-3 rounded-xl border border-gold-300/40 bg-gold-50/50 p-3 flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold-500 text-white shrink-0">
                  <Globe2 className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[12.5px] font-serif font-bold text-charcoal-900 block">
                    Bihar-Origin Makhana
                  </span>
                  <p className="text-[11.5px] text-muted-grey">
                    Direct raw material procurement from Bihar&apos;s authentic wetland growing belts.
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8">
                <Link
                  href="/farmer-network"
                  className="btn-gold inline-flex items-center gap-2 !py-3.5 !px-7 !text-[13px] shadow-sm hover:shadow"
                >
                  <span>Meet Our Network &amp; FPC Model</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Visual Feature Card */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl border border-beige-300 bg-ivory-100 p-2 sm:p-3 shadow-md">
                <div className="overflow-hidden rounded-xl bg-ivory-200 aspect-[4/3] relative">
                  <img
                    src="/brand/growing_together.jpg"
                    alt="Authentic Bihar makhana wetland farming community"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-xs px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-wider">
                      <MapPin className="h-3 w-3 text-gold-300" />
                      7 Makhana-Producing Districts
                    </span>
                    <p className="mt-1 font-serif text-[16px] font-bold">
                      Integrated Farming &middot; 7 FPC Coordination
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
                    <span className="font-medium text-charcoal-800">Direct Producer Coordination</span>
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
