import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/data/siteConfig';

export type CountdownStatus = 'upcoming' | 'live' | 'ended';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  status: CountdownStatus;
}

function computeCountdown(startIso: string, endIso: string): CountdownState {
  const now = Date.now();
  const startMs = new Date(startIso).getTime();
  const endMs = new Date(endIso).getTime();

  if (Number.isNaN(startMs) || now >= startMs) {
    if (!Number.isNaN(endMs) && now <= endMs) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'live' };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'ended' };
  }

  const totalSeconds = Math.max(0, Math.floor((startMs - now) / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, status: 'upcoming' };
}

export function padUnit(value: number): string {
  return String(value).padStart(2, '0');
}

export function useCountdown(
  startIso: string = SITE_CONFIG.eventStartIso,
  endIso: string = SITE_CONFIG.eventEndIso
): CountdownState {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(startIso, endIso)
  );

  useEffect(() => {
    const update = () => setCountdown(computeCountdown(startIso, endIso));
    update();

    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, [startIso, endIso]);

  return countdown;
}
