import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { CAREER_AREAS, CAREER_PRINCIPLES } from "@/data/careers";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers at Radience | Build Practical Digital Products",
  description:
    "Explore opportunities to build SaaS platforms, customer engagement tools, and EdTech products with Radience in India.",
  path: "/careers/",
  keywords: [
    "Radience careers",
    "software engineering jobs India",
    "product design careers",
    "SaaS company careers",
  ],
});

export default function CareersPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Careers", path: "/careers/" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              Careers at Radience
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              Build Technology That Helps People Move Forward
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              We are a product-focused technology team interested in thoughtful engineering,
              clear interface design, and software that solves everyday operational and
              learning challenges.
            </p>
            <div className="mt-8">
              <Link
                href="/contact/?subject=Careers"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
              >
                Share Your Profile
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
              How We Approach Product Work
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAREER_PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-7"
              >
                <Sparkles className="h-5 w-5 text-electric-600" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-navy-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplines */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              Talent Disciplines
            </p>
            <h2 className="mt-2 text-3xl font-bold text-navy-900">
              Areas Where You Can Contribute
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Even when specific listings are not open, we welcome introductions from
              builders aligned with our product areas.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CAREER_AREAS.map((area) => (
              <div
                key={area.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs"
              >
                <div>
                  <span className="rounded-full bg-electric-50 px-3 py-1 text-xs font-semibold text-electric-600">
                    {area.domain}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-navy-900">{area.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {area.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {area.focusSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-slate-100 pt-4">
                  <Link
                    href={`/contact/?subject=${encodeURIComponent(`Careers — ${area.title}`)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-electric-700"
                  >
                    Connect About This Area
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection
        title="Interested in Building With Us?"
        description="Send us a note introducing your background, portfolio, or area of interest through our enquiry form."
      />
    </>
  );
}
