import type { Metadata } from "next";
import Link from "next/link";
import { 
  Users, 
  MapPin, 
  HeartHandshake, 
  CheckCircle2, 
  ShieldCheck, 
  Scale, 
  Sun, 
  Droplets, 
  Sprout, 
  ArrowRight,
  FileText,
  Building2,
  Layers,
  Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "Integrated Farming & Direct Farmer Sourcing — Bihar Agricultural Network | AVRELLE AGRO",
  description:
    "Discover AVRELLE AGRO's integrated farming model, 7 Farmer Producer Companies (FPCs) across all 7 Makhana-producing districts of Bihar, transparent digital weighment, and direct raw seed procurement.",
};

const SOURCING_HIGHLIGHTS = [
  {
    title: "Own Integrated Farming",
    desc: "Direct commercial wetland operations cultivating authentic Makhana, testing agronomic practices, and ensuring captive raw material supply.",
    icon: Sprout,
  },
  {
    title: "7 FPC Network",
    desc: "Long-term partnership network with seven organized Farmer Producer Companies coordinating harvest off-take directly with local growers.",
    icon: Users,
  },
  {
    title: "Coverage Across 7 Districts",
    desc: "Active procurement presence across all seven Makhana-producing districts of Bihar to balance seasonal availability and ensure supply stability.",
    icon: MapPin,
  },
  {
    title: "Direct Raw Procurement",
    desc: "Purchasing raw Guria seeds directly from pond harvesters and aggregators, eliminating multi-layered intermediaries.",
    icon: HeartHandshake,
  },
  {
    title: "Bihar-Origin Makhana",
    desc: "Sourcing 100% of raw seeds from authentic Bihar wetland basins, celebrating traditional knowledge and GI-recognized terroir.",
    icon: ShieldCheck,
  },
];

const SOURCING_PRACTICES = [
  {
    title: "Transparent Digital Weighment",
    desc: "Procurement centers utilize calibrated digital scales, eliminating arbitrary deductions and ensuring growers receive fair payment for every gram harvested.",
    icon: Scale,
  },
  {
    title: "Direct & Prompt Remuneration",
    desc: "Payments are settled directly through secure electronic transfers or immediate bank accounts, reducing multi-layered intermediary commissions.",
    icon: HeartHandshake,
  },
  {
    title: "Moisture & Quality Feedback",
    desc: "Growers receive scientific moisture testing data immediately at intake, helping them improve on-farm sun-drying and post-harvest handling.",
    icon: Sun,
  },
  {
    title: "Regional Agronomic Guidance",
    desc: "Encouraging best practices in freshwater pond cleaning, organic silt management, and seed retention for the next planting season.",
    icon: Sprout,
  },
];

const PROCUREMENT_CORRIDORS = [
  {
    region: "Purnia & Kosi Basin",
    ecosystem: "Oxbow lakes, low-lying freshwater chaurs, and alluvial floodplains.",
    significance: "Central processing and aggregation hub ensuring minimal transit time between harvest and facility intake.",
  },
  {
    region: "Katihar & Mahananda Delta",
    ecosystem: "Deep perennial wetlands with high organic sedimentation.",
    significance: "Renowned for yielding robust, nutrient-dense raw Guria seeds.",
  },
  {
    region: "Mithila Wetland Belt (Darbhanga & Madhubani)",
    ecosystem: "Heritage village ponds (pokhars) with centuries of dedicated cultivation.",
    significance: "Producers of traditional GI-compliant seed lines renowned for pure white puffing.",
  },
  {
    region: "Saharsa & Supaul Corridors",
    ecosystem: "Perennial riverine marshes enriched by seasonal monsoonal silt.",
    significance: "Provides consistent supply volume during early and peak harvest windows.",
  },
];

export default function FarmerNetworkPage() {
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
              <li className="text-gold-700 font-medium">Company</li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-charcoal-900">Integrated Sourcing</li>
            </ol>
          </nav>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-800">
            <Users className="h-3.5 w-3.5 text-gold-600" />
            Own Integrated Farming &amp; 7 FPC Network · Bihar
          </div>

          <h1 className="mt-4 max-w-3xl font-serif text-[34px] leading-tight text-charcoal-900 sm:text-[46px] font-bold">
            Integrated Farming &amp; Direct Farmer Sourcing
          </h1>
          <span className="ornament-line mt-3 block" aria-hidden="true" />
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted-grey">
            Avrelle&apos;s raw material procurement is built on an integrated farming model, supported by its own farming operations and a network of seven Farmer Producer Companies (FPCs) spread across all seven Makhana-producing districts of Bihar.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#sourcing-highlights" className="btn-gold shadow-sm">
              Explore Sourcing Model
            </a>
            <Link href="/origin" className="btn-outline">
              The Mithila Origin Story
            </Link>
          </div>
        </div>
      </div>

      {/* Sourcing Narrative */}
      <section className="bg-ivory-50 py-16 sm:py-20 border-b border-beige-200">
        <div className="section-shell grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-eyebrow">The Sourcing Foundation</p>
            <h2 className="mt-2 font-serif text-[30px] leading-tight text-forest-900 sm:text-[38px] font-bold">
              Connecting Directly with Bihar&apos;s Farming Communities
            </h2>
            <span className="ornament-line mt-4 block" aria-hidden="true" />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-700">
              <p>
                Through this sourcing network, we connect directly with farming communities and local producers to strengthen raw material procurement, improve supply-chain coordination and maintain a closer connection with Makhana&apos;s place of origin.
              </p>
              <p>
                For generations, traditional harvesting communities across North Bihar have stewarded shallow freshwater wetlands, navigating dense thorny leaves to retrieve mature Guria seeds from muddy pond beds.
              </p>
              <p>
                <strong>AVRELLE AGRO PRODUCTS PRIVATE LIMITED</strong> reinforces this heritage by operating its own integrated farming operations while partnering with 7 Farmer Producer Companies across Bihar&apos;s producing districts. By providing transparent digital weighment, scientific moisture testing, and prompt direct settlement, we build a dependable economic bridge between rural wetlands and global markets.
              </p>
            </div>

            {/* Sourcing Transparency Callout */}
            <div className="mt-8 rounded-xl border border-gold-500/30 bg-gold-50/60 p-5">
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-[15px] font-bold text-charcoal-900">
                    Sourcing Transparency &amp; Grassroots Impact
                  </h4>
                  <p className="mt-1 text-[13px] text-muted-grey leading-relaxed">
                    Avrelle Agro coordinates with local producers across all 7 Makhana-producing districts of Bihar through its own farming operations and 7 Farmer Producer Companies, strengthening village-level processing and decentralized harvesting networks.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-beige-300 bg-white p-2 shadow-luxe-md">
              <img
                src="/brand/growing_together.jpg"
                alt="Wetland makhana cultivation, pond harvesting, and clay roasting"
                width={700}
                height={450}
                className="w-full rounded-xl object-cover"
              />
              <p className="mt-2.5 text-center text-[12px] text-ink-500">
                Pond gathering in North Bihar: diving for mature seeds and clay-oven sand roasting.
              </p>
            </div>

            <div className="rounded-xl border border-beige-200 bg-white p-5">
              <h4 className="font-serif text-[16px] font-semibold text-forest-900">
                Ecological Wetland Preservation
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">
                Freshwater makhana ponds act as vital carbon sinks and natural bird sanctuaries. Because makhana grows naturally in wetland basins, it requires minimal synthetic inputs, safeguarding aquatic biodiversity and groundwater purity across Bihar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing Model Highlights */}
      <section id="sourcing-highlights" className="bg-white py-16 sm:py-20 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-eyebrow">Integrated Architecture</p>
            <h2 className="mt-2 font-serif text-[30px] text-forest-900 sm:text-[36px] font-bold">
              Five Pillars of Our Sourcing Network
            </h2>
            <p className="mt-3 text-[15px] text-ink-600">
              How our integrated farming operations and 7 FPC network ensure consistent, authentic raw seed procurement.
            </p>
            <span className="ornament-line mt-3.5 block mx-auto" aria-hidden="true" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOURCING_HIGHLIGHTS.map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.title} className="rounded-xl border border-beige-300 bg-ivory-50/70 p-6 shadow-xs">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-forest-900/10 text-forest-900">
                    <Icon className="h-5 w-5 text-gold-700" />
                  </div>
                  <h3 className="mt-4 font-serif text-[18px] font-bold text-forest-950">{h.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{h.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sourcing Principles */}
      <section id="sourcing-practices" className="bg-ivory-50 py-16 sm:py-20 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-eyebrow">Fair Trade &amp; Integrity</p>
            <h2 className="mt-2 font-serif text-[30px] text-forest-900 sm:text-[36px] font-bold">
              Our Procurement Principles
            </h2>
            <p className="mt-3 text-[15px] text-ink-600">
              Transforming traditional agricultural trading through transparency, standardized measurement, and respectful grower partnerships.
            </p>
            <span className="ornament-line mt-3.5 block mx-auto" aria-hidden="true" />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOURCING_PRACTICES.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-xl border border-beige-200 bg-white p-6 shadow-xs">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-forest-900/10 text-forest-900">
                    <Icon className="h-5 w-5 text-forest-800" />
                  </div>
                  <h3 className="mt-4 font-serif text-[17px] font-semibold text-forest-900">{p.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regional Procurement Corridors */}
      <section className="bg-white py-16 sm:py-20 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-eyebrow">Regional Sourcing</p>
            <h2 className="mt-2 font-serif text-[30px] text-forest-900 sm:text-[36px] font-bold">
              Key Procurement Corridors
            </h2>
            <span className="ornament-line mt-3.5 block mx-auto" aria-hidden="true" />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PROCUREMENT_CORRIDORS.map((c) => (
              <div key={c.region} className="rounded-xl border border-beige-300 bg-ivory-50/60 p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-700" />
                  <h3 className="font-serif text-[18px] font-semibold text-forest-900">{c.region}</h3>
                </div>
                <div className="mt-3 space-y-2 text-[13.5px] text-ink-700">
                  <p><strong>Wetland Ecosystem:</strong> {c.ecosystem}</p>
                  <p className="text-ink-600"><strong>Strategic Role:</strong> {c.significance}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Light & Premium Theme */}
      <section className="bg-ivory-100 text-charcoal-900 py-16 border-t border-beige-200">
        <div className="section-shell flex flex-col items-center text-center">
          <p className="text-eyebrow">Join Our Grower Network</p>
          <h2 className="mt-3 max-w-2xl font-serif text-[28px] text-charcoal-900 sm:text-[38px] font-bold">
            Are You a Regional Producer or Farming Group?
          </h2>
          <span className="ornament-line mt-3 block" aria-hidden="true" />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-grey">
            AVRELLE AGRO welcomes Farmer Producer Organizations (FPOs), village aggregators, and pond cultivating groups to connect with our Purnia procurement desk.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-gold shadow-sm">
              Contact Procurement Desk
            </Link>
            <Link href="/manufacturing" className="btn-outline">
              View Processing Facilities
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
