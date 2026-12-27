import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Radience",
  description:
    "Read the Privacy Policy for radience.in explaining how Radience handles website enquiries, technical logs, and user privacy.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy/" },
          ]}
        />

        <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Applies to the corporate website radience.in operated by Radience.
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-slate-600">
          <section>
            <h2 className="text-xl font-bold text-navy-900">1. Overview</h2>
            <p className="mt-2.5">
              Radience respects your privacy and is committed to protecting personal
              information shared through our corporate website at radience.in. Individual
              products and platforms within the Radience ecosystem may maintain separate
              product-specific privacy notices tailored to their services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">2. Information You Provide</h2>
            <p className="mt-2.5">
              When you submit an enquiry through our contact form, we collect the details
              you choose to share—such as your name, email address, phone number, company
              name, enquiry subject, and message—solely to evaluate and respond to your
              request.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">3. Technical &amp; Analytics Data</h2>
            <p className="mt-2.5">
              Standard server logs and optional analytics tools (when enabled) may record
              non-sensitive technical metadata such as browser type, referring pages, and
              device viewport information to maintain site reliability and improve usability.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">4. Data Sharing &amp; Retention</h2>
            <p className="mt-2.5">
              We do not sell personal contact enquiry data to third parties. Information is
              retained only as long as reasonably necessary to respond to business
              enquiries, fulfill legal obligations, or maintain operational security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy-900">5. Contact Regarding Privacy</h2>
            <p className="mt-2.5">
              If you have questions about this Privacy Policy or wish to request updates or
              deletion of enquiry information you submitted, please reach out via our{" "}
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
