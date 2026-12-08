interface TrackIconProps {
  trackId: string;
}

/**
 * Consistent single-line engineering-inspired SVG motifs (off-white, grey & muted gold).
 */
export function TrackIcon({ trackId }: TrackIconProps) {
  switch (trackId) {
    case 'ai-intelligent-systems':
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none" aria-hidden="true">
          <rect x="11" y="11" width="18" height="18" rx="2" stroke="#F0EEE8" strokeWidth="1.5" />
          <rect x="16" y="16" width="8" height="8" stroke="#FF6333" strokeWidth="1.5" />
          <path d="M15 6V11M25 6V11M15 29V34M25 29V34M6 15H11M6 25H11M29 15H34M29 25H34" stroke="#A5A5A5" strokeWidth="1.4" strokeLinecap="square" />
        </svg>
      );

    case 'healthcare-medtech':
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none" aria-hidden="true">
          <rect x="7" y="7" width="26" height="26" rx="3" stroke="#A5A5A5" strokeWidth="1.4" />
          <path d="M10 21H15L18 14L22 26L25 19H30" stroke="#FF6333" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" />
          <path d="M20 10V13M20 27V30" stroke="#F0EEE8" strokeWidth="1.4" />
        </svg>
      );

    case 'fintech-digital-economy':
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none" aria-hidden="true">
          <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" stroke="#F0EEE8" strokeWidth="1.5" />
          <polygon points="20,12 27,16 27,24 20,28 13,24 13,16" stroke="#FF6333" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="2.2" fill="#FF6333" />
          <path d="M20 6V12M20 28V34" stroke="#A5A5A5" strokeWidth="1.3" />
        </svg>
      );

    case 'cybersecurity-digital-trust':
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none" aria-hidden="true">
          <path d="M20 6L31 10.5V19.5C31 26.5 26.2 31.8 20 34C13.8 31.8 9 26.5 9 19.5V10.5L20 6Z" stroke="#F0EEE8" strokeWidth="1.5" />
          <rect x="15.5" y="18" width="9" height="7" rx="1" stroke="#FF6333" strokeWidth="1.5" />
          <path d="M17.5 18V15.5C17.5 14.1 18.6 13 20 13C21.4 13 22.5 14.1 22.5 15.5V18" stroke="#A5A5A5" strokeWidth="1.4" />
        </svg>
      );

    case 'sustainability-smart-cities':
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none" aria-hidden="true">
          <path d="M7 32H33" stroke="#A5A5A5" strokeWidth="1.4" />
          <rect x="10" y="18" width="6" height="14" stroke="#F0EEE8" strokeWidth="1.5" />
          <rect x="17" y="12" width="6" height="20" stroke="#FF6333" strokeWidth="1.5" />
          <rect x="24" y="21" width="6" height="11" stroke="#F0EEE8" strokeWidth="1.5" />
          <path d="M11 11C14 8 18 7 22 8" stroke="#FF6333" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'robotics-mobility-industry':
    default:
      return (
        <svg viewBox="0 0 40 40" width={40} height={40} fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="8" stroke="#F0EEE8" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="3" stroke="#FF6333" strokeWidth="1.5" />
          <path d="M20 7V12M20 28V33M7 20H12M28 20H33M10.8 10.8L14.3 14.3M25.7 25.7L29.2 29.2M29.2 10.8L25.7 14.3M14.3 25.7L10.8 29.2" stroke="#A5A5A5" strokeWidth="1.5" strokeLinecap="square" />
        </svg>
      );
  }
}
