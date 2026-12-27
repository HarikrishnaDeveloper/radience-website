import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { INDUSTRIES } from "@/data/industries";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries We Serve | Radience",
  description:
    "Discover how Radience supports education initiatives, service businesses, customer-facing teams, and emerging digital ventures with practical software products.",
  path: "/industries/",
  keywords: [
    "business software industries",
    "SaaS for service businesses",
    "EdTech platforms",
    "Radience industries",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Industries", path: "/industries/" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              Industries &amp; Sectors
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              Practical Digital Products Across Real Sectors
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Radience builds technology around the operational realities of businesses,
              service teams, and learners.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {INDUSTRIES.map((industry) => (
              <article
                key={industry.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-xs"
              >
                <div>
                  <span className="inline-flex rounded-full bg-electric-50 px-3 py-1 text-xs font-semibold text-electric-600">
                    {industry.relevantSolutionTitle}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold text-navy-900">{industry.name}</h2>
                  <p className="mt-1.5 text-sm font-medium text-navy-800">
                    {industry.headline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {industry.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                    {industry.challengesAddressed.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-electric-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Related:
                  </span>
                  {industry.relevantProducts.length > 0 ? (
                    industry.relevantProducts.map((prod) => (
                      <Link
                        key={prod.slug}
                        href={`/products/${prod.slug}/`}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-electric-50 hover:text-electric-600"
                      >
                        {prod.name}
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ))
                  ) : (
                    <Link
                      href={`/solutions/#${industry.relevantSolutionSlug}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-electric-50 hover:text-electric-600"
                    >
                      {industry.relevantSolutionTitle}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
