export const SITE_CONFIG = {
  brandName: "Radience",
  legalName: "Radience Technologies",
  tagline: "Ideas into Innovation. Technology into Impact.",
  coreMessage:
    "Radience builds practical digital products that help businesses, professionals and learners move forward.",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://radience.in").replace(/\/+$/, ""),
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || null,
    location: process.env.NEXT_PUBLIC_OFFICE_LOCATION?.trim() || "India",
  },
  integrations: {
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || undefined,
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || undefined,
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Products", href: "/products/" },
    { label: "Solutions", href: "/solutions/" },
    { label: "Industries", href: "/industries/" },
    { label: "Insights", href: "/insights/" },
    { label: "Careers", href: "/careers/" },
  ],
} as const;

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalized}`;
}
