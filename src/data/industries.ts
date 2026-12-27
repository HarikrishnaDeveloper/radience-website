export interface IndustryItem {
  id: string;
  name: string;
  headline: string;
  description: string;
  challengesAddressed: string[];
  relevantProducts: {
    name: string;
    slug: string;
  }[];
  relevantSolutionTitle: string;
  relevantSolutionSlug: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "education-exam-prep",
    name: "Education & Competitive Exam Preparation",
    headline: "Making Structured Digital Learning Accessible",
    description:
      "Learners preparing for competitive examinations need dependable, uncluttered digital tools that work smoothly on everyday smartphones and laptops.",
    challengesAddressed: [
      "Structuring syllabus-aligned study and practice workflows",
      "Delivering fast-loading, mobile-first learning interfaces",
      "Supporting consistent revision and self-assessment routines",
    ],
    relevantProducts: [{ name: "Radience Group 4", slug: "group-4" }],
    relevantSolutionTitle: "Education Technology",
    relevantSolutionSlug: "education-technology",
  },
  {
    id: "service-businesses-smb",
    name: "Service Businesses & Growing Enterprises",
    headline: "Organizing Customer Conversations and Daily Operations",
    description:
      "Customer-facing teams often juggle enquiries across disconnected tools and spreadsheets. Radience designs practical business software and workflow systems that bring structure to everyday operations.",
    challengesAddressed: [
      "Tracking incoming enquiries and follow-up stages clearly",
      "Maintaining shared customer context across team members",
      "Standardizing operational workflows without complex overhead",
    ],
    relevantProducts: [],
    relevantSolutionTitle: "Business Software & SaaS",
    relevantSolutionSlug: "business-software-saas",
  },
  {
    id: "customer-facing-teams",
    name: "Customer-Centric Teams & Operations",
    headline: "Connecting Communication With Operational Context",
    description:
      "Organizations that rely on responsive client communication need clear handoffs and structured engagement records across sales, onboarding, and support.",
    challengesAddressed: [
      "Keeping enquiry history accessible alongside contact details",
      "Reducing manual follow-up gaps across growing teams",
      "Designing clean interfaces built for daily team adoption",
    ],
    relevantProducts: [],
    relevantSolutionTitle: "Customer Engagement Technology",
    relevantSolutionSlug: "customer-engagement-technology",
  },
  {
    id: "digital-ventures",
    name: "Emerging Digital Ventures & Product Initiatives",
    headline: "Turning Practical Product Concepts into Scalable Software",
    description:
      "Organizations launching new digital platforms need product thinking alongside engineering execution—focused on clarity, reliability, and maintainable architecture.",
    challengesAddressed: [
      "Translating domain expertise into clean digital workflows",
      "Avoiding over-engineered templates in favor of purposeful UX",
      "Building extensible SaaS foundations ready for iterative growth",
    ],
    relevantProducts: [{ name: "Radience Group 4", slug: "group-4" }],
    relevantSolutionTitle: "Digital Platforms",
    relevantSolutionSlug: "digital-platforms",
  },
];
