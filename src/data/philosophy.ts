export interface Principle {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
  tags: string[];
}

export const engineeringPrinciples: Principle[] = [
  {
    number: "01",
    title: "Simplicity Scales.",
    subtitle: "Complexity is an active cost, not an asset.",
    description:
      "The most resilient systems avoid premature over-abstraction. Clear domain boundaries, explicit data contracts, and straightforward linear flows outlast clever, convoluted architectures every time.",
    quote: "Make it work, make it simple, make it fast — in that exact order.",
    tags: ["Maintainability", "Clean Boundaries", "Linear Code"],
  },
  {
    number: "02",
    title: "Performance is a Feature.",
    subtitle: "Milliseconds dictate user retention and operational cost.",
    description:
      "Speed is not an afterthought tuned before launch; it is engineered into the data model, network payloads, caching strategies, and render trees from day one.",
    quote: "60 FPS on the client, sub-50ms on the edge.",
    tags: ["Sub-50ms Edge", "Zero Jank", "Optimistic State"],
  },
  {
    number: "03",
    title: "Good Architecture Enables Speed.",
    subtitle: "Structure is what allows rapid iteration without breaking.",
    description:
      "A well-architected system isolates volatility. Engineers can refactor the database, overhaul the frontend, or plug in a new AI provider without cascading regressions across the platform.",
    quote: "Decouple what changes often from what remains foundational.",
    tags: ["Modularity", "Event Driven", "Domain Isolation"],
  },
  {
    number: "04",
    title: "Interfaces Should Feel Inevitable.",
    subtitle: "Great software feels like an extension of human thought.",
    description:
      "Every transition, click response, keyboard shortcut, and visual cue should guide the user effortlessly. When software is truly polished, the interface disappears and the task flows naturally.",
    quote: "Craftsmanship in the details creates trust in the product.",
    tags: ["Micro-interactions", "A11y", "Intuitive UX"],
  },
  {
    number: "05",
    title: "Technology Serves the Product.",
    subtitle: "Engineering excellence in service of real business value.",
    description:
      "The newest framework or trendy paradigm is only as valuable as the real-world problem it solves for users. Engineering decisions must always tie back to product velocity, reliability, and human impact.",
    quote: "Code is a liability; shipped value is the asset.",
    tags: ["Product Thinking", "ROI Focus", "Pragmatism"],
  },
  {
    number: "06",
    title: "Details Compound.",
    subtitle: "Excellence is the sum of a thousand deliberate choices.",
    description:
      "From strict TypeScript types and graceful error states to 1px alignment, fluid spring physics, and zero-downtime database migrations — the micro-decisions determine whether software is merely functional or truly world-class.",
    quote: "High standards are contagious across an entire codebase.",
    tags: ["Strict Types", "Zero Tech Debt", "Craftsmanship"],
  },
];
