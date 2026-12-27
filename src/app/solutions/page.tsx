import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { APPROACH_STEPS, SOLUTION_PILLARS } from "@/data/solutions";
import { PRODUCTS } from "@/data/products";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Technology Solutions & SaaS Capabilities | Radience",
  description:
    "Explore Radience's software and product engineering capabilities across Business Software & SaaS, Customer Engagement Technology, Education Technology, and Digital Platforms.",
  path: "/solutions/",
  keywords: [
    "business software solutions",
    "SaaS product development",
    "custom software development",
    "customer engagement technology",
    "education technology India",
  ],
});

export default function SolutionsPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Solutions", path: "/solutions/" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              Capabilities &amp; Solutions
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              Digital Innovation Across Multiple Domains
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Radience combines product strategy, interface design, and software engineering
              to build scalable SaaS platforms and business solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {SOLUTION_PILLARS.map((pillar, index) => {
              const linkedProducts = PRODUCTS.filter((p) =>
                pillar.relatedProductSlugs.includes(p.slug)
              );

              return (
                <article
                  key={pillar.slug}
                  id={pillar.slug}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50/60 p-8 sm:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <span className="text-xs font-bold uppercase tracking-widest text-electric-600">
                        0{index + 1} · Domain Focus
                      </span>
                      <h2 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl">
                        {pillar.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-slate-600">
                        {pillar.overview}
                      </p>

                      {linkedProducts.length > 0 ? (
                        <div className="mt-6">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Related Products
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {linkedProducts.map((prod) => (
                              <Link
                                key={prod.slug}
                                href={`/products/${prod.slug}/`}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-electric-500 hover:text-electric-600"
                              >
                                {prod.name}
                                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">
                        Key Focus Areas
                      </h3>
                      <ul className="mt-4 space-y-3.5">
                        {pillar.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-electric-600"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Delivery methodology */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              Product Lifecycle
            </p>
            <h2 className="mt-2 text-3xl font-bold text-navy-900">From Idea to Impact</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((item) => (
              <div key={item.step} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="text-sm font-bold text-electric-600">{item.step}</span>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-1.5 text-sm font-medium text-navy-800">{item.description}</p>
                <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
