import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { SOLUTION_PILLARS } from "@/data/solutions";
import { buildPageMetadata } from "@/lib/seo";
import { SoftwareApplicationJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductMockup } from "@/components/products/ProductMockup";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildPageMetadata({
      title: "Product Not Found | Radience",
      description: "The requested Radience product page could not be found.",
      path: "/products/",
    });
  }

  return buildPageMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: `/products/${product.slug}/`,
    keywords: product.seo.keywords,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedSolution = SOLUTION_PILLARS.find(
    (s) => s.slug === product.relatedSolutionSlug
  );
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <>
      <SoftwareApplicationJsonLd product={product} />

      <section className="border-b border-slate-200 bg-white bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Products", path: "/products/" },
              { name: product.name, path: `/products/${product.slug}/` },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-electric-50 px-3.5 py-1 text-xs font-semibold text-electric-600">
                  {product.domainLabel}
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
                  {product.ownershipType}
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
                {product.name}
              </h1>

              <p className="mt-4 text-lg font-medium text-navy-800">
                {product.shortTagline}
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {product.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact/?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-electric-600"
                >
                  Enquire About {product.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {product.externalUrl ? (
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
                  >
                    Visit Platform
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <p className="mt-6 text-xs text-slate-500">{product.ownershipNote}</p>
            </div>

            <div className="lg:col-span-6">
              <ProductMockup slug={product.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Focus Areas */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                Product Overview
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                {product.overview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">
                  Designed For
                </h3>
                <ul className="mt-4 space-y-3">
                  {product.designedFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-electric-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                Core Workflow Focus
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {product.focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                  >
                    <h3 className="text-lg font-bold text-navy-900">{area.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>

              {relatedSolution ? (
                <div className="mt-8 rounded-2xl border border-electric-100 bg-electric-50/50 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
                    Related Capability
                  </p>
                  <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-base font-bold text-navy-900">
                        {relatedSolution.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {relatedSolution.shortDescription}
                      </p>
                    </div>
                    <Link
                      href={`/solutions/#${relatedSolution.slug}`}
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-electric-700"
                    >
                      View Solution
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Other products navigation */}
      {otherProducts.length > 0 ? (
        <section className="border-t border-slate-200 bg-slate-50 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-navy-900">
                More in the Radience Portfolio
              </h2>
              <Link
                href="/products/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-electric-700"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All Products
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherProducts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/products/${other.slug}/`}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-electric-400"
                >
                  <div>
                    <span className="text-xs font-semibold text-electric-600">
                      {other.category}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-navy-900 group-hover:text-electric-600">
                      {other.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{other.shortTagline}</p>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-electric-600"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactCtaSection />
    </>
  );
}
