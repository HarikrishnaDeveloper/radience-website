import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { PRODUCTS } from "@/data/products";
import { RadienceLogo } from "@/components/brand/RadienceLogo";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand overview */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Radience home">
              <RadienceLogo variant="light" showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.coreMessage}
            </p>
            <p className="mt-3 text-xs font-medium tracking-wide text-electric-400">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about/" className="transition-colors hover:text-white">
                  About Radience
                </Link>
              </li>
              <li>
                <Link href="/solutions/" className="transition-colors hover:text-white">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/industries/" className="transition-colors hover:text-white">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/insights/" className="transition-colors hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/careers/" className="transition-colors hover:text-white">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Digital Products
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products/" className="transition-colors hover:text-white">
                  All Products
                </Link>
              </li>
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}/`}
                    className="transition-colors hover:text-white"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/contact/" className="transition-colors hover:text-white">
                  Business Enquiries
                </Link>
              </li>
              {SITE_CONFIG.contact.email ? (
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
              ) : null}
              {SITE_CONFIG.contact.phone ? (
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phone}`}
                    className="transition-colors hover:text-white"
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                </li>
              ) : null}
              <li className="text-slate-400">{SITE_CONFIG.contact.location}</li>
            </ul>

            <h2 className="mt-7 text-xs font-semibold uppercase tracking-wider text-white">
              Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy/" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions/"
                  className="transition-colors hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>
            Corporate website &amp; digital product portfolio ·{" "}
            <span className="text-slate-300">radience.in</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
