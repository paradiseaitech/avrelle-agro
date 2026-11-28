import type { Metadata } from "next";
import Link from "next/link";
import { 
  ShieldCheck, 
  CheckCircle2, 
  Layers, 
  Flame, 
  Eye, 
  Droplets, 
  Sparkles, 
  Award, 
  Building2, 
  ArrowRight,
  Info,
  Scale,
  FileCheck2,
  PackageCheck,
  SearchCheck,
  BadgeCheck,
  Thermometer,
  Filter
} from "lucide-react";
import { GIBadge } from "@/components/site/gi-badge";

export const metadata: Metadata = {
  title: "Quality Assurance — Uncompromising Quality, From Wetland to Pack | AVRELLE AGRO",
  description:
    "Explore Avrelle Agro's 5-stage quality assurance protocol in Purnea, Bihar: raw material inspection, traditional primary processing, mechanical cleaning & multi-stage grading, colour sorting, cold room storage, and hygienic packaging.",
  keywords: [
    "Makhana quality assurance",
    "Guria seed inspection",
    "Food hygiene standards Bihar",
    "Makhana moisture testing",
    "Colour Sorter makhana grading",
    "Mithila Makhana GI-696",
  ],
};

const QA_STAGES = [
  {
    stage: "Stage 1",
    title: "Raw Material Inspection & Sourcing",
    desc: "Rigorous intake screening of raw Guria seeds for optimal density, purity, and moisture levels, sourced via our integrated farming operations and 7 FPC network.",
    metrics: "Density calibration & moisture baseline (<12%)",
    focus: "Elimination of hollow, broken, or immature seeds; sand-free pre-cleaning across Bihar's growing districts.",
    icon: SearchCheck,
  },
  {
    stage: "Stage 2",
    title: "Traditional Primary Processing",
    desc: "Skilled thermal pre-heating, tempering, roasting, and manual striking rooted in traditional Bihar methods to pop whole, pristine white kernels without chemical additives.",
    metrics: "Even thermal expansion & natural artisanal popping",
    focus: "Zero artificial bleaching agents; 100% naturally popped expanded Makhana with initial shell separation.",
    icon: Flame,
  },
  {
    stage: "Stage 3",
    title: "Mechanical Cleaning & Multi-Stage Grading",
    desc: "Pneumatic air aspirators remove dust, unpopped seeds, shell fragments, and visible organic impurities, followed by multi-deck vibratory screens for precision Suta sizing.",
    metrics: "Pneumatic aspiration & circular multi-deck sieves",
    focus: "Foreign matter elimination, shell separation, and precision sizing into 4 Suta, 5 Suta, 6 Suta, and Jumbo 6+ Suta.",
    icon: Filter,
  },
  {
    stage: "Stage 4",
    title: "Mechanical Colour Sorting & Quality Inspection",
    desc: "Advanced high-speed Colour Sorter machinery inspects every kernel, instantly eliminating discoloured, burnt, or defective pieces for batch colour uniformity.",
    metrics: "Colour Sorter ejection & conveyor inspection",
    focus: "Elimination of charred spots and discolouration; verified batch visual consistency and structural integrity.",
    icon: Sparkles,
  },
  {
    stage: "Stage 5",
    title: "Cold Room Storage & Hygienic Packaging",
    desc: "Immediate climate-controlled cold room staging to preserve crunch, followed by minimal-contact packaging with nitrogen flushing and moisture-barrier seals.",
    metrics: "Controlled RH & temperature cold storage; <3% roast / <9.5% raw phool moisture",
    focus: "Hermetic sealing, food-grade nitrogen-flush pouches, 100-micron LDPE bulk liners, and batch lot identification.",
    icon: PackageCheck,
  },
];

const QUALITY_HIGHLIGHTS = [
  {
    title: "Integrated Farming & Direct Sourcing",
    desc: "Direct procurement through own farming operations and 7 Farmer Producer Companies across Bihar, ensuring close origin oversight and fresh seed supply.",
    icon: SearchCheck,
  },
  {
    title: "Multi-Deck Suta Consistency",
    desc: "Standardized vibratory multi-deck circular sieving producing uniform 4 Suta, 5 Suta, 6 Suta, and 6+ Jumbo lots without diameter blending or grade dilution.",
    icon: Layers,
  },
  {
    title: "Mechanical Colour Sorting",
    desc: "State-of-the-art Colour Sorter equipment detecting and ejecting off-colour, spotted, or burnt kernels to guarantee pure white visual consistency.",
    icon: Sparkles,
  },
  {
    title: "Cold Room Moisture Retention",
    desc: "Post-sorting climate-controlled cold room staging prevents moisture uptake and safeguards natural crunch, flavor, and long-term shelf stability.",
    icon: Thermometer,
  },
  {
    title: "Minimal Manual Handling",
    desc: "Sanitary stainless-steel contact surfaces (SS304), enclosed mechanical conveyors, and cleanroom secondary packaging to minimize human touch.",
    icon: ShieldCheck,
  },
  {
    title: "Hygienic Barrier Packaging",
    desc: "Nitrogen-flushed multi-layer pouches for retail and 100-micron LDPE-lined moisture-sealed 8kg PP bags for wholesale with batch-coded traceability.",
    icon: PackageCheck,
  },
];

export default function QualityAssurancePage() {
  return (
    <div className="bg-ivory-50 text-charcoal-900">
      {/* Header Banner - Light & Elegant */}
      <section className="relative overflow-hidden bg-ivory-50 py-14 sm:py-20 text-charcoal-900 border-b border-beige-200">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-gold-200/40 blur-3xl"
          aria-hidden="true"
        />

        <div className="section-shell relative z-10">
          <nav aria-label="Breadcrumb" className="text-[12px] text-muted-grey">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-gold-700">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-gold-700 font-medium">Standards</li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-charcoal-900">Quality Assurance</li>
            </ol>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-800">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-600" />
              <span>Multi-Stage Protocol · Purnia Facility</span>
            </div>
            <GIBadge variant="compact" />
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-[34px] sm:text-[46px] lg:text-[52px] font-bold leading-tight text-charcoal-900">
            Quality at Every Step
          </h1>
          <span className="ornament-line mt-3 block" aria-hidden="true" />

          <div className="mt-4 max-w-3xl space-y-3 text-[16px] sm:text-[17px] leading-relaxed text-muted-grey">
            <p>
              Avrelle&apos;s raw material procurement is built on an integrated farming model, supported by its own farming operations and a network of seven Farmer Producer Companies (FPCs) spread across all seven Makhana-producing districts of Bihar.
            </p>
            <p className="text-[14.5px] text-muted-grey">
              Through this sourcing network, we connect directly with farming communities to maintain a closer connection with Makhana&apos;s place of origin, backing it with traditional primary craft, mechanical cleaning, Colour Sorting, cold storage, and minimal manual handling.
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <a href="#qa-stages" className="btn-gold flex items-center justify-center gap-2 text-[13px] text-center shadow-sm">
              <span>Explore 5 QA Stages</span> <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#quality-highlights" className="btn-outline flex items-center justify-center text-[13px] text-center">
              6 Core Highlights
            </a>
            <Link href="/products" className="btn-outline flex items-center justify-center text-[13px] text-center">
              View Graded Products
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Distinct Quality Assurance Stages */}
      <section id="qa-stages" className="py-16 sm:py-24 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="text-eyebrow text-gold-700">Five Rigorous Checkpoints</p>
            <h2 className="mt-2 font-serif text-[28px] sm:text-[38px] font-bold text-forest-950">
              The 5-Stage Purnia Facility Protocol
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-ink-600 leading-relaxed font-light">
              From raw Guria seed density analysis to skilled artisanal popping, mechanical cleaning, Colour Sorting, and climate-controlled storage, each checkpoint guarantees purity and crunch.
            </p>
          </div>

          <div className="mt-14 space-y-6">
            {QA_STAGES.map((s) => (
              <div
                key={s.stage}
                className="relative rounded-2xl border border-beige-300 bg-white p-4 sm:p-8 shadow-sm transition-all hover:border-gold-500 hover:shadow-md"
              >
                <div className="grid gap-6 lg:grid-cols-[1fr_2fr_1.2fr] lg:items-center">
                  
                  {/* Stage Identifier & Icon */}
                  <div className="flex items-center gap-4">
                    <div className="rounded-full bg-forest-900 p-3.5 text-gold-400 shrink-0">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[12px] font-bold uppercase tracking-wider text-gold-700">
                        {s.stage}
                      </span>
                      <h3 className="font-serif text-[20px] sm:text-[22px] font-bold text-forest-950">
                        {s.title}
                      </h3>
                    </div>
                  </div>

                  {/* Core Description & Focus */}
                  <div className="space-y-2">
                    <p className="text-[14.5px] sm:text-[15.5px] text-ink-800 leading-relaxed font-light">
                      &ldquo;{s.desc}&rdquo;
                    </p>
                    <p className="text-[12.5px] text-ink-500 leading-relaxed">
                      <strong>Operational Focus:</strong> {s.focus}
                    </p>
                  </div>

                  {/* Technical Benchmark Box */}
                  <div className="rounded-xl border border-gold-500/30 bg-ivory-50 p-4 text-[12px] text-forest-900 font-mono">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gold-800 block mb-1">
                      Quality Benchmark
                    </span>
                    <span className="text-forest-950 font-semibold block">
                      {s.metrics}
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Closing Statement Callout Banner - Light Theme */}
          <div className="mt-14 rounded-2xl border border-gold-500/40 bg-gradient-to-r from-ivory-50 via-white to-ivory-50 p-6 sm:p-10 text-charcoal-900 text-center shadow-sm">
            <Award className="h-8 w-8 text-gold-600 mx-auto" />
            <h3 className="mt-3 font-serif text-[22px] sm:text-[28px] font-bold text-charcoal-900">
              Export-Grade Purity &amp; Food Safety Standards
            </h3>
            <span className="ornament-line mt-3 block mx-auto" aria-hidden="true" />
            <p className="mt-4 text-[15px] sm:text-[17px] leading-relaxed text-charcoal-800 max-w-3xl mx-auto font-normal">
              &ldquo;The result is 100% natural, clean, and export-grade makhana that meets stringent domestic and international food safety standards.&rdquo;
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 items-stretch sm:items-center">
              <Link href="/products" className="btn-gold text-[13px] text-center shadow-sm">
                Explore Export &amp; Retail Grades
              </Link>
              <Link href="/bulk-supply" className="btn-outline text-[13px] text-center">
                Request Technical Batch Specifications
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Quality Highlights Section */}
      <section id="quality-highlights" className="bg-ivory-100 py-16 sm:py-24 border-b border-beige-300">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="text-eyebrow text-gold-700">Enterprise Standards</p>
            <h2 className="mt-2 font-serif text-[28px] sm:text-[38px] font-bold text-forest-950">
              Six Core Quality Highlights
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-ink-600 leading-relaxed font-light">
              How AVRELLE AGRO ensures complete consistency, hygiene, and confidence for commercial buyers and retail consumers alike.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {QUALITY_HIGHLIGHTS.map((h, i) => (
              <div
                key={i}
                className="rounded-xl border border-beige-300 bg-white p-6 shadow-sm transition-all hover:border-gold-500 hover:shadow-md"
              >
                <div className="rounded-full bg-forest-900/10 p-3 w-fit text-forest-900 border border-gold-500/20">
                  <h.icon className="h-6 w-6 text-gold-700" />
                </div>
                <h3 className="mt-4 font-serif text-[18px] font-bold text-forest-950">
                  {h.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-600 font-light">
                  {h.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Size & Grade Assurance Showcase */}
      <section className="py-16 sm:py-20 border-b border-beige-200">
        <div className="section-shell">
          <div className="rounded-2xl border border-beige-300 bg-white p-4 sm:p-8 lg:p-10 shadow-sm max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-beige-200 pb-4 mb-6">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-gold-700">Size Calibrations</span>
                <h3 className="font-serif text-[20px] font-bold text-forest-950">
                  Precision Suta Segregation (3 to 6+ Suta)
                </h3>
                <p className="text-[12.5px] text-ink-500 mt-0.5">
                  Every consignment is mechanically verified for diameter consistency and zero undersized blending.
                </p>
              </div>
              <Link href="/grades" className="btn-outline btn-sm">
                View Size Standards →
              </Link>
            </div>

            <div className="overflow-hidden rounded-xl border border-beige-200 bg-ivory-50 p-2 text-center">
              <img
                src="/brand/grades/size.jpeg"
                alt="Photographic size comparison scale of graded fox nuts"
                width={800}
                height={516}
                className="mx-auto max-h-[340px] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Management Review & Transparency Notice */}
      <section className="bg-ivory-100 py-6 border-b border-beige-300">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl rounded-lg border border-beige-300 bg-white p-4 sm:p-5 shadow-xs">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-forest-800 shrink-0 mt-0.5" />
              <div className="text-[12px] text-ink-600 leading-relaxed">
                <span className="font-bold uppercase tracking-wider text-[10.5px] text-forest-950 block">
                  Corporate Content Verification &amp; Food Safety Standards
                </span>
                <p className="mt-0.5">
                  Statements regarding direct Guria seed sourcing, mechanical cleaning, Colour Sorting, cold room storage, moisture verification, zero chemical additives, and export-grade safety are client-provided operational descriptions. Formal laboratory COA (Certificate of Analysis) and batch-specific testing documents are available upon institutional request for wholesale and international export consignments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip - Light Theme */}
      <section className="bg-ivory-100 py-16 text-charcoal-900 border-t border-beige-200">
        <div className="section-shell text-center max-w-2xl mx-auto">
          <p className="text-eyebrow">Enterprise Quality</p>
          <h2 className="font-serif text-[28px] sm:text-[36px] font-bold text-charcoal-900">
            Request Certified Quality Makhana
          </h2>
          <span className="ornament-line mt-3 block mx-auto" aria-hidden="true" />
          <p className="mt-4 text-[14.5px] text-muted-grey leading-relaxed">
            Discuss customized grade specifications, moisture requirements, and private-label packaging with our quality team in Purnea.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 items-stretch sm:items-center">
            <Link href="/bulk-supply" className="btn-gold text-[13px] text-center shadow-sm">
              Request Wholesale Quotation
            </Link>
            <Link href="/contact" className="btn-outline text-[13px] text-center">
              Contact Corporate Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
