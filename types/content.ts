export type LinkItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Feature = {
  category: string;
  title: string;
  subtitle?: string;
  description: string;
  bullets?: string[];
  visual: string;
};

export type Step = {
  number: string;
  title: string;
  description: string;
};

export type Testimonial = {
  initial: string;
  name: string;
  role: string;
  quote: string;
};

export type PricingPlan = {
  name: string;
  badge: string;
  highlight?: string;
  description: string;
  price: string;
  period: string;
  yearly: string;
  cta: string;
  featured?: boolean;
  exclusive?: string;
  features: string[];
  expandLabel: string;
  collapseLabel: string;
};

export type FAQ = {
  question: string;
  answer: string;
};
