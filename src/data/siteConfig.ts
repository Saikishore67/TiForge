export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  eventName: 'TiForge 2.0',
  themeTitle: 'RE:IMAGINE',
  themeSubtitle: 'Engineering a Better Tomorrow.',
  eyebrow: 'A INTERNATIONAL-LEVEL HACKATHON',
  dateLabel: '30–31 JANUARY 2027',
  venueLabel: 'REC, CHENNAI',
  eventStartIso: '2027-01-30T10:00:00+05:30',
  eventEndIso: '2027-01-31T18:00:00+05:30',
  registerUrl: '#register',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
