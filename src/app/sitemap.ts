import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-config";
import { PRODUCTS } from "@/data/products";
import { PRODUCT_GUIDES } from "@/data/guides";
import { INSIGHTS } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/products/", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/solutions/", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/industries/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/insights/", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/careers/", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/privacy-policy/", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms-and-conditions/", priority: 0.4, changeFrequency: "yearly" as const },
  ];

  const productRoutes = PRODUCTS.map((product) => ({
    url: absoluteUrl(`/products/${product.slug}/`),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const guideRoutes = PRODUCT_GUIDES.map((guide) => ({
    url: absoluteUrl(`/products/${guide.productSlug}/${guide.slug}/`),
    lastModified: guide.updated,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const insightRoutes = INSIGHTS.map((article) => ({
    url: absoluteUrl(`/insights/${article.slug}/`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...productRoutes,
    ...guideRoutes,
    ...insightRoutes,
  ];
}
