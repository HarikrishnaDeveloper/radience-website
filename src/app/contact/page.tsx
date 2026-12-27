import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Radience | Business Enquiries & Partnerships",
  description:
    "Get in touch with Radience for digital product enquiries, SaaS platforms, partnerships, or technology collaborations.",
  path: "/contact/",
  keywords: [
    "Contact Radience",
    "Radience partnerships",
    "business software enquiry India",
    "SaaS product enquiry",
  ],
});

export default function ContactPage() {
  const { email, phone, location } = SITE_CONFIG.contact;

  return (
    <>
      <section className="border-b border-slate-200 bg-white bg-grid-subtle py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact/" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-electric-600">
              Contact Radience
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
              Let&apos;s Build Something Meaningful
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Have an idea, a business challenge or an opportunity to collaborate? Share
              your enquiry with our team.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact details column (strictly env-driven) */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
                <h2 className="text-xl font-bold text-navy-900">Corporate Enquiries</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Use the enquiry form to reach Radience regarding our SaaS products,
                  technology collaborations, or corporate partnerships.
                </p>

                <dl className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-navy-900">Website</dt>
                      <dd className="text-slate-600">radience.in</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-navy-900">Region</dt>
                      <dd className="text-slate-600">{location}</dd>
                    </div>
                  </div>

                  {email ? (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-navy-900">Email</dt>
                        <dd>
                          <a
                            href={`mailto:${email}`}
                            className="text-electric-600 hover:underline"
                          >
                            {email}
                          </a>
                        </dd>
                      </div>
                    </div>
                  ) : null}

                  {phone ? (
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" aria-hidden="true" />
                      <div>
                        <dt className="font-semibold text-navy-900">Phone</dt>
                        <dd>
                          <a
                            href={`tel:${phone}`}
                            className="text-electric-600 hover:underline"
                          >
                            {phone}
                          </a>
                        </dd>
                      </div>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-navy-900 p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-electric-400">
                  Radience Brand Note
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {SITE_CONFIG.coreMessage}
                </p>
              </div>
            </div>

            {/* Interactive enquiry form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
