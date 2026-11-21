import Link from "next/link";
import { Building2, Globe2, Package, Layers, ArrowRight, ShieldCheck, Mail } from "lucide-react";

interface FeatureCard {
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  icon: typeof Package;
}

const BULK_FEATURES: FeatureCard[] = [
  {
    title: "Bulk Supply Infrastructure",
    subtitle: "500 MT Storage Capacity",
    description: "Modern facility in Purnea with 10 MT/day processing capacity, ensuring seamless fulfillment for large industrial orders.",
    metric: "10 MT / Day",
    icon: Building2,
  },
  {
    title: "Calibrated Suta Grades",
    subtitle: "3 to 6+ Suta Jumbo",
    description: "Multi-deck Sortex segregation providing uniform pop diameters, low broken count, and guaranteed specifications.",
    metric: "Sortex Sizing",
    icon: Layers,
  },
  {
    title: "Retail & B2B Solutions",
    subtitle: "Custom Barrier Packaging",
    description: "Available in consumer retail pouches (100g to 1 kg) or standard 8 kg White PP moisture-barrier bags with private label support.",
    metric: "Private Label Ready",
    icon: Package,
  },
  {
    title: "Global Export Reach",
    subtitle: "USA · EU · UAE · Australia",
    description: "Full container load (FCL) export logistics via Kolkata port with APEDA, ISO 22000, HACCP, and phytosanitary certification.",
    metric: "Global Certified",
    icon: Globe2,
  },
];

export function BulkExportSection() {
  return (
    <section className="bg-ivory-100/60 py-16 sm:py-20 lg:py-24 border-b border-beige-200">
      <div className="section-shell">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-eyebrow">Enterprise &amp; International Desk</p>
          <h2 className="mt-2 font-serif text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-charcoal-900 tracking-tight">
            From Bihar to the World
          </h2>
          <span className="ornament-line mt-3 block mx-auto" aria-hidden="true" />
          <p className="mt-4 text-[15px] sm:text-[16px] text-muted-grey">
            Connecting direct wetland sourcing to commercial food manufacturers, retail distributors, and global export markets.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="mt-12 sm:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BULK_FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex flex-col justify-between rounded-2xl border border-beige-300 bg-white p-6 shadow-xs transition-all duration-300 hover:border-gold-500 hover:shadow-md hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ivory-50 text-gold-700 border border-beige-200 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-gold-700 bg-gold-50 px-2 py-0.5 rounded-full border border-gold-200">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-[18px] font-bold text-charcoal-900">
                    {item.title}
                  </h3>
                  <p className="text-[12px] font-semibold text-gold-700 mt-0.5">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-grey">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-beige-200 pt-3 text-[11px] text-charcoal-700 font-medium">
                  Verified Batch Quality &middot; 0{idx + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Two Primary CTAs */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/bulk-supply"
            className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2 !py-3.5 !px-8 !text-[13px] shadow-sm hover:shadow"
          >
            <Package className="h-4 w-4" />
            <span>Bulk Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2 !py-3.5 !px-8 !text-[13px]"
          >
            <Mail className="h-4 w-4 text-gold-600" />
            <span>Contact Us</span>
          </Link>
        </div>

      </div>
    </section>
  );
}

