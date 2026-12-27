export type ProductOwnership =
  | "Radience Product"
  | "Partner Platform"
  | "Independent Brand Initiative";

export type ProductCategory =
  | "EdTech"
  | "Business Software & SaaS"
  | "Digital Platforms";

export interface ProductItem {
  slug: string;
  name: string;
  shortTagline: string;
  category: ProductCategory;
  domainLabel: string;
  ownershipType: ProductOwnership;
  ownershipNote: string;
  summary: string;
  homepageDescription: string;
  overview: string[];
  focusAreas: {
    title: string;
    description: string;
  }[];
  designedFor: string[];
  relatedSolutionSlug: string;
  externalUrl?: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    applicationCategory: string;
  };
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: "group-4",
    name: "Radience Group 4",
    shortTagline: "Digital learning and competitive examination preparation platform.",
    category: "EdTech",
    domainLabel: "EdTech · Exam Preparation",
    ownershipType: "Radience Product",
    ownershipNote:
      "Owned and developed by Radience under its Education Technology product vertical.",
    summary:
      "A digital learning platform focused on competitive examination preparation.",
    homepageDescription:
      "A digital learning platform focused on competitive examination preparation.",
    overview: [
      "Learners preparing for competitive examinations need structured study pathways, consistent practice, and clear feedback without unnecessary distraction.",
      "Radience Group 4 brings focused digital learning workflows to competitive exam aspirants, combining accessible interface design with disciplined preparation tools.",
    ],
    focusAreas: [
      {
        title: "Structured Exam Preparation",
        description:
          "Organize study modules and practice material around clear examination milestones and topics.",
      },
      {
        title: "Accessible Learning Experience",
        description:
          "Designed to load quickly and remain straightforward across mobile and desktop devices.",
      },
      {
        title: "Focused Practice Workflows",
        description:
          "Help learners build consistency through clear assessment and revision experiences.",
      },
      {
        title: "Scalable EdTech Architecture",
        description:
          "Built on reliable web and API foundations so content and learning workflows remain responsive.",
      },
    ],
    designedFor: [
      "Competitive examination aspirants seeking structured digital preparation",
      "Learners accessing study workflows across mobile and desktop devices",
      "Education initiatives focused on accessible, distraction-free preparation",
    ],
    relatedSolutionSlug: "education-technology",
    externalUrl: process.env.NEXT_PUBLIC_GROUP4_URL?.trim() || undefined,
    seo: {
      title: "Radience Group 4 | Competitive Exam Preparation Platform — Radience",
      description:
        "Radience Group 4 is a digital learning platform focused on structured, accessible competitive examination preparation.",
      keywords: [
        "Radience Group 4",
        "online exam preparation platform",
        "competitive exam app",
        "EdTech India",
        "Radience EdTech",
      ],
      applicationCategory: "EducationalApplication",
    },
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
