import type { LucideIcon } from "lucide-react";

export type RouteKey =
  | "home"
  | "training"
  | "discovery"
  | "private"
  | "instrument"
  | "commercial"
  | "instructor"
  | "tailwheel"
  | "advanced"
  | "aircraft"
  | "about"
  | "mosaic"
  | "events"
  | "pilotForADay"
  | "contact"
  | "start";

export type ProgramKey =
  | "discovery"
  | "private"
  | "instrument"
  | "commercial"
  | "instructor"
  | "tailwheel"
  | "advanced";

export type Program = {
  key: ProgramKey;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  summary: string;
  description: string;
  outcome: string;
  path: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  facts: string[];
  sections: Array<{ title: string; body: string }>;
  faq: Array<{ question: string; answer: string }>;
};

export type Aircraft = {
  name: string;
  registration?: string;
  image: string;
  imageAlt: string;
  role: string;
  specs: string[];
};

export type Instructor = {
  name: string;
  credentials: string;
  image: string;
  imageAlt: string;
  summary: string;
};
