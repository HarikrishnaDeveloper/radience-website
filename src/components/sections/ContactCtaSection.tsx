import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ParallaxLayer, ParallaxScene } from "@/components/mascot/Parallax";
import { Robot } from "@/components/mascot/Robot";

interface ContactCtaSectionProps {
  title?: string;
  description?: string;
}

export function ContactCtaSection({
  title = "Let's Build Something Meaningful",
  description = "Have an idea, a business challenge or an opportunity to collaborate? Let's explore what technology can make possible.",
}: ContactCtaSectionProps) {
  return (
    <ParallaxScene mode="enter" className="overflow-hidden bg-white pt-16 pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* The robot rises from behind the panel as the section scrolls in */}
        <div className="flex h-44 justify-end pr-2 sm:h-56 sm:pr-10 lg:h-64 lg:pr-16">
          <ParallaxLayer scroll={260} pointer={8} className="w-48 sm:w-60 lg:w-72">
            <Robot />
          </ParallaxLayer>
        </div>
        <div className="relative rounded-3xl bg-navy-900 px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold text-balance text-white sm:text-5xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-electric-100 sm:text-lg">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-electric-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/products/"
                className="inline-flex items-center gap-2 rounded-xl border border-electric-300/50 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Our Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </ParallaxScene>
  );
}
