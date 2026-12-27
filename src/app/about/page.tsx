import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Compass, Layers, ShieldCheck, Target } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { APPROACH_STEPS } from "@/data/solutions";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Radience | Indian Technology & Digital Product Company",
  description:
    "Learn about Radience—our mission, vision, product-first philosophy, and how we turn ideas into practical SaaS platforms, business software, and digital solutions.",
  path: "/about/",
  keywords: [
    "About Radience",
    "Radience Technologies",
    "Technology company in India",
    "digital product company",
  ],
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About", path: "/about/" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              About Radience
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              Technology with a Purpose. Innovation with Direction.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Radience is a technology and digital product company in India focused on
              creating practical software solutions for businesses, professionals, and
              learners.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Positioning */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                A Product Company Built Around Real-World Utility
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-slate-600 lg:col-span-7">
              <p>
                Rather than operating solely as a generic software vendor, Radience serves as
                the parent technology identity behind dedicated digital products, SaaS
                platforms, and focused sector initiatives.
              </p>
              <p>
                We believe technology should do more than simplify processes. It should
                create opportunities, improve experiences, and help people achieve more—whether
                that means supporting business operations, strengthening customer engagement,
                or preparing for competitive examinations.
              </p>
              <p>
                Our approach combines product thinking, software engineering, and continuous
                improvement to build digital platforms that remain dependable over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <MotionReveal>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-navy-900">Our Vision</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  To build meaningful digital products that make technology more accessible,
                  businesses more efficient and everyday experiences better.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delayMs={80}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-500 text-white">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-navy-900">Our Mission</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  To turn innovative ideas into useful, reliable and scalable digital
                  solutions through engineering, creativity and continuous improvement.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              How We Work
            </p>
            <h2 className="mt-2 text-3xl font-bold text-navy-900">From Idea to Impact</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <span className="text-sm font-bold text-electric-600">{step.step}</span>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="mt-1.5 text-sm font-medium text-navy-800">{step.description}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Transparency */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-electric-600">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Portfolio Clarity
                </div>
                <h2 className="mt-2 text-2xl font-bold text-navy-900">
                  Radience Products &amp; Partner Initiatives
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Radience clearly distinguishes digital products owned and developed directly
                  by Radience from independent brands, partner platforms, and specialized
                  initiatives across our portfolio.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href="/products/"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
                >
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  View Product Portfolio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
