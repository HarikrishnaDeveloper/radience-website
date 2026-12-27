import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | Radience",
  description:
    "Review the Terms and Conditions governing use of the Radience corporate website at radience.in.",
  path: "/terms-and-conditions/",
});

export default function TermsAndConditionsPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms-and-conditions/" },
          ]}
        />

        <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Governing access to and use of radience.in.
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-slate-600">
          <section>
            <h2 className="text-xl font-bold text-navy-900">1. Acceptance of Terms</h2>
            <p className="mt-2.5">
              By accessing or using radience.in, you agree to comply with these Terms and
              Conditions and applicable laws. If you do not agree with these terms, please
              discontinue use of this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">2. Intellectual Property</h2>
            <p className="mt-2.5">
              The &ldquo;Radience&rdquo; name, logo, visual design, copy, and original
              materials published on radience.in are the intellectual property of Radience
              unless otherwise noted. Product names, partner initiatives, or third-party
              marks referenced on this site remain the property of their respective owners.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">3. Informational Purpose</h2>
            <p className="mt-2.5">
              Content on this corporate website describes Radience&apos;s digital products,
              capabilities, and initiatives for informational purposes. Specific software
              subscriptions, service agreements, or partnerships are governed by separate
              written terms where applicable.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">4. Acceptable Use</h2>
            <p className="mt-2.5">
              You agree not to misuse the website, attempt unauthorized access to backend
              endpoints, or submit automated spam or misleading information through the
              enquiry form.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">5. Governing Law</h2>
            <p className="mt-2.5">
              These Terms and Conditions are governed by the laws of India. Questions
              regarding these terms may be submitted through our{" "}
              <Link href="/contact/" className="font-medium text-electric-600 hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
