import type { ScheduleItem } from '@/types';

/** Illustrative schedule from the design specification; timings need organiser approval. */
export const SCHEDULE: ScheduleItem[] = [
  {
    id: 'day-1-check-in',
    day: 1,
    time: '09:00',
    title: 'Check-in & Participant Verification',
    description: 'Arrive, verify your registration, and get set up for the day.',
  },
  {
    id: 'day-1-inauguration',
    day: 1,
    time: '10:00',
    title: 'Inauguration & Opening Address',
    description: 'Meet the organisers and hear how the two days will unfold.',
  },
  {
    id: 'day-1-briefing',
    day: 1,
    time: '11:00',
    title: 'Problem Briefing',
    description: 'Review the challenge tracks, expectations, and submission process.',
  },
  {
    id: 'day-1-hacking',
    day: 1,
    time: '12:00',
    title: 'Hacking Begins',
    description: 'Teams begin turning their ideas into working solutions.',
  },
  {
    id: 'day-1-lunch',
    day: 1,
    time: '13:00',
    title: 'Lunch',
  },
  {
    id: 'day-1-mentors',
    day: 1,
    time: '15:00',
    title: 'Mentor Interaction',
    description: 'Get feedback and guidance from mentors across the tracks.',
  },
  {
    id: 'day-2-check-in',
    day: 2,
    time: '09:00',
    title: 'Day 2 Check-in',
    description: 'Pick up where you left off and prepare for the final build session.',
  },
  {
    id: 'day-2-development',
    day: 2,
    time: '10:00',
    title: 'Development Continues',
    description: 'Polish your prototype and prepare your final submission.',
  },
  {
    id: 'day-2-lunch',
    day: 2,
    time: '13:00',
    title: 'Lunch',
  },
  {
    id: 'day-2-submissions',
    day: 2,
    time: '15:00',
    title: 'Final Submissions',
    description: 'Submit your completed project before judging begins.',
  },
  {
    id: 'day-2-presentations',
    day: 2,
    time: '16:00',
    title: 'Project Presentations & Judging',
    description: 'Show the judges what your team built and the impact it can make.',
  },
  {
    id: 'day-2-closing',
    day: 2,
    time: '18:00',
    title: 'Results & Closing Ceremony',
    description: 'Celebrate the teams and close out TiForge 2.0.',
  },
];
