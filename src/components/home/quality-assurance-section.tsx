import Link from "next/link";
import { ShieldCheck, Flame, Layers, Thermometer, ArrowRight, CheckCircle2, Sparkles, Filter, PackageCheck } from "lucide-react";

interface QualityStep {
  title: string;
  description: string;
  metric: string;
  icon: typeof ShieldCheck;
}

const QUALITY_CARDS: QualityStep[] = [
  {
    title: "Raw Material Inspection",
    description: "Inspection of procured raw seeds and preliminary cleaning to remove visible impurities.",
    metric: "Intake Screening",
    icon: Filter,
  },
  {
    title: "Traditional Processing",
    description: "Careful seed preparation, pre-heating, tempering, roasting and popping by skilled artisans.",
    metric: "Primary Popping",
    icon: Flame,
  },
  {
    title: "Mechanical Cleaning & Grading",
    description: "Multi-stage cleaning, dust and foreign-material removal, size separation and colour sorting.",
    metric: "Colour Sorter",
    icon: Layers,
  },
  {
    title: "Controlled Storage & Packaging",
    description: "Appropriate cold-room storage, final quality inspection, and hygienic packaging practices.",
    metric: "Cold Room Stored",
    icon: Thermometer,
  },
];

const HYGIENE_PILLARS = [
  "Minimal Unnecessary Manual Handling",
  "Hygienic Processing Environment",
  "Mechanical Cleaning & Sorting",
  "Controlled Product Handling",
  "Food-Grade Packaging",
  "Quality Checks at Multiple Stages",
];

export function QualityAssuranceSection() {
  return (
    <section className="bg-ivory-100/50 py-16 sm:py-20 lg:py-24 border-b border-beige-200">
      <div className="section-shell">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-eyebrow">Quality Protocol &amp; Hygiene Standards</p>
          <h2 className="mt-2 font-serif text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-charcoal-900 tracking-tight">
            Quality at Every Step
          </h2>
          <span className="ornament-line mt-3 block mx-auto" aria-hidden="true" />
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-muted-grey leading-relaxed">
            From raw seed inspection through traditional popping, modern mechanical grading, and cold-room storage, quality checks are built into every phase of our operations.
          </p>
        </div>

        {/* 4 Revised Feature Cards */}
        <div className="mt-12 sm:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {QUALITY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group flex flex-col justify-between rounded-2xl border border-beige-300 bg-white p-6 shadow-xs transition-all duration-300 hover:border-gold-500 hover:shadow-md hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ivory-50 text-gold-700 border border-beige-200 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-muted-grey">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-[18px] font-bold text-charcoal-900 leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-grey">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-beige-100 flex items-center justify-between text-[11.5px]">
                  <span className="text-muted-grey">Focus:</span>
                  <span className="font-semibold text-charcoal-900">{card.metric}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Hygiene-Focused Processing with Minimal Manual Handling Banner */}
        <div className="mt-12 sm:mt-14 rounded-2xl border border-beige-300 bg-white p-6 sm:p-8 shadow-xs">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sage-300 bg-sage-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sage-800">
              <ShieldCheck className="h-3.5 w-3.5 text-sage-600" />
              <span>Hygiene Standards</span>
            </div>

            <h3 className="mt-3 font-serif text-[22px] sm:text-[26px] font-bold text-charcoal-900">
              Hygiene-Focused Processing with Minimal Manual Handling
            </h3>
            <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-charcoal-800 leading-relaxed font-normal">
              Our processing approach combines mechanical cleaning, grading and sorting with controlled handling practices to minimise unnecessary human contact with the product. From preliminary cleaning to final packaging, hygiene and careful material handling remain important considerations at every stage.
            </p>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-[12px] text-charcoal-900 font-medium">
              {HYGIENE_PILLARS.map((p) => (
                <div key={p} className="flex items-center gap-2 rounded-lg bg-ivory-50 p-2.5 border border-beige-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Link to Detailed Quality Assurance Page */}
        <div className="mt-10 sm:mt-12 text-center">
          <Link
            href="/quality-assurance"
            className="btn-gold inline-flex items-center gap-2 !py-3 !px-7 !text-[13px] shadow-sm hover:shadow"
          >
            <span>Explore Full Quality Assurance Protocols</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
