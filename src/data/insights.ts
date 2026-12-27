export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  summary: string;
  keywords: string[];
  relatedProductSlug?: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "building-accessible-edtech-for-competitive-exams",
    title: "Building Accessible Digital Platforms for Competitive Exam Preparation",
    category: "Education Technology",
    readingTime: "4 min read",
    summary:
      "How mobile-first speed, structured practice pathways, and distraction-free design support learners preparing for competitive examinations.",
    keywords: [
      "online exam preparation platform",
      "competitive exam app",
      "EdTech India",
      "Radience Group 4",
    ],
    relatedProductSlug: "group-4",
    sections: [
      {
        heading: "Clarity over clutter in learning software",
        paragraphs: [
          "Learners preparing for competitive examinations spend hours engaging with study material and practice assessments. Interfaces overloaded with visual noise or slow page transitions work against sustained focus.",
          "Good EdTech product design respects the learner's attention by making navigation predictable, typography readable, and study progress easy to follow.",
        ],
      },
      {
        heading: "Designing for real-world devices and connectivity",
        paragraphs: [
          "Across India, learners frequently access exam preparation tools on mid-range smartphones and varying network speeds. Performance optimization and responsive layouts are foundational accessibility features, not optional polish.",
        ],
        bullets: [
          "Lightweight pages that load reliably on mobile networks",
          "Clear categorization of topics, practice sets, and revision materials",
          "Consistent cross-device layouts between mobile and desktop",
        ],
      },
      {
        heading: "The Radience Group 4 approach",
        paragraphs: [
          "Radience Group 4 is built around these principles—offering competitive exam aspirants a focused, structured digital preparation environment.",
        ],
      },
    ],
  },
  {
    slug: "product-company-mindset-from-idea-to-impact",
    title: "From Idea to Impact: How a Product Mindset Shapes Better Business Software",
    category: "Product Engineering",
    readingTime: "5 min read",
    summary:
      "Why treating software as an evolving digital product—rather than a one-off build—leads to stronger usability, maintainability, and business value.",
    keywords: [
      "digital product company",
      "SaaS product development",
      "business software solutions",
      "Radience Technologies",
    ],
    sections: [
      {
        heading: "Why product thinking matters",
        paragraphs: [
          "Many software projects stall because they focus exclusively on shipping a list of features without validating how real users work day to day. A product company starts by asking which workflows truly remove friction.",
        ],
      },
      {
        heading: "The four-stage Radience framework",
        paragraphs: [
          "Across our SaaS, business software, and EdTech initiatives, Radience follows a disciplined progression: Understand, Strategize, Build, and Improve.",
        ],
        bullets: [
          "Understand: Identify real problems and opportunities before committing to architecture.",
          "Strategize: Plan the right product scope and scalable technical stack.",
          "Build: Develop reliable, fast, and user-friendly digital experiences.",
          "Improve: Continuously evolve through feedback and engineering discipline.",
        ],
      },
    ],
  },
  {
    slug: "designing-practical-saas-for-growing-indian-businesses",
    title: "Designing Practical SaaS Platforms for Growing Businesses in India",
    category: "Business Software & SaaS",
    readingTime: "4 min read",
    summary:
      "Principles for creating focused business software and customer management tools that teams actually adopt without heavy operational overhead.",
    keywords: [
      "SaaS platforms India",
      "business software solutions",
      "CRM software",
      "Radience",
    ],
    sections: [
      {
        heading: "Simplicity drives daily software adoption",
        paragraphs: [
          "Enterprise software often fails smaller and mid-sized teams not because it lacks features, but because everyday workflows require too many steps.",
          "Practical SaaS design prioritizes fast onboarding, clear data hierarchies, and interfaces that mirror how teams naturally collaborate.",
        ],
      },
      {
        heading: "Core principles in business platform engineering",
        paragraphs: [
          "Building reliable business software requires balancing flexibility with operational clarity.",
        ],
        bullets: [
          "Role-aware dashboards that highlight immediate next actions",
          "Clean API and database boundaries that support steady feature evolution",
          "Mobile-ready layouts for teams working across office and field environments",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((article) => article.slug === slug);
}
