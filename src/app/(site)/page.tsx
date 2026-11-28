import type { Metadata } from "next";
import { getSettings, listFeaturedProducts } from "@/lib/db-data";
import { SampleDataNotice } from "@/components/site/sample-data-notice";
import { HomeHero } from "@/components/home/hero";
import { ProductCollection } from "@/components/home/product-collection";
import { FarmToMarket } from "@/components/home/farm-to-market";
import { OurOriginSection } from "@/components/home/our-origin";
import { QualityAssuranceSection } from "@/components/home/quality-assurance-section";
import { GIRecognitionSection } from "@/components/home/gi-recognition-section";
import { FarmerNetworkSection } from "@/components/home/farmer-network-section";
import { BulkExportSection } from "@/components/home/bulk-export-section";
import { PackSizeShowcase } from "@/components/home/pack-size-showcase";
import { FinalCTASection } from "@/components/home/final-cta-section";
import { ContactStrip } from "@/components/home/contact-strip";

export const metadata: Metadata = {
  title: "AVRELLE AGRO — Buy Mithila Makhana Online | Wholesale Fox Nuts Manufacturer & Exporter Bihar",
  description:
    "Officially recognized Authorized User of Mithila Makhana (GI-696). Buy premium retail packs (100g, 200g, 500g, 1kg), 100% pure Makhana Powder (₹129), or submit bulk wholesale enquiries. Direct from Purnea, Bihar.",
  keywords: [
    "Buy Mithila Makhana Online",
    "Makhana Manufacturer Bihar",
    "Phool Makhana Wholesale Price",
    "Makhana Supplier in Purnea",
    "GI-696 Mithila Makhana",
    "Fox Nuts Export India",
    "Makhana Powder 100g Price",
    "Roasted Makhana Online",
    "Jumbo 6 Suta Makhana",
    "Raw Guria Seeds Bihar",
    "Best Makhana Brand",
  ],
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const [settings, featured] = await Promise.all([
    getSettings(),
    listFeaturedProducts(),
  ]);

  return (
    <>
      <SampleDataNotice />

      {/* Section 1: Hero Banner */}
      <HomeHero hero={settings.hero} />

      {/* Section 2: Product Collection (Raw, Graded, Roasted, Flavoured) */}
      <ProductCollection />

      {/* Section 3: From Farm to Market (6-Stage Visual Journey) */}
      <FarmToMarket />

      {/* Section 4: Our Origin (Rooted in Mithila) */}
      <OurOriginSection />

      {/* Section 5: Quality Assurance (Quality at Every Step) */}
      <QualityAssuranceSection />

      {/* Section 6: GI Recognition (Official GI-696 Logo & Statement) */}
      <GIRecognitionSection gi={settings.giRecognition} />

      {/* Section 7: Farmer Network (Growing Together) */}
      <FarmerNetworkSection />

      {/* Section 8: Bulk Supply & Exports (From Bihar to the World) */}
      <BulkExportSection />

      {/* Section 9: Final CTA */}
      <FinalCTASection />

      {/* Direct Contact & Support Strip */}
      <ContactStrip business={settings.business} />
    </>
  );
}
