import Link from "next/link";
import { ShoppingBag, Mail, ArrowRight, Sparkles } from "lucide-react";

export function FinalCTASection() {
  return (
    <section className="bg-ivory-50 py-16 sm:py-20 lg:py-24 border-b border-beige-200">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-3xl border border-gold-500/30 bg-gradient-to-br from-white via-ivory-100 to-white p-8 sm:p-12 lg:p-16 text-center shadow-sm">
          
          {/* Subtle background glow */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[500px] rounded-full bg-gold-200/40 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-800">
              <Sparkles className="h-3.5 w-3.5 text-gold-600" />
              <span>Direct From Source &middot; Mithila Makhana</span>
            </div>

            <h2 className="mt-5 font-serif text-[30px] sm:text-[40px] lg:text-[48px] font-bold text-charcoal-900 leading-tight">
              Let&apos;s Bring the Goodness of Makhana to More Tables.
            </h2>
            <span className="ornament-line mt-3 block mx-auto" aria-hidden="true" />

            <p className="mt-5 text-[16px] sm:text-[18px] text-muted-grey max-w-2xl mx-auto leading-relaxed">
              Whether you are looking for pure everyday healthy snacking or dependable commercial wholesale supply, Avrelle delivers authentic Bihar fox nuts with guaranteed quality and complete origin traceability.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href="/shop"
                className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2 !py-3.5 !px-8 !text-[13px] shadow-sm hover:shadow"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Explore Products</span>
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

            {/* Trust badge footer */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-[12px] text-muted-grey border-t border-beige-200/80 pt-6">
              <span>&check; 100% Naturally Popped</span>
              <span>&check; Sub-3% Moisture Tested</span>
              <span>&check; GI-696 Authorized User</span>
              <span>&check; Direct Farmer Sourcing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

