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
    title: 'Hackathon Starts',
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
    title: 'Presentations · Final 5 Teams',
  },
  {
    id: 'day-2-valedictory',
    day: 2,
    time: '1:00 PM',
    title: 'Valedictory Session',
  },
];
