import Link from "next/link";
import { 
  Sprout, 
  MapPin, 
  Flame, 
  Layers, 
  Thermometer, 
  Globe2, 
  ArrowRight,
  CheckCircle2,
  Cpu,
  Hand
} from "lucide-react";

interface Stage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Sprout;
  tag: string;
  phase: "Cultivation & Sourcing" | "Manual Primary Processing" | "Mechanical & Packaging" | "Market Distribution";
}

const STAGES: Stage[] = [
  {
    step: "01",
    title: "Integrated Farming",
    subtitle: "Cultivation Operations",
    description: "Makhana cultivation supported by Avrelle's integrated farming operations in Bihar's natural freshwater wetlands.",
    icon: Sprout,
    tag: "Own Farming",
    phase: "Cultivation & Sourcing",
  },
  {
    step: "02",
    title: "Raw Material Procurement",
    subtitle: "7-District Sourcing Network",
    description: "Raw Guria seeds sourced through our farming network and seven FPCs across the seven Makhana-producing districts of Bihar.",
    icon: MapPin,
    tag: "7 FPC Network",
    phase: "Cultivation & Sourcing",
  },
  {
    step: "03",
    title: "Traditional Processing",
    subtitle: "Manual Primary Operations",
    description: "Traditional manual operations including seed cleaning, grading, pre-heating, tempering, roasting and artisanal popping.",
    icon: Flame,
    tag: "Skilled Craft",
    phase: "Manual Primary Processing",
  },
  {
    step: "04",
    title: "Mechanical Processing",
    subtitle: "Cleaning & Precision Grading",
    description: "Mechanical cleaning, foreign-material removal, multi-stage grading, and colour sorting for consistent product standards.",
    icon: Layers,
    tag: "Colour Sorting",
    phase: "Mechanical & Packaging",
  },
  {
    step: "05",
    title: "Controlled Storage & Packaging",
    subtitle: "Cold Room & Food-Grade Packs",
    description: "Cold-room storage and hygienic packaging to protect product quality, moisture control, and careful handling.",
    icon: Thermometer,
    tag: "Cold Room",
    phase: "Mechanical & Packaging",
  },
  {
    step: "06",
    title: "Market Distribution",
    subtitle: "Retail, Bulk & Global Desks",
    description: "Carefully processed Makhana supplied to retail consumers, wholesale buyers, and commercial export markets.",
    icon: Globe2,
    tag: "Domestic & Global",
    phase: "Market Distribution",
  },
];

export function FarmToMarket() {
  return (
    <section id="farm-to-market" className="bg-ivory-100/60 py-16 sm:py-20 lg:py-24 border-b border-beige-200">
      <div className="section-shell">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-eyebrow">Integrated Sourcing &amp; Processing Journey</p>
          <h2 className="mt-2 font-serif text-[30px] sm:text-[38px] lg:text-[44px] font-bold text-charcoal-900 tracking-tight">
            From Farm to Market
          </h2>
          <span className="ornament-line mt-3 block mx-auto" aria-hidden="true" />
          <p className="mt-4 text-[15.5px] sm:text-[17px] leading-relaxed text-muted-grey max-w-2xl mx-auto">
            Rooted in Bihar&apos;s traditional Makhana-processing practices, our process combines skilled manual operations with modern mechanical cleaning, grading and quality-control methods to deliver carefully processed Makhana.
          </p>

          {/* Phase Distinction Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[12px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400 bg-gold-50 px-3 py-1 font-semibold text-gold-900">
              <Hand className="h-3.5 w-3.5 text-gold-600" />
              Phase 1: Traditional Manual Primary Processing
            </span>
            <span className="text-muted-grey">&rarr;</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sage-300 bg-sage-50 px-3 py-1 font-semibold text-sage-800">
              <Cpu className="h-3.5 w-3.5 text-sage-600" />
              Phase 2: Modern Mechanical Cleaning, Colour Sorting &amp; Cold Storage
            </span>
          </div>
        </div>

        {/* Desktop Horizontal Timeline / 6 Stages Grid */}
        <div className="relative mt-12 sm:mt-16">
          
          {/* Connecting track line on desktop */}
          <div 
            className="hidden xl:block absolute top-[42px] left-[6%] right-[6%] h-[2px] bg-gradient-to-r from-gold-300 via-sage-300 to-gold-400 z-0" 
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 relative z-10">
            {STAGES.map((s, idx) => {
              const Icon = s.icon;
              const isManualPhase = idx === 2;
              const isMechanicalPhase = idx === 3 || idx === 4;

              return (
                <div
                  key={s.step}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${
                    isManualPhase
                      ? "border-gold-300/80 bg-gradient-to-b from-gold-50/40 to-white"
                      : isMechanicalPhase
                      ? "border-sage-300/80 bg-gradient-to-b from-sage-50/30 to-white"
                      : "border-beige-300 bg-white"
                  }`}
                >
                  <div>
                    {/* Top Step Number Badge & Tag */}
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory-100 text-[12px] font-mono font-bold text-charcoal-900 border border-beige-200 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                        {s.step}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold border ${
                        isManualPhase
                          ? "bg-gold-50 text-gold-800 border-gold-200"
                          : isMechanicalPhase
                          ? "bg-sage-50 text-sage-800 border-sage-200"
                          : "bg-ivory-100 text-charcoal-700 border-beige-200"
                      }`}>
                        {s.tag}
                      </span>
                    </div>

                    {/* Stage Icon */}
                    <div className="mt-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ivory-50 text-gold-700 border border-beige-200 group-hover:border-gold-500/40 group-hover:text-gold-600 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Titles */}
                    <h3 className="mt-3 font-serif text-[17px] font-bold text-charcoal-900 leading-snug">
                      {s.title}
                    </h3>
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-gold-700 mt-0.5">
                      {s.subtitle}
                    </p>

                    {/* Short Description */}
                    <p className="mt-2 text-[12px] leading-relaxed text-muted-grey">
                      {s.description}
                    </p>
                  </div>

                  {/* Stage indicator note */}
                  <div className="mt-4 pt-3 border-t border-beige-100 flex items-center gap-1.5 text-[11px] font-medium text-sage-700">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>Stage {idx + 1} of 6</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sourcing & Facility CTA */}
        <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/farmer-network"
            className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2 !py-3 !text-[12.5px]"
          >
            <span>Explore Farmer Network &amp; FPC Model</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/manufacturing"
            className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2 !py-3 !text-[12.5px] shadow-sm"
          >
            <span>Explore Full 2-Phase Process Flow</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
