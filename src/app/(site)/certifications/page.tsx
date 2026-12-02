import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  ExternalLink,
  Download,
  FileText,
  Eye,
  CheckCircle2,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Certifications & Statutory Compliance | AVRELLE AGRO PVT LTD",
  description:
    "Review AVRELLE AGRO's verified corporate registrations: Certificate of Incorporation (CIN), GST Registration (GSTIN), MSME Udyog Aadhaar, DPIIT Startup Recognition, and Mithila Makhana GI-696 compliance.",
  alternates: {
    canonical: "/certifications",
  },
};

interface OfficialDocument {
  id: string;
  title: string;
  docType: string;
  regLabel: string;
  regNo: string;
  issuedBy: string;
  issueDate: string;
  fileUrl: string;
  fileName: string;
}

const OFFICIAL_DOCUMENTS: OfficialDocument[] = [
  {
    id: "coi",
    title: "Certificate of Incorporation",
    docType: "Corporate Registration",
    regLabel: "CIN",
    regNo: "U01100BR2018PTC038383",
    issuedBy: "Ministry of Corporate Affairs (RoC)",
    issueDate: "06 June 2018",
    fileUrl: "/CERTIFICATE_OF_INCORPORATION.PDF",
    fileName: "Avrelle-Agro-Certificate-of-Incorporation.pdf",
  },
  {
    id: "gst",
    title: "GST Registration Certificate",
    docType: "Form GST REG-06",
    regLabel: "GSTIN",
    regNo: "10AAQCA9895A1ZK",
    issuedBy: "Goods & Services Tax Network, Govt. of India",
    issueDate: "28 March 2019",
    fileUrl: "/Avrelle_agro_gst_certificate.pdf",
    fileName: "Avrelle-Agro-GST-Certificate.pdf",
  },
  {
    id: "msme",
    title: "MSME Registration Certificate",
    docType: "Udyog Aadhaar (Manufacturing)",
    regLabel: "UAM No.",
    regNo: "BR20A0032961",
    issuedBy: "Ministry of MSME, Govt. of India",
    issueDate: "11 February 2019",
    fileUrl: "/MSME_CERTIFICATE.pdf",
    fileName: "Avrelle-Agro-MSME-Certificate.pdf",
  },
  {
    id: "dpiit",
    title: "Certificate of Recognition",
    docType: "Startup India / DPIIT",
    regLabel: "Certificate No.",
    regNo: "DIPP44906",
    issuedBy: "Dept. for Promotion of Industry & Internal Trade",
    issueDate: "09 September 2019",
    fileUrl: "/Certificate_Of_Recognition.pdf",
    fileName: "Avrelle-Agro-DPIIT-Certificate-of-Recognition.pdf",
  },
  {
    id: "gi",
    title: "Mithila Makhana GI Certificate",
    docType: "GI-696 Authorized User (Class 29)",
    regLabel: "AU No. / Cert No.",
    regNo: "AU/48155/GI/696/76 · Cert. 43250",
    issuedBy: "Geographical Indications Registry, Chennai",
    issueDate: "18 June 2025 (Sealed 25 March 2026)",
    fileUrl: "/GI_Certificate.pdf",
    fileName: "Avrelle-Agro-Mithila-Makhana-GI-Certificate.pdf",
  },
];

interface CertificationCard {
  category: string;
  title: string;
  authority: string;
  description: string;
  status: string;
  regNo: string;
  validity: string;
  badge: string;
  verified: boolean;
  verificationLink: string | null;
  documentUrl?: string | null;
  documentLabel?: string;
}

const CERTIFICATIONS: CertificationCard[] = [
  {
    category: "Corporate & Tax Compliance",
    title: "Ministry of Corporate Affairs (MCA) Incorporation",
    authority: "Registrar of Companies (RoC), Ministry of Corporate Affairs, Government of India",
    description:
      "Legally incorporated Private Limited corporate entity under the Companies Act, 2013 (incorporated 06 June 2018), operating agro-processing and trade headquarters in Bihar.",
    status: "Verified Incorporated Private Limited Company",
    regNo: "CIN: U01100BR2018PTC038383",
    validity: "Permanent Corporate Entity",
    badge: "Verified Document",
    verified: true,
    verificationLink: "https://www.mca.gov.in",
    documentUrl: "/CERTIFICATE_OF_INCORPORATION.PDF",
    documentLabel: "Certificate of Incorporation (PDF)",
  },
  {
    category: "Corporate & Tax Compliance",
    title: "Goods & Services Tax (GST) Registration",
    authority: "Goods and Services Tax Network (GSTN), Department of Revenue, Government of India",
    description:
      "Regular statutory GST registration (Form GST REG-06) enabling transparent inter-state and intra-state B2B billing, wholesale trade, and tax-compliant invoicing across India.",
    status: "Verified Active GSTIN",
    regNo: "GSTIN: 10AAQCA9895A1ZK",
    validity: "Valid from 28/03/2019",
    badge: "Verified Document",
    verified: true,
    verificationLink: "https://www.gst.gov.in",
    documentUrl: "/Avrelle_agro_gst_certificate.pdf",
    documentLabel: "GST Registration Certificate (PDF)",
  },
  {
    category: "Manufacturing & Enterprise Status",
    title: "MSME / Udyog Aadhaar Registration",
    authority: "Ministry of Micro, Small & Medium Enterprises (MSME), Government of India",
    description:
      "Registered food manufacturing enterprise under NIC 10793 (Processing of edible nuts), supporting structured agricultural processing and B2B vendor onboarding.",
    status: "Verified MSME Manufacturing Enterprise",
    regNo: "UAM No.: BR20A0032961",
    validity: "Active Enterprise Registration",
    badge: "Verified Document",
    verified: true,
    verificationLink: "https://udyamregistration.gov.in",
    documentUrl: "/MSME_CERTIFICATE.pdf",
    documentLabel: "MSME Certificate (PDF)",
  },
  {
    category: "Government Recognition",
    title: "DPIIT Startup India Certificate of Recognition",
    authority: "Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce & Industry",
    description:
      "Officially recognized by DPIIT under the Startup India initiative (Certificate DIPP44906) for innovation and modernization across Bihar's agricultural value chain.",
    status: "DPIIT Recognized Startup Entity",
    regNo: "Certificate No.: DIPP44906",
    validity: "Valid up to 10 years from incorporation (06/06/2018)",
    badge: "Verified Document",
    verified: true,
    verificationLink: "https://www.startupindia.gov.in/",
    documentUrl: "/Certificate_Of_Recognition.pdf",
    documentLabel: "Certificate of Recognition (PDF)",
  },
  {
    category: "Geographical Indication (GI Heritage)",
    title: "Mithila Makhana GI-696 Authorized User",
    authority: "Geographical Indications Registry, Chennai (Controller General of Patents, Designs & Trade Marks)",
    description:
      "Officially registered Authorized User of Mithila Makhana (GI-696, Class 29) under Section 17(3)(e) Certificate No. 43250, affirming regional authenticity and traditional Bihar origin.",
    status: "Verified Authorized User (Effective 18/06/2025)",
    regNo: "GI-696 · AU/48155/GI/696/76 (Cert. 43250)",
    validity: "Sealed 25 March 2026 · Active Statutory Recognition",
    badge: "Verified Document",
    verified: true,
    verificationLink: "https://ipindia.gov.in",
    documentUrl: "/GI_Certificate.pdf",
    documentLabel: "GI Authorized User Certificate (PDF)",
  },
  {
    category: "Food Safety & Standards",
    title: "FSSAI Food Business Operator Licence",
    authority: "Food Safety and Standards Authority of India (FSSAI)",
    description:
      "Mandatory statutory food licensing governing hygienic manufacturing, processing, storage, packaging, and commercial distribution of makhana nuts.",
    status: "Active Corporate Registration",
    regNo: "[FSSAI Licence Number to be displayed upon verification]",
    validity: "Subject to verified certificate validity",
    badge: "Food Safety",
    verified: false,
    verificationLink: "https://foscos.fssai.gov.in",
  },
  {
    category: "International Trade & Exports",
    title: "Import Export Code (IEC) & APEDA",
    authority: "DGFT & Agricultural and Processed Food Products Export Development Authority",
    description:
      "Statutory foreign-trade documentation supporting commercial customs clearance, phytosanitary coordination, and international container shipments.",
    status: "Export Compliance & RCMC Review",
    regNo: "[IEC / RCMC numbers posted upon trade desk audit]",
    validity: "Regulatory Export Cycle",
    badge: "Foreign Trade",
    verified: false,
    verificationLink: "https://www.dgft.gov.in",
  },
  {
    category: "Quality Management Systems",
    title: "ISO 22000 / HACCP Food Safety Framework",
    authority: "International Organization for Standardization / Accredited Certification Body",
    description:
      "Comprehensive Hazard Analysis Critical Control Point (HACCP) system monitoring physical, biological, and chemical hazards across all processing nodes.",
    status: "Quality Management Alignment",
    regNo: "[ISO / HACCP Audit Documentation in progress]",
    validity: "Audit Certification Cycle",
    badge: "Quality System",
    verified: false,
    verificationLink: null,
  },
];

export default function CertificationsPage() {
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
              <li className="font-medium text-charcoal-900">Certifications</li>
            </ol>
          </nav>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-800">
            <ShieldCheck className="h-3.5 w-3.5 text-gold-600" />
            Statutory Licences &amp; Verified Corporate Credentials
          </div>

          <h1 className="mt-4 max-w-3xl font-serif text-[34px] leading-tight text-charcoal-900 sm:text-[46px] font-bold">
            Certifications &amp; Official Documents
          </h1>
          <span className="ornament-line mt-3 block" aria-hidden="true" />
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted-grey">
            Full regulatory transparency for institutional buyers, importers, and consumers. Inspect or download verified corporate, tax, MSME, and government recognition documents of <strong>AVRELLE AGRO PRODUCTS PRIVATE LIMITED</strong>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#official-documents" className="btn-gold shadow-sm">
              Download Official Certificates
            </a>
            <Link href="/quality-assurance" className="btn-outline">
              Quality Assurance Protocols
            </Link>
            <Link href="/mithila-makhana-gi-recognition" className="btn-outline">
              GI-696 Recognition
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Download Official Document Vault */}
      <section id="official-documents" className="bg-white py-14 sm:py-16 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-eyebrow">Vendor Due-Diligence Kit</p>
            <h2 className="mt-2 font-serif text-[28px] text-charcoal-900 sm:text-[36px] font-bold">
              Verified Official Certificates (PDF)
            </h2>
            <p className="mt-2.5 text-[14.5px] text-muted-grey">
              Direct access to statutory corporate registration documents for vendor onboarding, tender compliance, and B2B procurement verification.
            </p>
            <span className="ornament-line mt-3.5 block mx-auto" aria-hidden="true" />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {OFFICIAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-beige-300 bg-ivory-50/70 p-5 shadow-xs transition-all hover:border-gold-500 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-beige-200 text-gold-700 shadow-xs">
                      <FileText className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold-50 border border-gold-500/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-800">
                      <CheckCircle2 className="h-3 w-3 text-gold-600" />
                      Verified PDF
                    </span>
                  </div>

                  <p className="mt-4 text-[10.5px] font-bold uppercase tracking-wider text-gold-700">
                    {doc.docType}
                  </p>
                  <h3 className="mt-0.5 font-serif text-[18px] font-bold text-charcoal-900 leading-snug">
                    {doc.title}
                  </h3>

                  <div className="mt-3 rounded-lg border border-beige-200 bg-white px-3 py-2 text-[12px]">
                    <span className="text-[10px] uppercase tracking-wider text-muted-grey block">
                      {doc.regLabel}
                    </span>
                    <span className="font-mono font-bold text-charcoal-900 break-all">
                      {doc.regNo}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[11.5px] text-muted-grey leading-relaxed">
                    <strong className="text-charcoal-800">Issued by:</strong> {doc.issuedBy}
                    <br />
                    <strong className="text-charcoal-800">Date:</strong> {doc.issueDate}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-beige-200 flex items-center gap-2">
                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold flex-1 !py-2 !px-3 text-[11.5px] flex items-center justify-center gap-1.5"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View PDF</span>
                  </a>
                  <a
                    href={doc.fileUrl}
                    download={doc.fileName}
                    className="btn-outline !py-2 !px-3 text-[11.5px] flex items-center justify-center gap-1"
                    title={`Download ${doc.title}`}
                    aria-label={`Download ${doc.title}`}
                  >
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Certification Grid */}
      <section className="bg-ivory-50 py-16 sm:py-24 border-b border-beige-200">
        <div className="section-shell">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-eyebrow">Regulatory Framework</p>
            <h2 className="mt-2 font-serif text-[30px] text-charcoal-900 sm:text-[38px] font-bold">
              Corporate Licences &amp; Authorizations
            </h2>
            <p className="mt-3 text-[15px] text-muted-grey">
              Comprehensive directory of our statutory registrations, government recognitions, and food safety compliance standards.
            </p>
            <span className="ornament-line mt-3.5 block mx-auto" aria-hidden="true" />
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-2xl border border-beige-300 bg-white p-7 shadow-sm transition-all hover:border-gold-500/50 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-beige-200 pb-3 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-800 bg-ivory-100 px-2.5 py-0.5 rounded border border-beige-200">
                      {cert.category}
                    </span>
                    <span
                      className={`text-[10.5px] font-semibold px-2.5 py-0.5 rounded border ${
                        cert.verified
                          ? "text-gold-800 bg-gold-50 border-gold-500/30"
                          : "text-muted-grey bg-ivory-50 border-beige-200"
                      }`}
                    >
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-[20px] font-bold text-charcoal-900 mt-2">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-muted-grey font-medium">
                    Issuing Authority: <span className="text-charcoal-900">{cert.authority}</span>
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted-grey">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-beige-200/80 bg-ivory-50/70 -mx-7 -mb-7 p-5 rounded-b-2xl space-y-2 text-[12.5px]">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-muted-grey">Registration / Reference:</span>
                    <span className="font-mono font-semibold text-charcoal-900 text-right">
                      {cert.regNo}
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-muted-grey">Regulatory Status:</span>
                    <span className="font-semibold text-charcoal-900">{cert.status}</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-muted-grey">Validity:</span>
                    <span className="text-charcoal-800">{cert.validity}</span>
                  </div>

                  {(cert.documentUrl || cert.verificationLink) && (
                    <div className="pt-3 mt-1 border-t border-beige-200/70 flex flex-wrap items-center justify-between gap-3">
                      {cert.documentUrl ? (
                        cert.documentUrl.startsWith("/") && !cert.documentUrl.endsWith(".pdf") && !cert.documentUrl.endsWith(".PDF") ? (
                          <Link
                            href={cert.documentUrl}
                            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold-800 hover:underline"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>{cert.documentLabel}</span>
                          </Link>
                        ) : (
                          <a
                            href={cert.documentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/40 bg-gold-50 px-3 py-1 text-[11.5px] font-semibold text-gold-900 hover:bg-gold-100 transition-colors"
                          >
                            <FileText className="h-3.5 w-3.5 text-gold-700" />
                            <span>{cert.documentLabel}</span>
                          </a>
                        )
                      ) : (
                        <span />
                      )}

                      {cert.verificationLink && (
                        <a
                          href={cert.verificationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-charcoal-800 hover:text-gold-700 hover:underline"
                        >
                          Verify Authority Portal <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Verification Protocol Notice */}
          <div className="mt-12 rounded-xl border border-dashed border-beige-400 bg-white p-6 text-center max-w-3xl mx-auto">
            <Building2 className="h-7 w-7 text-gold-700 mx-auto" />
            <h4 className="font-serif text-[17px] font-bold text-charcoal-900 mt-2">
              Corporate Document Verification Policy
            </h4>
            <p className="mt-1.5 text-[13px] text-muted-grey leading-relaxed">
              Verified statutory documents—including Mithila Makhana GI-696 Authorized User (<span className="font-mono text-charcoal-900">AU/48155/GI/696/76 · Cert. 43250</span>), MCA Incorporation (<span className="font-mono text-charcoal-900">U01100BR2018PTC038383</span>), GST Registration (<span className="font-mono text-charcoal-900">10AAQCA9895A1ZK</span>), MSME Certificate (<span className="font-mono text-charcoal-900">BR20A0032961</span>), and DPIIT Recognition (<span className="font-mono text-charcoal-900">DIPP44906</span>)—are published above for direct inspection. Additional export and food-safety audit certificates are furnished upon institutional buyer request.
            </p>
          </div>
        </div>
      </section>

      {/* CTA - Light & Premium Theme */}
      <section className="bg-ivory-100 text-charcoal-900 py-16 border-t border-beige-200">
        <div className="section-shell flex flex-col items-center text-center">
          <p className="text-eyebrow">Institutional Onboarding</p>
          <h2 className="mt-3 max-w-2xl font-serif text-[28px] text-charcoal-900 sm:text-[38px] font-bold">
            Require Additional Vendor Due-Diligence Documents?
          </h2>
          <span className="ornament-line mt-3 block" aria-hidden="true" />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-grey">
            Our corporate affairs desk provides complete vendor documentation kits, cancelled cheque/bank details, lab COAs, and formal proforma quotations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/bulk-supply" className="btn-gold shadow-sm">
              Request Vendor Packet &amp; RFQ
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact Compliance Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
