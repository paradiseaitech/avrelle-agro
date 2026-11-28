import { getSettings } from "@/lib/db-data";
import { CartProvider } from "@/components/cart/cart-context";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { FloatingSupport } from "@/components/site/floating-support";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function StorefrontLayout({ children }: { children: React.ReactNode }) {
  const { business } = await getSettings();

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "FoodEstablishment"],
        "@id": `${siteUrl}/#organization`,
        name: business.displayName || "AVRELLE AGRO PRODUCTS PRIVATE LIMITED",
        alternateName: ["AVRELLE AGRO", "Avrelle Makhana", "Avrelle Agro Pvt Ltd"],
        url: siteUrl,
        logo: `${siteUrl}/brand/logo.jpeg`,
        image: `${siteUrl}/brand/hero_new.png`,
        description:
          "AVRELLE AGRO PRODUCTS PRIVATE LIMITED is an authorized producer, processor, and exporter of authentic GI-tagged Mithila Makhana (GI-696) headquartered in Purnea, Bihar, India.",
        address: {
          "@type": "PostalAddress",
          streetAddress: business.addressLine || "Makhana Agro Hub",
          addressLocality: business.city || "Purnea",
          addressRegion: business.state || "Bihar",
          postalCode: "854301",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 25.7771,
          longitude: 87.4753,
        },
        telephone: business.phone,
        email: business.email,
        priceRange: "₹₹",
        award: "Authorized User of Mithila Makhana GI-696 (Certificate AU/48155/GI/696/76)",
        knowsAbout: [
          "Mithila Makhana",
          "Phool Makhana Processing",
          "Fox Nuts Cultivation",
          "GI-696 Quality Standards",
          "Makhana Exports India",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Makhana Product Range",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Raw Makhana (Guria Seeds)",
                description: "Naturally sun-dried and popped fox nuts sourced directly from Bihar's wetlands.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Graded Makhana (4 Suta to 6+ Jumbo)",
                description: "Precision-calibrated commercial and export grades sorted by diameter and density.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Roasted Makhana Retail Packs",
                description: "Slow hot-air roasted phool makhana in 100g, 200g, 400g, 500g, and 1kg airtight pouches.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "AVRELLE Pure Makhana Powder (100g)",
                description: "100% pure micro-milled fox nut flour for health smoothies, baby food, and gluten-free baking.",
                price: "129.00",
                priceCurrency: "INR",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "AVRELLE AGRO",
        description: "Official portal of AVRELLE AGRO — Mithila Makhana GI-696 Processor and Exporter",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/shop?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <CartProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <FloatingSupport phone={business.phone} whatsapp={business.whatsapp} />
    </CartProvider>
  );
}
