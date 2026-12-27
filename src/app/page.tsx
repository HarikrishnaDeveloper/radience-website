import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/data/products";
import { APPROACH_STEPS, SOLUTION_PILLARS } from "@/data/solutions";
import { ProductCard } from "@/components/products/ProductCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { ApproachStory } from "@/components/mascot/ApproachStory";
import { LetterD, LetterDot } from "@/components/mascot/LogoShapes";
import { ParallaxLayer, ParallaxScene } from "@/components/mascot/Parallax";
import { Robot } from "@/components/mascot/Robot";

export const metadata: Metadata = buildPageMetadata({
  title: "Radience | Competitive Exam Learning Apps & Digital Products",
  description:
    "Radience builds learning apps for competitive exams, starting with Radience Group 4 for TNPSC Group 4, alongside business software and SaaS platforms.",
  path: "/",
  keywords: [
    "Radience",
    "Radience Technologies",
    "Radience India",
    "digital product company in India",
    "SaaS platforms",
    "business software solutions",
    "Radience Group 4",
    "competitive exam learning apps",
  ],
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero: the robot completes the "di" mark. The letter stands behind it, the dot hovers over its finger. */}
      <ParallaxScene className="relative overflow-hidden bg-electric-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-x-16 px-4 pt-14 sm:px-6 lg:min-h-[min(calc(100svh-4.5rem),50rem)] lg:grid-cols-12 lg:px-8 lg:pt-10">
          <div className="relative z-10 lg:order-2 lg:col-span-7 lg:self-center lg:pb-10">
            <h1 className="text-[2.6rem] leading-[1.05] font-extrabold text-balance text-navy-900 sm:text-6xl xl:text-7xl">
              Building Digital Products for a Smarter Tomorrow.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              We transform ideas into meaningful digital experiences through technology,
              innovation and thoughtful product development. From business platforms to
              intelligent software solutions, Radience is focused on building technology
              that solves real-world problems.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/products/"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-electric-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-500"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center rounded-xl border border-navy-900/30 px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-500"
              >
                Partner With Us
              </Link>
            </div>
          </div>

          <div className="relative mx-auto mt-16 w-[min(68vw,20rem)] sm:w-96 lg:order-1 lg:col-span-5 lg:mt-0 lg:w-full lg:max-w-[29rem]">
            <ParallaxLayer
              pointer={-22}
              scroll={190}
              className="absolute top-[-9%] left-[-20%] w-[108%]"
            >
              <LetterD className="block h-auto w-full" />
            </ParallaxLayer>
            <ParallaxLayer pointer={10} scroll={-50} className="relative -mb-3">
              <Robot priority />
            </ParallaxLayer>
            <ParallaxLayer
              pointer={14}
              scroll={-190}
              className="pointer-events-none absolute top-[27%] left-[89%] w-[18%]"
            >
              <LetterDot />
            </ParallaxLayer>
          </div>
        </div>
      </ParallaxScene>

      {/* 2. About Radience */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <h2 className="max-w-4xl text-4xl font-extrabold text-balance text-navy-900 sm:text-6xl">
              Technology with a Purpose. Innovation with Direction.
            </h2>
            <div className="mt-10 grid gap-8 text-base leading-relaxed text-slate-600 sm:text-lg md:grid-cols-2 lg:ml-auto lg:max-w-4xl lg:gap-12">
              <p>
                Radience is a technology and digital product brand focused on creating
                practical solutions for modern businesses and everyday challenges. We
                believe technology should do more than simplify processes. It should
                create opportunities, improve experiences and help people achieve more.
              </p>
              <div>
                <p>
                  Our approach combines product thinking, engineering and continuous
                  innovation to develop digital experiences that deliver meaningful value.
                </p>
                <Link
                  href="/about/"
                  className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-electric-600 underline decoration-electric-300 underline-offset-8 transition-colors hover:text-navy-900 hover:decoration-navy-900"
                >
                  Discover Radience
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3. What We Build */}
      <section className="bg-electric-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <h2 className="max-w-3xl text-3xl font-extrabold text-balance text-navy-900 sm:text-5xl">
              Digital Innovation Across Multiple Domains
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Radience operates as a digital product company, designing and engineering
              software systems across business operations, customer communication, and
              digital learning.
            </p>
          </MotionReveal>

          <ul className="mt-12 border-b border-electric-200">
            {SOLUTION_PILLARS.map((pillar) => (
              <li key={pillar.slug} className="border-t border-electric-200">
                <Link
                  href={`/solutions/#${pillar.slug}`}
                  className="group grid items-center gap-x-8 gap-y-2 py-7 transition-[padding,background-color] duration-300 hover:bg-navy-900 hover:px-6 focus-visible:bg-navy-900 focus-visible:px-6 focus-visible:outline-none md:grid-cols-[1fr_1fr_auto]"
                >
                  <h3 className="text-2xl font-bold text-navy-900 transition-colors group-hover:text-white group-focus-visible:text-white sm:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="text-base leading-relaxed text-slate-600 transition-colors group-hover:text-electric-100 group-focus-visible:text-electric-100">
                    {pillar.shortDescription}
                  </p>
                  <ArrowRight
                    className="hidden h-6 w-6 text-electric-500 transition-colors group-hover:text-white group-focus-visible:text-white md:block"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Featured Products (Primary Focus) */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-extrabold text-balance text-navy-900 sm:text-5xl">
                  Technology Designed Around Real Needs
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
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
                        Radience Group 4 is our first competitive-exam learning app. We plan
                        to add more exams and learning products, alongside our business
                        software and SaaS work.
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

      {/* 5. Our Approach: the robot presents each step */}
      <section className="bg-electric-700 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-14 text-4xl font-extrabold text-white sm:text-6xl">
            From Idea to Impact
          </h2>
          <ApproachStory steps={APPROACH_STEPS} />
        </div>
      </section>

      {/* 6. Our Vision & Our Mission */}
      <section className="bg-white pt-20 pb-8 sm:pt-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 md:grid-cols-2 md:gap-16 lg:px-8">
          <MotionReveal>
            <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">Our Vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 sm:text-xl">
              To build meaningful digital products that make technology more accessible,
              businesses more efficient and everyday experiences better.
            </p>
          </MotionReveal>
          <MotionReveal delayMs={80}>
            <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">Our Mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 sm:text-xl">
              To turn innovative ideas into useful, reliable and scalable digital solutions
              through engineering, creativity and continuous improvement.
            </p>
          </MotionReveal>
        </div>
      </section>

      {/* 7. Contact CTA */}
      <ContactCtaSection />
    </>
  );
}
