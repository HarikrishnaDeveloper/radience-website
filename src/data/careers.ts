export interface CareerFocusArea {
  title: string;
  domain: string;
  description: string;
  focusSkills: string[];
}

export const CAREER_PRINCIPLES = [
  {
    title: "Product Ownership",
    description:
      "We think beyond isolated tickets—understanding why a feature exists and how it helps businesses or learners move forward.",
  },
  {
    title: "Practical Craft",
    description:
      "We value clean engineering, thoughtful UI/UX, fast performance, and maintainable systems over unnecessary complexity.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Our products evolve steadily through real feedback, curiosity, and disciplined iteration.",
  },
] as const;

export const CAREER_AREAS: CareerFocusArea[] = [
  {
    title: "Full-Stack & Product Engineering",
    domain: "Engineering",
    description:
      "Build scalable web platforms, SaaS dashboards, and reliable APIs using TypeScript, Next.js, and modern backend architectures.",
    focusSkills: ["TypeScript", "Next.js & React", "REST APIs & Databases", "Web Performance"],
  },
  {
    title: "UI/UX & Product Design",
    domain: "Design",
    description:
      "Design clear, minimal, mobile-first workflows that make business software, digital platforms, and learning products effortless to use.",
    focusSkills: ["Design Systems", "User Flows", "Responsive UI", "Accessibility"],
  },
  {
    title: "Product Operations & EdTech Systems",
    domain: "Product & Content",
    description:
      "Collaborate on product structure, quality assurance, customer workflows, and structured learning experiences across Radience platforms.",
    focusSkills: ["Product Thinking", "Workflow QA", "Structured Content", "User Feedback"],
  },
];
