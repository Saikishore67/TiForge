import type { ProblemStatement, Track } from '@/types';

export const TRACKS: Track[] = [
  {
    id: 'ai-intelligent-systems',
    number: '01',
    title: 'AI & Intelligent Systems',
    description:
      'Applied machine learning, autonomous decision pipelines, multimodal interfaces, and intelligent tooling built for real-world reliability.',
  },
  {
    id: 'healthcare-medtech',
    number: '02',
    title: 'Healthcare & MedTech',
    description:
      'Clinical diagnostics support, patient monitoring, accessible care workflows, and biomedical engineering solutions that improve human outcomes.',
  },
  {
    id: 'fintech-digital-economy',
    number: '03',
    title: 'FinTech & Digital Economy',
    description:
      'Inclusive financial infrastructure, transparent payment workflows, fraud-resilient systems, and tools empowering small businesses and citizens.',
  },
  {
    id: 'cybersecurity-digital-trust',
    number: '04',
    title: 'Cybersecurity & Digital Trust',
    description:
      'Threat detection, privacy-preserving authentication, resilient infrastructure, and verifiable trust across modern networks and applications.',
  },
  {
    id: 'sustainability-smart-cities',
    number: '05',
    title: 'Sustainability & Smart Cities',
    description:
      'Clean energy optimization, urban mobility, water and waste intelligence, and climate-resilient civic infrastructure.',
  },
  {
    id: 'robotics-mobility-industry',
    number: '06',
    title: 'Robotics, Mobility & Industry 4.0',
    description:
      'Embedded automation, industrial telemetry, smart manufacturing systems, and next-generation autonomous mobility.',
  },
];

/**
 * Organiser-confirmed problem statements drop directly into this array.
 * Entries below are clearly marked placeholders until final problem statements are released.
 */
export const PROBLEM_STATEMENTS: ProblemStatement[] = [
  {
    id: 'TF2-AI-01',
    trackId: 'ai-intelligent-systems',
    track: 'AI & Intelligent Systems',
    title: 'Official Challenge Statement — Pending Organiser Release',
    summary:
      'Full problem brief, evaluation criteria, and technical datasets for Track 01 will be published here once confirmed by the organising team.',
    description:
      'Participants in the AI & Intelligent Systems track will engineer practical, verifiable systems designed to operate reliably under real-world constraints. Complete problem details, APIs, or reference datasets provided by the organisers will appear in this panel.',
    context:
      'Draft placeholder — final domain context and industry framing will be updated prior to Round 1 launch.',
    expectedOutcome:
      'A working, reproducible software or hardware-integrated prototype accompanied by clear architecture documentation and a live demonstration.',
    constraints: [
      'Official technical constraints and dataset rules will be confirmed by the TiForge 2.0 organising committee.',
      'All submissions must be original work built within the hackathon guidelines.',
    ],
  },
  {
    id: 'TF2-MED-01',
    trackId: 'healthcare-medtech',
    track: 'Healthcare & MedTech',
    title: 'Official Challenge Statement — Pending Organiser Release',
    summary:
      'Full problem brief, clinical context, and evaluation scope for Track 02 will be published here once confirmed by the organising team.',
    description:
      'Participants in the Healthcare & MedTech track will design dependable, accessible solutions addressing real care, triage, or diagnostic challenges. Verified specifications and any clinical partner guidance will appear here once approved.',
    context:
      'Draft placeholder — final clinical or public-health scenario will be populated upon organiser confirmation.',
    expectedOutcome:
      'A functional prototype demonstrating usability, patient-safety awareness, and measurable workflow impact.',
    constraints: [
      'Solutions must respect privacy and data-handling best practices.',
      'Final submission rules will be confirmed by the organising team.',
    ],
  },
  {
    id: 'TF2-FIN-01',
    trackId: 'fintech-digital-economy',
    track: 'FinTech & Digital Economy',
    title: 'Official Challenge Statement — Pending Organiser Release',
    summary:
      'Full problem brief, sandbox details, and acceptance metrics for Track 03 will be published here once confirmed by the organising team.',
    description:
      'Participants in the FinTech & Digital Economy track will build resilient financial tools focused on inclusion, transparency, and operational efficiency. Approved challenge briefs and partner notes will be added here.',
    context:
      'Draft placeholder — awaiting confirmed challenge specification from organisers.',
    expectedOutcome:
      'An end-to-end working prototype with clear transaction, verification, or analytics logic.',
    constraints: [
      'Use mock or organiser-approved sandbox data only.',
      'Final eligibility and evaluation criteria to be confirmed by organisers.',
    ],
  },
  {
    id: 'TF2-SEC-01',
    trackId: 'cybersecurity-digital-trust',
    track: 'Cybersecurity & Digital Trust',
    title: 'Official Challenge Statement — Pending Organiser Release',
    summary:
      'Full problem brief, threat model, and evaluation targets for Track 04 will be published here once confirmed by the organising team.',
    description:
      'Participants in the Cybersecurity & Digital Trust track will tackle defensive security, identity assurance, or tamper-resistant systems engineering. Confirmed scope and testing benchmarks will appear in this modal.',
    context:
      'Draft placeholder — final threat scenario and infrastructure requirements pending organiser approval.',
    expectedOutcome:
      'A demonstrable security tool, detection pipeline, or hardened protocol prototype.',
    constraints: [
      'All testing must remain strictly within authorised local or sandbox environments.',
      'Official challenge rules to be confirmed prior to publication.',
    ],
  },
  {
    id: 'TF2-SUS-01',
    trackId: 'sustainability-smart-cities',
    track: 'Sustainability & Smart Cities',
    title: 'Official Challenge Statement — Pending Organiser Release',
    summary:
      'Full problem brief, civic metrics, and dataset references for Track 05 will be published here once confirmed by the organising team.',
    description:
      'Participants in the Sustainability & Smart Cities track will design scalable systems for resource efficiency, environmental monitoring, and urban resilience. Official problem statements will populate here upon confirmation.',
    context:
      'Draft placeholder — awaiting final civic and sustainability focus areas from the organising committee.',
    expectedOutcome:
      'A working prototype supported by clear environmental or civic impact reasoning.',
    constraints: [
      'Proposed architectures should consider real-world deployment feasibility.',
      'Final constraints will be published once confirmed.',
    ],
  },
  {
    id: 'TF2-ROB-01',
    trackId: 'robotics-mobility-industry',
    track: 'Robotics, Mobility & Industry 4.0',
    title: 'Official Challenge Statement — Pending Organiser Release',
    summary:
      'Full problem brief, hardware/simulation notes, and constraints for Track 06 will be published here once confirmed by the organising team.',
    description:
      'Participants in Robotics, Mobility & Industry 4.0 will build intelligent control, telemetry, or industrial automation solutions bridging physical systems and software. Confirmed specifications will be published here.',
    context:
      'Draft placeholder — awaiting confirmation of hardware/simulation tracks and partner details.',
    expectedOutcome:
      'A live hardware or simulated system demonstration detailing control logic and reliability.',
    constraints: [
      'Hardware power, safety, and simulation rules will be confirmed by the organisers.',
    ],
  },
];
