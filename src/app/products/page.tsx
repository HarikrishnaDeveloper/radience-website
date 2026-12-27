import React from "react";
import type { Metadata } from "next";
import { Info } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/data/products";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Products & Platforms | Radience",
  description:
    "Explore Radience's digital product portfolio including Radience Group 4, our competitive examination preparation platform, and our product engineering capabilities.",
  path: "/products/",
  keywords: [
    "Radience products",
    "Radience Group 4",
    "EdTech platform India",
    "SaaS platforms India",
    "digital product portfolio",
  ],
});

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Products", path: "/products/" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              Product Portfolio
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              Technology Designed Around Real Needs
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Explore the digital learning platforms and software products built within the
              Radience ecosystem.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductsExplorer products={PRODUCTS} />

          {/* Clear ownership distinction */}
          <div className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-start gap-3.5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-electric-600" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-navy-900">
                  Product Ownership &amp; Portfolio Structure
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Radience clearly identifies each entry in its portfolio—distinguishing
                  core software products owned and built by Radience from partner platforms
                  and specialized digital initiatives. Each product maintains its own focused
                  experience while sharing Radience&apos;s engineering standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection
        title="Interested in a Product or Partnership?"
        description="Connect with our team to discuss product enquiries, platform collaborations, or custom business software initiatives."
      />
    </>
  );
}
