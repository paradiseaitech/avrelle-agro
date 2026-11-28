import type { Metadata } from "next";
import Link from "next/link";
import { 
  Factory, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Package, 
  Truck, 
  Thermometer, 
  Scale, 
  Flame, 
  Filter,
  FileCheck2,
  Sparkles,
  SearchCheck,
  PackageCheck,
  Sun,
  Droplets,
  Wind
} from "lucide-react";

export const metadata: Metadata = {
  title: "Manufacturing & Processing Facility — Purnia, Bihar | AVRELLE AGRO",
  description:
    "Explore AVRELLE AGRO's makhana processing facility in Purnia, Bihar. Discover our two-phase processing journey: traditional manual primary popping, modern mechanical cleaning, colour sorting, cold room storage, and hygienic packaging.",
};

// Phase 1: Traditional Manual Primary Processing (7 Steps)
const TRADITIONAL_STAGES = [
  {
    step: "01",
    title: "Raw Seed Collection & Initial Cleaning",
    subtitle: "Procurement Network Intake",
    description:
      "Raw Makhana seeds (Guria) are collected through our integrated farming operations and FPC procurement network. Initial cleaning removes visible mud, plant residues, and foreign materials from pond gathering.",
    icon: Filter,
  },
  {
    step: "02",
    title: "Drying & Seed Preparation",
    subtitle: "Controlled Natural Conditioning",
    description:
      "Cleaned raw seeds undergo open-air sun drying and moisture stabilization to prepare the hard outer seed coat for uniform thermal conductivity.",
    icon: Sun,
  },
  {
    step: "03",
    title: "Seed Size Grading",
    subtitle: "Raw Seed Sizing",
    description:
      "Raw seeds are mechanically and manually sifted into uniform size categories, ensuring consistent heat absorption and even expansion during subsequent roasting.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Pre-Heating",
    subtitle: "Traditional Thermal Conditioning",
    description:
      "Graded raw seeds undergo controlled pre-heating in cast-iron pans as part of the time-honoured artisanal method to loosen the internal kernel.",
    icon: Flame,
  },
  {
    step: "05",
    title: "Tempering",
    subtitle: "Kernel Conditioning Period",
    description:
      "Pre-heated seeds are stored in baskets and rested for a precise tempering duration, allowing moisture equilibrium to prepare kernels for rapid expansion.",
    icon: Thermometer,
  },
  {
    step: "06",
    title: "Traditional Roasting & Popping",
    subtitle: "Skilled Artisanal Popping",
    description:
      "Conditioned seeds undergo high-heat roasting followed by immediate manual striking. Skilled traditional artisans use wooden mallets to pop the hard outer shell and release expanded white Makhana.",
    icon: Sparkles,
  },
  {
    step: "07",
    title: "Polishing & Shell Separation",
    subtitle: "Primary Cleaning & De-husking",
    description:
      "Popped Makhana is rubbed and sieved to separate the expanded kernel from outer shell fragments, black husks, and loose surface particles before mechanical facility intake.",
    icon: ShieldCheck,
  },
];

// Phase 2: Modern Mechanical Processing & Quality Control (8 Steps)
const MECHANICAL_STAGES = [
  {
    step: "01",
    title: "Mechanical Intake & Preliminary Inspection",
    subtitle: "Facility Intake & Moisture Audit",
    description:
      "Popped Makhana arrives at our centralized Purnia facility for automated hopper intake, digital moisture profiling, and preliminary batch validation.",
    icon: Factory,
  },
  {
    step: "02",
    title: "Dust & Foreign Material Removal",
    subtitle: "Aspiration & Density Cleaning",
    description:
      "High-efficiency pneumatic aspirators and vibrating screens remove microscopic dust, loose shell fragments, unpopped hard seeds, and visible organic impurities including insects or insect-related matter.",
    icon: Filter,
  },
  {
    step: "03",
    title: "Preliminary Size Separation",
    subtitle: "Screen Classification",
    description:
      "Initial screening separates oversized and undersized popped nuts to balance product flow and optimize downstream multi-deck grading lines.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Multi-Stage Mechanical Grading",
    subtitle: "Precision Suta Segregation",
    description:
      "Continuous vibrating circular multi-deck screens segregate finished popped Makhana into precise commercial size grades: 4 Suta (~14–16 mm), 5 Suta (~17–19 mm), 6 Suta (~20–22 mm), and 6+ Jumbo Suta (~22–24+ mm).",
    icon: Scale,
  },
  {
    step: "05",
    title: "Product Quality Inspection",
    subtitle: "Comprehensive Quality Evaluation",
    description:
      "Continuous batch audits evaluate size uniformity, kernel integrity, moisture retention, expansion quality, and physical appearance across illuminated inspection conveyors.",
    icon: SearchCheck,
  },
  {
    step: "06",
    title: "Mechanical Colour Sorting",
    subtitle: "High-Resolution Colour Sorter Line",
    description:
      "High-speed digital Colour Sorter machinery inspects every individual popped nut, instantly ejecting discoloured, spotty, burnt, or yellowed kernels to guarantee pure white uniformity.",
    icon: Sparkles,
  },
  {
    step: "07",
    title: "Cold Room Processing & Controlled Storage",
    subtitle: "Temperature & Humidity Controlled Bays",
    description:
      "Directly following colour sorting, sorted Makhana is staged in climate-controlled cold rooms with regulated temperature and relative humidity to lock in crispness and prevent moisture re-absorption.",
    icon: Thermometer,
  },
  {
    step: "08",
    title: "Final Inspection & Hygienic Packaging",
    subtitle: "Nitrogen Flush & Sealed Barrier Protection",
    description:
      "Final batch verification precedes automated weighing into food-grade retail nitrogen-flushed barrier pouches or 100-micron LDPE-lined moisture-sealed bulk PP bags with minimal manual contact.",
    icon: PackageCheck,
  },
];

const HYGIENE_PILLARS = [
  {
    title: "Minimal Manual Handling",
    description:
      "Automated conveyors, mechanical elevators, and hopper feeds minimize direct human touch throughout cleaning, grading, colour sorting, and packaging.",
  },
  {
    title: "Food-Grade SS304 Surfaces",
    description:
      "All product-contact chutes, vibratory decks, sorting trays, and bagging funnels are constructed from certified food-grade stainless steel (SS304).",
  },
  {
    title: "Cleanroom Secondary Packaging",
    description:
      "Dedicated packaging bays maintain positive pressure, air filtration, and strict PPE protocols (mandatory hairnets, cleanroom aprons, and sanitized gloves).",
  },
  {
    title: "Aspiration & Foreign Matter Elimination",
    description:
      "Multi-cyclone dust collectors and de-stoners extract fine atmospheric particles, shell fragments, and any organic contaminants before packaging.",
  },
  {
    title: "Moisture-Controlled Storage",
    description:
      "Palletized dunnage platforms keep bagged goods elevated from floors and perimeter walls, protected in dry, pest-managed, climate-monitored warehouse bays.",
  },
  {
    title: "Batch Sanitation & Lot Traceability",
    description:
      "Scheduled sanitation cycles for all grading screens and equipment, coupled with batch-coded traceability linking finished packs to harvest clusters.",
  },
];

export default function ManufacturingPage() {
  return (
    <>
      {/* Hero - Light & Elegant Theme */}
      <div className="relative overflow-hidden bg-ivory-50 py-14 sm:py-20 border-b border-beige-200">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-gold-200/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="section-shell relative">
          <nav aria-label="Breadcrumb" className="text-[12px] text-muted-grey">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-gold-700">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-gold-700 font-medium">Processing &amp; Quality</li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-charcoal-900">Manufacturing</li>
            </ol>
          </nav>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-800">
            <Factory className="h-3.5 w-3.5 text-gold-600" />
            Agro-Industrial Processing Facility · Purnia, Bihar
          </div>

          <h1 className="mt-4 max-w-3xl font-serif text-[34px] leading-tight text-charcoal-900 sm:text-[46px] font-bold">
            From Traditional Craft to Modern Processing
          </h1>
          <span className="ornament-line mt-3 block" aria-hidden="true" />
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted-grey">
            Rooted in Bihar&apos;s traditional Makhana-processing practices, our process combines skilled manual operations with modern mechanical cleaning, grading, colour sorting, and quality-control methods to deliver carefully processed Makhana.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#traditional-processing" className="btn-gold shadow-sm">
              Phase 1: Traditional Manual Processing
            </a>
            <a href="#mechanical-processing" className="btn-outline">
              Phase 2: Mechanical Processing &amp; Cold Storage
            </a>
          </div>
        </div>
      </div>

      {/* Facility Architecture & Integrated Sourcing Overview */}
      <section className="bg-ivory-50 py-16 sm:py-20 border-b border-beige-200">
        <div className="section-shell grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-eyebrow">Facility Architecture</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight text-forest-900 sm:text-[38px]">
              Processing Infrastructure at Bihar&apos;s Makhana Epicenter
            </h2>
            <span className="ornament-line mt-4 block" aria-hidden="true" />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-700">
              <p>
                Unlike urban packaging units that receive makhana weeks after transit through multiple middlemen, <strong>AVRELLE AGRO PRODUCTS PRIVATE LIMITED</strong> operates directly in Purnia, Bihar. Being at the primary aggregation hub allows us to coordinate raw seed procurement through our integrated farming operations and 7 Farmer Producer Companies across Bihar.
              </p>
              <p>
                Our facility is systematically zoned into raw seed staging, mechanical cleaning bays, multi-deck vibratory grading lines, high-precision Colour Sorter systems, cold-room climate-controlled storage, and hygienic secondary packaging cleanrooms to guarantee food-grade handling throughout.
              </p>
            </div>

            {/* Technical Verification Notice */}
            <div className="mt-8 rounded-xl border border-gold-500/30 bg-gold-50/60 p-5">
              <div className="flex items-start gap-3">
                <FileCheck2 className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-[15px] font-bold text-forest-900">
                    Production Capacity &amp; Line Audit Notice
                  </h4>
                  <p className="mt-1 text-[13px] text-ink-600 leading-relaxed">
                    <em>[Exact covered factory floor area (sq. ft.), daily metric tonnage processing capacity, and machine line specifications will be formally posted following completion of our scheduled technical facility audit.]</em>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-beige-300 bg-white p-2 shadow-luxe-md">
              <img
                src="/brand/makhana_hero_new.png"
                alt="Factory processing and packaging operations in Purnia"
                width={700}
                height={450}
                className="w-full rounded-xl object-cover"
              />
              <p className="mt-2.5 text-center text-[12px] text-ink-500">
                Purnia processing facility: mechanical cleaning, colour sorting, and hygienic packaging.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl border border-beige-200 bg-white p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">Food Safety</span>
                <p className="mt-1 font-serif text-[18px] font-bold text-forest-900">Food Grade SS304</p>
                <p className="text-[11.5px] text-ink-500">Sanitary contact surfaces</p>
              </div>
              <div className="rounded-xl border border-beige-200 bg-white p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">Storage</span>
                <p className="mt-1 font-serif text-[18px] font-bold text-forest-900">Cold Room Bays</p>
                <p className="text-[11.5px] text-ink-500">Controlled temperature &amp; RH</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 1: Traditional Manual Primary Processing */}
      <section id="traditional-processing" className="bg-white py-16 sm:py-24 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-50/70 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-800">
              Phase 1 · Primary Transformation
            </div>
            <h2 className="mt-3 font-serif text-[28px] text-forest-900 sm:text-[38px] font-bold">
              Traditional Manual Primary Processing
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
              Conducted by skilled artisans with generations of wetland heritage, converting raw Guria seeds from Bihar&apos;s ponds into naturally expanded popped Makhana before mechanical intake.
            </p>
            <span className="ornament-line mt-3.5 block mx-auto" aria-hidden="true" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TRADITIONAL_STAGES.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.step}
                  className="relative rounded-2xl border border-beige-200 bg-ivory-50/60 p-6 transition-all hover:border-gold-500/50 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-900 text-gold-400 shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-serif text-[26px] font-bold text-gold-500/40">
                      {st.step}
                    </span>
                  </div>
                  <div className="mt-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-800">
                      {st.subtitle}
                    </span>
                    <h3 className="font-serif text-[18px] font-semibold text-forest-900 mt-0.5">
                      {st.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink-700">
                      {st.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHASE 2: Modern Mechanical Processing & Quality Control */}
      <section id="mechanical-processing" className="bg-ivory-50 py-16 sm:py-24 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-forest-900/20 bg-forest-900/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-900">
              Phase 2 · Mechanical Precision &amp; Quality Control
            </div>
            <h2 className="mt-3 font-serif text-[28px] text-forest-900 sm:text-[38px] font-bold">
              Mechanical Processing, Cleaning &amp; Precision Grading
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
              Skilled primary popping is followed by mechanical dust extraction, multi-deck grading, Colour Sorter inspection, cold-room conditioning, and automated packaging.
            </p>
            <span className="ornament-line mt-3.5 block mx-auto" aria-hidden="true" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MECHANICAL_STAGES.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.step}
                  className="relative rounded-2xl border border-beige-200 bg-white p-6 transition-all hover:border-gold-500/50 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold-600 text-white shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-serif text-[26px] font-bold text-forest-900/20">
                      {st.step}
                    </span>
                  </div>
                  <div className="mt-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                      {st.subtitle}
                    </span>
                    <h3 className="font-serif text-[17px] font-semibold text-forest-900 mt-0.5">
                      {st.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-700">
                      {st.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hygiene-Focused Processing with Minimal Manual Handling */}
      <section className="bg-white py-16 sm:py-20 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-eyebrow">Hygiene &amp; Safety Protocols</p>
            <h2 className="mt-2 font-serif text-[30px] text-forest-900 sm:text-[36px] font-bold">
              Hygiene-Focused Processing with Minimal Manual Handling
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
              Maintaining strict food-grade cleanliness through reduced manual contact, sanitary contact metallurgy, and multi-tier foreign material screening.
            </p>
            <span className="ornament-line mt-3.5 block mx-auto" aria-hidden="true" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HYGIENE_PILLARS.map((p) => (
              <div key={p.title} className="rounded-xl border border-beige-300 bg-ivory-50/70 p-6">
                <CheckCircle2 className="h-6 w-6 text-forest-700" />
                <h3 className="mt-3 font-serif text-[17px] font-semibold text-forest-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ink-600">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Light & Premium Theme */}
      <section className="bg-ivory-100 text-charcoal-900 py-16 border-t border-beige-200">
        <div className="section-shell flex flex-col items-center text-center">
          <p className="text-eyebrow">Institutional Supply</p>
          <h2 className="mt-3 max-w-2xl font-serif text-[28px] text-charcoal-900 sm:text-[38px] font-bold">
            Schedule a Commercial Consultation or Audit
          </h2>
          <span className="ornament-line mt-3 block" aria-hidden="true" />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-grey">
            We welcome corporate procurement heads, food manufacturing technical teams, and export aggregators to inspect our facility specifications.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/bulk-supply" className="btn-gold shadow-sm">
              Submit Bulk Supply RFQ
            </Link>
            <Link href="/quality-assurance" className="btn-outline">
              Review Food Safety Protocols
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact Factory Office
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
