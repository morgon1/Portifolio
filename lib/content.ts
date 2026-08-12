export const profile = {
  name: "Christian Morgon",
  role: "Product Designer & Frontend Engineer",
  tagline: "Interfaces that feel inevitable, not decorated.",
  bio: "I build digital products where typography, motion, and engineering share the same brief. Six years turning fuzzy product ideas into shipped interfaces for fintech, cultural institutions, and early-stage teams in Brazil.",
  location: "São Paulo, Brazil",
  email: "hello@christianmorgon.com",
  availability: "Open for Q1 2026 commissions",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    dribbble: "https://dribbble.com",
  },
};

export const stats = [
  { label: "Products shipped", value: "23" },
  { label: "Design systems", value: "7" },
  { label: "Avg. project length", value: "14 wks" },
];

export const clients = [
  { name: "Nuvora", slug: "nuvora" },
  { name: "Studio Arcana", slug: "arcana" },
  { name: "Vercel", slug: "vercel" },
  { name: "Linear", slug: "linear" },
  { name: "Resend", slug: "resend" },
  { name: "Stripe", slug: "stripe" },
];

export const projects = [
  {
    id: "nuvora-dashboard",
    title: "Nuvora Treasury",
    category: "Fintech",
    year: "2025",
    description:
      "Rebuilt the cash-flow dashboard for a Series B fintech. Cut task completion time by restructuring information hierarchy around daily rituals, not account types.",
    image: "https://picsum.photos/seed/nuvora-treasury/1200/900",
    span: "large" as const,
    tags: ["Design system", "React", "Data viz"],
  },
  {
    id: "arcana-gallery",
    title: "Arcana Digital Archive",
    category: "Culture",
    year: "2024",
    description:
      "Immersive catalog for a contemporary art gallery. Scroll-driven exhibition rooms with accessible fallbacks.",
    image: "https://picsum.photos/seed/arcana-gallery/800/1000",
    span: "tall" as const,
    tags: ["Motion", "Next.js", "CMS"],
  },
  {
    id: "pulse-health",
    title: "Pulse Health Onboarding",
    category: "Health",
    year: "2024",
    description:
      "Patient intake flow for a telehealth startup. Reduced drop-off by replacing wizard steps with a single adaptive surface.",
    image: "https://picsum.photos/seed/pulse-health/900/700",
    span: "wide" as const,
    tags: ["UX research", "Prototyping"],
  },
  {
    id: "meridian-brand",
    title: "Meridian Type Foundry",
    category: "Brand",
    year: "2023",
    description:
      "Identity and marketing site for an independent type foundry. Variable fonts as the primary visual language.",
    image: "https://picsum.photos/seed/meridian-type/700/700",
    span: "square" as const,
    tags: ["Brand", "Typography", "WebGL"],
  },
];

export const capabilities = [
  {
    title: "Product design",
    body: "From discovery workshops to high-fidelity prototypes. I sketch in Figma, validate in code, and keep both in sync.",
  },
  {
    title: "Design systems",
    body: "Token architecture, component APIs, and documentation that engineers actually use on day three.",
  },
  {
    title: "Frontend engineering",
    body: "React, Next.js, and motion-heavy interfaces with performance budgets baked in from the first commit.",
  },
  {
    title: "Creative direction",
    body: "Art direction for launch campaigns, landing pages, and brand moments that need to feel authored, not templated.",
  },
];

export const process = [
  {
    step: "Listen",
    detail: "Stakeholder interviews, analytics review, and a written problem statement everyone signs off on.",
  },
  {
    step: "Shape",
    detail: "Low-fidelity flows and type-scale explorations before pixels. Structure before skin.",
  },
  {
    step: "Build",
    detail: "Design and code in parallel. Components ship to Storybook and production in the same sprint.",
  },
  {
    step: "Refine",
    detail: "Usability sessions, performance passes, and a handoff doc that survives the first hire after me.",
  },
];

export const testimonial = {
  quote:
    "Christian is the rare designer who reads the React diff. Our dashboard went from confusing to obvious in six weeks, and the system still holds two years later.",
  name: "Mariana Veloso",
  role: "VP Product",
  company: "Nuvora",
};

export const experience = [
  {
    period: "2022 - Present",
    role: "Lead Product Designer",
    company: "Nuvora",
    note: "Owns the design system and core banking surfaces.",
  },
  {
    period: "2020 - 2022",
    role: "Design Engineer",
    company: "Studio Arcana",
    note: "Freelance partner for cultural and editorial clients.",
  },
  {
    period: "2018 - 2020",
    role: "UI Designer",
    company: "Lumen Digital",
    note: "First production React projects and component libraries.",
  },
];
