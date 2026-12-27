import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { INSIGHTS } from "@/data/insights";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Insights & Product Guides | Radience",
  description:
    "Read Radience insights on SaaS product engineering, practical business software, and accessible EdTech systems.",
  path: "/insights/",
  keywords: [
    "Radience insights",
    "SaaS product development India",
    "EdTech platform design",
    "business software insights",
  ],
});

export default function InsightsPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights/" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              Insights &amp; Guides
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              Perspectives on Digital Products &amp; Practical Engineering
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Notes and guides from our product work across SaaS platforms, business
              software workflows, and education technology systems.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {INSIGHTS.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-xs transition-all hover:-translate-y-0.5 hover:border-electric-400 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-electric-50 px-3 py-1 text-xs font-semibold text-electric-600">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold leading-snug text-navy-900 group-hover:text-electric-600 sm:text-2xl">
                    <Link href={`/insights/${article.slug}/`}>{article.title}</Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <Link
                    href={`/insights/${article.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors group-hover:text-electric-600"
                  >
                    Read Article
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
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
