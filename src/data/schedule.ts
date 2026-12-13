import type { ScheduleItem } from '@/types';

export const SCHEDULE: ScheduleItem[] = [
  {
    id: 'day-1-registration',
    day: 1,
    time: '8:30–9:00 AM',
    title: 'Registration & Check-in',
  },
  {
    id: 'day-1-hackathon-start',
    day: 1,
    time: '10:00 AM',
    title: 'Build Kickoff',
  },
  {
    id: 'day-1-evaluation-round-one',
    day: 1,
    time: '11:30 AM–12:30 PM',
    title: 'Round One Evaluation',
  },
  {
    id: 'day-1-evaluation-round-two',
    day: 1,
    time: '4:30–5:30 PM',
    title: 'Round Two Evaluation',
  },
  {
    id: 'day-2-dj',
    day: 2,
    time: '12:00–1:00 AM',
    title: 'DJ Set',
  },
  {
    id: 'day-2-final-evaluation',
    day: 2,
    time: '10:00–11:30 AM',
    title: 'Final Evaluation',
  },
  {
    id: 'day-2-final-presentations',
    day: 2,
    time: '11:30 AM',
    title: 'Finalist Presentations · Top 5 Teams',
  },
  {
    id: 'day-2-valedictory',
    day: 2,
    time: '1:00 PM',
    title: 'Valedictory Session',
  },
];
