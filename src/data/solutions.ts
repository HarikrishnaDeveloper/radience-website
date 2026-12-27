export interface SolutionPillar {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  capabilities: string[];
  relatedProductSlugs: string[];
}

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    slug: "business-software-saas",
    title: "Business Software & SaaS",
    shortDescription:
      "Developing digital platforms that help businesses manage customers, streamline operations and improve productivity.",
    overview:
      "Radience designs and engineers multi-tenant SaaS applications and internal business software built around real operational workflows rather than bloated templates.",
    capabilities: [
      "Multi-user web platforms and role-based operational dashboards",
      "Workflow automation for enquiries, onboarding, and recurring operations",
      "API-first backend architectures engineered for reliability and clarity",
      "Clean, responsive interfaces tailored for daily team adoption",
    ],
    relatedProductSlugs: [],
  },
  {
    slug: "customer-engagement-technology",
    title: "Customer Engagement Technology",
    shortDescription:
      "Building connected customer experiences through modern communication and relationship management tools.",
    overview:
      "Effective customer engagement depends on continuity. We build messaging-ready CRM workflows and communication interfaces that connect customer conversations directly to actionable team context.",
    capabilities: [
      "Structured customer inbox and relationship management workflows",
      "Contact lifecycle organization and follow-up tracking",
      "Consistent team handoffs across sales and service functions",
      "Practical notification and status visibility for customer-facing teams",
    ],
    relatedProductSlugs: [],
  },
  {
    slug: "education-technology",
    title: "Education Technology",
    shortDescription:
      "Creating accessible digital learning experiences and examination preparation platforms.",
    overview:
      "Digital learning platforms succeed when learners can focus without friction. We build structured EdTech systems prioritizing fast loading, mobile accessibility, and clear study flows.",
    capabilities: [
      "Competitive exam preparation portals and structured study modules",
      "Assessment, practice, and progress organization workflows",
      "Mobile-first interfaces designed for broad accessibility",
      "Content management and administration backends for educators",
    ],
    relatedProductSlugs: ["group-4"],
  },
  {
    slug: "digital-platforms",
    title: "Digital Platforms",
    shortDescription:
      "Transforming ideas into scalable, user-focused digital products.",
    overview:
      "From specialized web portals to custom operational tools, Radience engineers end-to-end digital products—turning core concepts into maintainable software systems.",
    capabilities: [
      "Product architecture, UX structure, and technical roadmapping",
      "Full-stack web and API development with modern TypeScript stacks",
      "Role-based portals, content administration, and customer workflows",
      "Iterative product refinement guided by real-world usage",
    ],
    relatedProductSlugs: ["group-4"],
  },
];

export const APPROACH_STEPS = [
  {
    step: "01",
    title: "Understand",
    description: "Identify real problems and opportunities.",
    detail:
      "We examine operational bottlenecks, user habits, and business constraints before writing a single line of code.",
  },
  {
    step: "02",
    title: "Strategize",
    description: "Plan the right product and technology.",
    detail:
      "We define product scope, information architecture, and resilient technical foundations suited for long-term growth.",
  },
  {
    step: "03",
    title: "Build",
    description: "Develop reliable and user-friendly digital experiences.",
    detail:
      "We engineer clean, fast, mobile-first software with maintainable TypeScript systems and thoughtful interface craft.",
  },
  {
    step: "04",
    title: "Improve",
    description: "Continuously evolve through feedback and innovation.",
    detail:
      "Digital products stay relevant through disciplined iteration, usability refinements, and steady performance improvements.",
  },
] as const;
