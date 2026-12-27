import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { PRODUCT_GUIDES, getGuide, getGuidesForProduct } from "@/data/guides";
import type { GuideSection } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqList } from "@/components/products/FaqList";
import { GuideLinks } from "@/components/products/GuideLinks";
import { ProductAction } from "@/components/products/ProductAction";

interface GuidePageProps {
  params: Promise<{ slug: string; guide: string }>;
}

const UI_TEXT = {
  en: { answer: "Show answer", updated: "Updated", faqs: "Common questions", more: "More" },
  ta: { answer: "விடையைக் காண்க", updated: "புதுப்பிக்கப்பட்டது", faqs: "பொதுவான கேள்விகள்", more: "மேலும்" },
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_GUIDES.map((guide) => ({ slug: guide.productSlug, guide: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug, guide: guideSlug } = await params;
  const guide = getGuide(slug, guideSlug);
  if (!guide) return {};

  return buildPageMetadata({
    ...guide.seo,
    path: `/products/${slug}/${guide.slug}/`,
    locale: guide.language === "ta" ? "ta_IN" : "en_IN",
  });
}

export default async function ProductGuidePage({ params }: GuidePageProps) {
  const { slug, guide: guideSlug } = await params;
  const product = getProductBySlug(slug);
  const guide = getGuide(slug, guideSlug);
  if (!product || !guide) notFound();

  const text = UI_TEXT[guide.language];
  const path = `/products/${product.slug}/${guide.slug}/`;
  const updated = new Intl.DateTimeFormat(`${guide.language}-IN`, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(guide.updated));

  return (
    <>
      <article lang={guide.language}>
        <header className="bg-electric-100 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Products", path: "/products/" },
                { name: product.name, path: `/products/${product.slug}/` },
                { name: guide.label, path },
              ]}
            />
            <h1 className="text-3xl font-bold tracking-tight text-balance text-navy-900 sm:text-5xl sm:leading-tight">
              {guide.heading}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{guide.intro}</p>
            <p className="mt-4 text-sm text-slate-500">
              {text.updated}: <time dateTime={guide.updated}>{updated}</time>
            </p>
          </div>
        </header>

        <div className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-4xl space-y-14 px-4 sm:px-6 lg:px-8">
            {guide.sections.map((section) => (
              <Section key={section.heading} section={section} answerLabel={text.answer} />
            ))}
            <FaqList heading={text.faqs} faqs={guide.faqs} />
            <ProductAction product={product} />
          </div>
        </div>
      </article>

      <GuideLinks
        heading={`${text.more}: TNPSC Group 4`}
        guides={getGuidesForProduct(product.slug).filter((g) => g.slug !== guide.slug)}
      />
    </>
  );
}

function Section({ section, answerLabel }: { section: GuideSection; answerLabel: string }) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{section.heading}</h2>

      {section.table ? (
        <div
          className="mt-5 overflow-x-auto rounded-xl border border-slate-200"
          tabIndex={0}
          role="region"
          aria-label={section.table.caption}
        >
          <table className="w-full min-w-md text-left text-sm text-slate-700">
            <caption className="sr-only">{section.table.caption}</caption>
            <thead className="bg-electric-50 text-navy-900">
              <tr>
                {section.table.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row.join("|")} className="border-t border-slate-200 align-top">
                  {row.map((cell, i) => (
                    <td key={i} className="px-4 py-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mt-4 text-base leading-relaxed text-slate-600">
          {paragraph}
        </p>
      ))}

      {section.bullets ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
          {section.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}

      {section.questions ? (
        <ol className="mt-6 space-y-8">
          {section.questions.map((q, index) => (
            <li key={q.id} className="border-t border-slate-200 pt-6">
              <p className="text-sm text-slate-500">{q.subject}</p>
              <h3 className="mt-1 text-lg font-semibold text-navy-900">
                {index + 1}. {q.question}
              </h3>
              <ul className="mt-3 grid gap-2 text-base text-slate-700 sm:grid-cols-2">
                {q.options.map((option, i) => (
                  <li key={option}>
                    ({"ABCD"[i]}) {option}
                  </li>
                ))}
              </ul>
              <details className="mt-4">
                <summary className="cursor-pointer text-sm font-semibold text-electric-600 hover:text-electric-700">
                  {answerLabel}
                </summary>
                <p className="mt-2 text-base leading-relaxed text-slate-700">
                  <strong className="text-navy-900">
                    ({q.answer}) {q.options["ABCD".indexOf(q.answer)]}.
                  </strong>{" "}
                  {q.explanation}
                </p>
              </details>
            </li>
          ))}
        </ol>
      ) : null}

      {section.links ? (
        <ul className="mt-5 space-y-2">
          {section.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-electric-600 hover:text-electric-700"
              >
                {link.label}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
