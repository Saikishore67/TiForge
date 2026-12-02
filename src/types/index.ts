export interface ProblemResource {
  label: string;
  url: string;
}

export interface ProblemStatement {
  id: string;
  trackId: string;
  track: string;
  title: string;
  summary: string;
  description: string;
  context?: string;
  expectedOutcome?: string;
  constraints?: string[];
  partnerAttribution?: string;
  resources?: ProblemResource[];
}

export interface Track {
  id: string;
  number: string;
  title: string;
  description: string;
  challengeCount?: number;
}

export interface ScheduleItem {
  id: string;
  day: 1 | 2;
  time: string;
  title: string;
  description?: string;
  location?: string;
}

export interface ExperienceTile {
  id: string;
  number: string;
  title: string;
  message: string;
}

export interface PrizeTier {
  place: 1 | 2 | 3;
  label: string;
  amount: string;
  notes?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  featured?: boolean;
}

export interface Partner {
  id: string;
  name: string;
  logoSrc: string;
  url?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
