import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ContactCtaSectionProps {
  title?: string;
  description?: string;
}

export function ContactCtaSection({
  title = "Let's Build Something Meaningful",
  description = "Have an idea, a business challenge or an opportunity to collaborate? Let's explore what technology can make possible.",
}: ContactCtaSectionProps) {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-white shadow-lg sm:px-12 sm:py-16 lg:px-16">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-electric-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-electric-400">
                Work With Radience
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-xl bg-electric-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-electric-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/products/"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-navy-800/70 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-navy-800"
              >
                Explore Our Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
