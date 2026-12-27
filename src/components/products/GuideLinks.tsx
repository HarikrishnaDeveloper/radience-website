import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductGuide } from "@/data/guides";

interface GuideLinksProps {
  heading: string;
  guides: ProductGuide[];
}

export function GuideLinks({ heading, guides }: GuideLinksProps) {
  if (guides.length === 0) return null;

  return (
    <section className="border-t border-slate-200 bg-electric-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{heading}</h2>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.slug} className="border-t border-electric-200">
              <Link
                href={`/products/${guide.productSlug}/${guide.slug}/`}
                className="group flex h-full items-center justify-between gap-6 py-5"
              >
                <span>
                  <span
                    lang={guide.language}
                    className="block text-lg font-bold text-navy-900 group-hover:text-electric-600"
                  >
                    {guide.label}
                  </span>
                  <span lang="en" className="mt-1 block text-sm text-slate-600">
                    {guide.cardDescription}
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-electric-500" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
