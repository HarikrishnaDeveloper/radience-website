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
  /** Search-focused page heading; the name stays the brand */
  headline: string;
  platform: "Android" | "Web";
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
  faqs: { question: string; answer: string }[];
  disclaimer?: string;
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
    headline: "TNPSC Group 4 Preparation App",
    platform: "Android",
    shortTagline: "Practice questions, mock tests and previous year papers in Tamil and English.",
    category: "EdTech",
    domainLabel: "TNPSC Group 4 · Exam Preparation",
    ownershipType: "Radience Product",
    ownershipNote:
      "Owned and developed by Radience as its first competitive-exam learning product.",
    summary:
      "Radience Group 4 helps you prepare for the TNPSC Group 4 exam with 10,000 practice questions, 20 previous year papers and timed mock tests.",
    homepageDescription:
      "TNPSC Group 4 practice questions, mock tests and previous year papers in Tamil and English.",
    overview: [
      "TNPSC Group 4 is one paper covering General Tamil, General Studies, and Aptitude and Mental Ability. Radience Group 4 follows the same structure, so every practice session relates to a part of the exam.",
      "Learn topic by topic with short sets and explanations. When you are ready, sit a real past paper against the clock and review what you missed.",
    ],
    focusAreas: [
      {
        title: "10,000 practice questions",
        description:
          "Fifteen subjects and 131 topics, each split into short stages with an explanation for every answer.",
      },
      {
        title: "20 previous year papers",
        description:
          "Real General Tamil, General Studies and General English papers from seven exams between 2012 and 2025.",
      },
      {
        title: "Timed mock tests",
        description:
          "Exam mode gives you 90 minutes for 100 questions, scores you in marks and lets you review every answer.",
      },
      {
        title: "Tamil and English",
        description:
          "Every practice question and explanation is in both languages. Switch at any time.",
      },
    ],
    designedFor: [
      "First-time TNPSC Group 4 candidates who want a clear place to start",
      "Repeat candidates working on speed and weak topics",
      "Tamil-medium and English-medium learners",
    ],
    faqs: [
      {
        question: "What is Radience Group 4?",
        answer:
          "It is an exam preparation app from Radience for the TNPSC Group 4 exam (Combined Civil Services Examination IV). It offers practice questions, mock tests and previous year papers.",
      },
      {
        question: "What is the TNPSC Group 4 exam pattern?",
        answer:
          "One objective paper of 200 questions for 300 marks in three hours: 100 questions in General Tamil, 75 in General Studies, and 25 in Aptitude and Mental Ability.",
      },
      {
        question: "Do I need an account to practise?",
        answer: "No. An account is optional.",
      },
    ],
    disclaimer:
      "Radience Group 4 is an independent preparation app. It is not affiliated with or endorsed by the Tamil Nadu Public Service Commission (TNPSC). Check tnpsc.gov.in for official notifications.",
    relatedSolutionSlug: "education-technology",
    externalUrl: process.env.NEXT_PUBLIC_GROUP4_URL?.trim() || undefined,
    seo: {
      title: "TNPSC Group 4 Preparation App | Radience Group 4",
      description:
        "Prepare for TNPSC Group 4 with 10,000 practice questions, timed mock tests and 20 previous year papers in Tamil and English. A Radience learning app.",
      keywords: [
        "TNPSC Group 4 preparation",
        "TNPSC Group 4 app",
        "TNPSC Group 4 exam preparation in Tamil",
        "Radience Group 4",
        "Group4",
      ],
      applicationCategory: "EducationalApplication",
    },
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
