import React from "react";

interface FaqListProps {
  heading: string;
  faqs: { question: string; answer: string }[];
}

export function FaqList({ heading, faqs }: FaqListProps) {
  if (faqs.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">{heading}</h2>
      <dl className="mt-6 space-y-6">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <dt className="text-lg font-semibold text-navy-900">{faq.question}</dt>
            <dd className="mt-2 text-base leading-relaxed text-slate-600">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
