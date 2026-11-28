import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AVRELLE AGRO — Mithila Makhana Manufacturer, Exporter & Wholesale Supplier Bihar",
    template: "%s | AVRELLE AGRO",
  },
  description:
    "AVRELLE AGRO PRODUCTS PRIVATE LIMITED — Officially authorized processor, wholesale supplier, and exporter of GI-tagged Mithila Makhana (GI-696) from Purnea, Bihar. Buy premium raw, graded (4 to 6+ Suta), roasted, and pure powdered makhana online or in bulk container loads.",
  keywords: [
    "Mithila Makhana",
    "Buy Makhana Online",
    "Phool Makhana Wholesale Price",
    "Makhana Manufacturer in Bihar",
    "Makhana Supplier in Purnea",
    "Fox Nuts Exporters India",
    "Lotus Seeds Wholesale",
    "Mithila Makhana GI-696",
    "GI Tagged Makhana",
    "AU/48155/GI/696/76",
    "Authentic Bihar Makhana",
    "Raw Makhana Guria Seeds",
    "Graded Makhana 6 Suta Jumbo",
    "5 Suta Makhana Wholesale",
    "4 Suta Makhana Price",
    "Roasted Makhana 100g 500g 1kg",
    "Makhana Powder 100g",
    "Pure Fox Nut Powder Online",
    "Makhana Flour for Baby & Fitness",
    "Flavoured Makhana Snacks",
    "Makhana 8kg PP Bag Bulk Rate",
    "Makhana Processing Facility Purnea",
    "Makhana Rate Card Bihar Today",
    "Organic Fox Nuts Bulk Supply",
    "Makhana Container Export Kolkata Port",
    "Best Makhana Brand in India",
    "Avrelle Agro Products Private Limited",
  ],
  authors: [{ name: "AVRELLE AGRO PRODUCTS PRIVATE LIMITED", url: siteUrl }],
  creator: "AVRELLE AGRO PRODUCTS PRIVATE LIMITED",
  publisher: "AVRELLE AGRO PRODUCTS PRIVATE LIMITED",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "AVRELLE AGRO PRODUCTS PRIVATE LIMITED",
    title: "AVRELLE AGRO — Mithila Makhana Manufacturer, Exporter & Wholesale Supplier Bihar",
    description:
      "Officially recognized Authorized User of Mithila Makhana (GI-696). Processed and packaged in Purnea, Bihar with colour sorting and climate-controlled storage.",
    url: siteUrl,
    images: [
      {
        url: "/brand/hero_new.png",
        width: 1200,
        height: 630,
        alt: "AVRELLE AGRO — Mithila Makhana Agro Facility & Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AVRELLE AGRO — Premium Mithila Makhana from Bihar",
    description:
      "Authorized User of Mithila Makhana (GI-696). Processed and packed at our agro-industrial hub in Purnea, Bihar.",
    images: ["/brand/hero_new.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/brand/logo.jpeg" },
    ],
    shortcut: "/brand/logo.jpeg",
    apple: "/brand/logo.jpeg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
