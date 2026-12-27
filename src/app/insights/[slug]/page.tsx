import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { INSIGHTS, getInsightBySlug } from "@/data/insights";
import { getProductBySlug } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { ArticleJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

interface InsightPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found | Radience Insights",
      description: "The requested insight article could not be found.",
      path: "/insights/",
    });
  }

  return buildPageMetadata({
    title: `${article.title} | Radience Insights`,
    description: article.summary,
    path: `/insights/${article.slug}/`,
    keywords: article.keywords,
    type: "article",
  });
}

export default async function InsightArticlePage({ params }: InsightPageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedProduct = article.relatedProductSlug
    ? getProductBySlug(article.relatedProductSlug)
    : undefined;

  return (
    <>
      <ArticleJsonLd article={article} />

      <article>
        <header className="border-b border-slate-200 bg-white bg-grid-subtle py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Insights", path: "/insights/" },
                { name: article.category, path: `/insights/${article.slug}/` },
              ]}
            />

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-electric-50 px-3 py-1 text-xs font-semibold text-electric-600">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTime}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
              {article.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-slate-600">{article.summary}</p>
          </div>
        </header>

        <div className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold text-navy-900">{section.heading}</h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {section.bullets ? (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            {relatedProduct ? (
              <div className="mt-14 rounded-2xl border border-electric-100 bg-electric-50/50 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
                  Related Radience Product
                </p>
                <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-xl font-bold text-navy-900">
                      {relatedProduct.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {relatedProduct.shortTagline}
                    </p>
                  </div>
                  <Link
                    href={`/products/${relatedProduct.slug}/`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
                  >
                    Explore {relatedProduct.name}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}

            <div className="mt-10 border-t border-slate-200 pt-8">
              <Link
                href="/insights/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-electric-600 hover:text-electric-700"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to All Insights
              </Link>
            </div>
          </div>
        </div>
      </article>

      <ContactCtaSection />
    </>
  );
}
