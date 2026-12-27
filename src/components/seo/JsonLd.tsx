import React from "react";
import { SITE_CONFIG, absoluteUrl } from "@/lib/site-config";
import type { ProductItem } from "@/data/products";
import type { InsightArticle } from "@/data/insights";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationAndWebsiteJsonLd() {
  const sameAs: string[] = [];

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: SITE_CONFIG.siteUrl,
    logo: absoluteUrl("/brand/di-tile.png"),
    slogan: SITE_CONFIG.tagline,
    description:
      "Radience is an Indian digital product company building learning apps for competitive exams, starting with Radience Group 4 for TNPSC Group 4, alongside business software and SaaS platforms.",
    ...(SITE_CONFIG.contact.email ? { email: SITE_CONFIG.contact.email } : {}),
    ...(SITE_CONFIG.contact.phone ? { telephone: SITE_CONFIG.contact.phone } : {}),
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.coreMessage,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
    </>
  );
}

export function SoftwareApplicationJsonLd({ product }: { product: ProductItem }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": product.platform === "Android" ? "MobileApplication" : "WebApplication",
    name: product.name,
    applicationCategory: product.seo.applicationCategory,
    operatingSystem: product.platform,
    description: product.summary,
    url: absoluteUrl(`/products/${product.slug}/`),
    creator: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
  };

  return <JsonLd data={schema} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };

  return <JsonLd data={schema} />;
}

export function ArticleJsonLd({ article }: { article: InsightArticle }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    url: absoluteUrl(`/insights/${article.slug}/`),
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/brand/di-tile.png"),
      },
    },
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/insights/${article.slug}/`),
    },
  };

  return <JsonLd data={schema} />;
}
