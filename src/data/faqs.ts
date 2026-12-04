export type FAQItem = {
  question: string;
  answer: string;
  needsConfirmation?: boolean;
};

/** Draft FAQ copy. Organiser-dependent answers must be confirmed before publication. */
export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Who can participate in TiForge 2.0?',
    answer: 'Eligibility criteria and any year-of-study restrictions will be announced by the organising team. Please check the official registration information before applying.',
    needsConfirmation: true,
  },
  {
    question: 'Is TiForge 2.0 open to students from colleges across India?',
    answer: 'The participation scope, including whether registrations are open nationally, must be confirmed in the official event announcement.',
    needsConfirmation: true,
  },
  {
    question: 'Can I participate individually?',
    answer: 'The organisers will confirm whether solo participation is permitted or whether participants must register as a team.',
    needsConfirmation: true,
  },
  {
    question: 'What is the allowed team size?',
    answer: 'The minimum and maximum number of members per team will be specified in the official rules. Check the registration page for the confirmed limit.',
    needsConfirmation: true,
  },
  {
    question: 'Is there a registration fee?',
    answer: 'The registration fee, if any, will be communicated by the organising team through the official registration announcement.',
    needsConfirmation: true,
  },
  {
    question: 'When does registration close?',
    answer: 'The confirmed registration deadline will be published on the official website. Please rely on the date shown there rather than an unofficial announcement.',
    needsConfirmation: true,
  },
  {
    question: 'What must be submitted in Round 1?',
    answer: 'The Round 1 submission format, required documents and evaluation criteria will be shared in the official problem statement and registration instructions.',
    needsConfirmation: true,
  },
  {
    question: 'How will teams be shortlisted?',
    answer: 'The shortlisting process and evaluation criteria will be communicated by the organising team before the submission deadline.',
    needsConfirmation: true,
  },
  {
    question: 'Do participants need to bring their own laptops?',
    answer: 'Please check the final participant instructions for laptop and equipment requirements. The organising team will confirm what participants should bring.',
    needsConfirmation: true,
  },
  {
    question: 'Will accommodation or food be provided?',
    answer: 'Accommodation and food arrangements have not been confirmed in the website brief. The organisers should publish the availability and eligibility details before registration.',
    needsConfirmation: true,
  },
  {
    question: 'Will mentors be available during the event?',
    answer: 'Mentoring arrangements and mentor availability will be announced by the organising team as part of the event schedule.',
    needsConfirmation: true,
  },
  {
    question: 'What happens during the final two-day hackathon?',
    answer: 'The final event is planned around building, refining and presenting solutions. The detailed schedule, checkpoints and presentation format will be shared closer to the event.',
    needsConfirmation: true,
  },
  {
    question: 'Are there certificates or prizes?',
    answer: 'Prize categories, amounts, certificate eligibility and distribution details will be announced through the official event communication.',
    needsConfirmation: true,
  },
];
