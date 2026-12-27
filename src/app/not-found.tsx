import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Robot } from "@/components/mascot/Robot";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <Robot className="mb-8 w-44" />
      <span className="rounded-full bg-electric-50 px-3.5 py-1 text-xs font-semibold text-electric-600">
        404 — Page Not Found
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        We couldn&apos;t find the page you requested.
      </h1>
      <p className="mt-4 max-w-lg text-base text-slate-600">
        The link may have moved or been updated. Explore Radience&apos;s corporate overview or
        digital product portfolio below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/products/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
        >
          Explore Products
        </Link>
      </div>
    </section>
  );
}
