import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Compass,
  GraduationCap,
  Layers,
  MessageSquareText,
  Target,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/data/products";
import { APPROACH_STEPS, SOLUTION_PILLARS } from "@/data/solutions";
import { ProductCard } from "@/components/products/ProductCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Radience | Digital Products, SaaS Platforms & Technology Solutions",
  description:
    "Discover Radience, an Indian technology and digital product company building SaaS platforms, business software and innovative digital solutions.",
  path: "/",
  keywords: [
    "Radience",
    "Radience Technologies",
    "Radience India",
    "digital product company in India",
    "SaaS platforms",
    "business software solutions",
    "Radience Group 4",
    "Education Technology India",
  ],
});

const PILLAR_ICONS = {
  "business-software-saas": Building2,
  "customer-engagement-technology": MessageSquareText,
  "education-technology": GraduationCap,
  "digital-platforms": Layers,
} as const;

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-grid-subtle">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-electric-50/60 to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-electric-100 bg-electric-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-electric-600">
                <span className="h-1.5 w-1.5 rounded-full bg-electric-500" aria-hidden="true" />
                Ideas into Innovation. Technology into Impact.
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
                Building Digital Products for a Smarter Tomorrow.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We transform ideas into meaningful digital experiences through technology,
                innovation and thoughtful product development. From business platforms to
                intelligent software solutions, Radience is focused on building technology
                that solves real-world problems.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/products/"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-electric-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-500"
                >
                  Explore Our Products
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-slate-50"
                >
                  Partner With Us
                </Link>
              </div>

              <p className="mt-8 text-xs font-medium tracking-wide text-slate-500">
                Corporate identity &middot; Digital products &middot; SaaS platforms &middot;
                Technology solutions
              </p>
            </div>

            {/* Architectural Product Portfolio Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-electric-600">
                      Radience Ecosystem
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-navy-900">
                      Digital Product Portfolio
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-navy-800">
                    radience.in
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  {PRODUCTS.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/products/${product.slug}/`}
                      className="group flex items-start justify-between gap-4 rounded-xl border border-electric-200/80 bg-electric-50/40 p-4 transition-all hover:border-electric-400 hover:bg-electric-50/70"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-navy-900 group-hover:text-electric-600">
                            {product.name}
                          </span>
                          <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-electric-600 ring-1 ring-electric-200">
                            {product.category}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {product.shortTagline}
                        </p>
                      </div>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-electric-600"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}

                  {SOLUTION_PILLARS.slice(0, 2).map((pillar) => (
                    <Link
                      key={pillar.slug}
                      href={`/solutions/#${pillar.slug}`}
                      className="group flex items-start justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all hover:border-electric-400 hover:bg-slate-50"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-navy-900 group-hover:text-electric-600">
                            {pillar.title}
                          </span>
                          <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200">
                            Capability
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {pillar.shortDescription}
                        </p>
                      </div>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-electric-600"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  Practical digital products built to help businesses, professionals, and
                  learners move forward.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Radience */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
                  About Radience
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                  Technology with a Purpose. Innovation with Direction.
                </h2>
              </div>
              <div className="space-y-5 text-base leading-relaxed text-slate-600 lg:col-span-7">
                <p>
                  Radience is a technology and digital product brand focused on creating
                  practical solutions for modern businesses and everyday challenges.
                </p>
                <p>
                  We believe technology should do more than simplify processes. It should
                  create opportunities, improve experiences and help people achieve more.
                </p>
                <p>
                  Our approach combines product thinking, engineering and continuous
                  innovation to develop digital experiences that deliver meaningful value.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about/"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-slate-50"
                  >
                    Discover Radience
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3. What We Build */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
                What We Build
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                Digital Innovation Across Multiple Domains
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Radience operates as a digital product company—designing and engineering
                software systems across business operations, customer communication, and
                digital learning.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTION_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.slug as keyof typeof PILLAR_ICONS] ?? Layers;
              return (
                <MotionReveal key={pillar.slug} delayMs={index * 60}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-electric-300">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-navy-900">{pillar.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {pillar.shortDescription}
                      </p>
                    </div>
                    <div className="mt-6 pt-3">
                      <Link
                        href={`/solutions/#${pillar.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-electric-600 hover:text-electric-700"
                      >
                        Learn more
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Products (Primary Focus) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
                  Our Products
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                  Technology Designed Around Real Needs
                </h2>
                <p className="mt-4 text-base text-slate-600">
                  Each product in our portfolio addresses a distinct real-world workflow,
                  clearly distinguishing Radience-owned platforms from partner initiatives.
                </p>
              </div>
              <Link
                href="/products/"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
              >
                Explore All Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          {PRODUCTS.length === 1 ? (
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <MotionReveal>
                  <ProductCard product={PRODUCTS[0]} />
                </MotionReveal>
              </div>
              <div className="lg:col-span-5">
                <MotionReveal delayMs={80}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-7">
                    <div>
                      <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900 ring-1 ring-slate-200">
                        Product Roadmap &amp; Partnerships
                      </span>
                      <h3 className="mt-5 text-xl font-bold text-navy-900">
                        Expanding the Radience Portfolio
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        Alongside Radience Group 4, we engineer business software, SaaS
                        platforms, and digital solutions designed around real operational
                        and learning challenges.
                      </p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                      <Link
                        href="/solutions/"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 ring-1 ring-slate-300 transition-colors hover:ring-navy-900"
                      >
                        Explore Solutions
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/contact/"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-electric-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
                      >
                        Partner With Us
                      </Link>
                    </div>
                  </div>
                </MotionReveal>
              </div>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {PRODUCTS.map((product, index) => (
                <MotionReveal key={product.slug} delayMs={index * 80}>
                  <ProductCard product={product} />
                </MotionReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Our Approach */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
                Our Approach
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                From Idea to Impact
              </h2>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((item, index) => (
              <MotionReveal key={item.step} delayMs={index * 60}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6">
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-electric-600">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-sm font-medium text-navy-800">{item.description}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Vision & Our Mission */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <MotionReveal>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/80 p-8 sm:p-10">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-electric-600">
                  Our Vision
                </p>
                <h2 className="mt-2 text-2xl font-bold text-navy-900">
                  Accessible, Efficient Digital Futures
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  To build meaningful digital products that make technology more accessible,
                  businesses more efficient and everyday experiences better.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delayMs={80}>
              <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/80 p-8 sm:p-10">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-500 text-white">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-electric-600">
                  Our Mission
                </p>
                <h2 className="mt-2 text-2xl font-bold text-navy-900">
                  Engineering Useful, Scalable Software
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  To turn innovative ideas into useful, reliable and scalable digital
                  solutions through engineering, creativity and continuous improvement.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 7. Contact CTA */}
      <ContactCtaSection />
    </>
  );
}
