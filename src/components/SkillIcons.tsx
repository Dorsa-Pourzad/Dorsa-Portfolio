import type { SkillLogoId } from '@/data/portfolio';

interface SkillIconProps {
  id: SkillLogoId;
  className?: string;
}

/**
 * Crisp official brand vector marks for each technology in Dorsa's Skills solar system.
 */
export function SkillIcon({ id, className = 'h-5 w-5' }: SkillIconProps) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="-11.5 -10.23 23 20.46" className={className} fill="none">
          <circle r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.15">
            <ellipse rx="10.2" ry="3.9" />
            <ellipse rx="10.2" ry="3.9" transform="rotate(60)" />
            <ellipse rx="10.2" ry="3.9" transform="rotate(120)" />
          </g>
        </svg>
      );

    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
          <path
            d="M11.6 11.4H9.1v7.1H7.2v-7.1H4.7V9.8h6.9v1.6zm7.6 4.7c0 1.6-1.2 2.6-3.2 2.6-1.3 0-2.4-.4-3.1-1l.8-1.5c.6.5 1.4.8 2.2.8.8 0 1.3-.3 1.3-.8 0-.5-.4-.8-1.4-1.1l-.9-.3c-1.4-.4-2.3-1.2-2.3-2.5 0-1.5 1.2-2.5 3.1-2.5 1.1 0 2.1.3 2.8.8l-.7 1.5c-.6-.4-1.3-.6-2-.6-.7 0-1.2.3-1.2.7 0 .5.4.7 1.3 1l.9.3c1.6.5 2.4 1.3 2.4 2.6z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 16V8.5l8.3 10.7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8.5v5.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            d="M11.7 15.8c0 1.8-1 2.8-2.8 2.8-1.1 0-2-.5-2.5-1.3l1.4-.9c.3.5.6.8 1.1.8.6 0 .9-.3.9-1.2v-5.8h1.9v5.6zm7.4.3c0 1.6-1.2 2.5-3.1 2.5-1.5 0-2.5-.6-3.1-1.6l1.4-.9c.4.6.9 1 1.7 1 .8 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.4-1.2l-.7-.3c-1.4-.6-2.2-1.3-2.2-2.6 0-1.4 1.1-2.4 2.8-2.4 1.2 0 2.1.4 2.7 1.4l-1.4.9c-.3-.5-.7-.7-1.3-.7-.6 0-1 .3-1 .7 0 .5.4.7 1.2 1.1l.7.3c1.6.7 2.5 1.4 2.5 2.8z"
            fill="#141414"
          />
        </svg>
      );

    case 'threejs':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M4.2 5.2L19.6 9.6L8.2 20.4Z" />
          <path d="M11.9 7.4L13.9 15L6.2 12.8Z" />
          <path d="M8.9 10.1L12.9 11.2L9.9 14.1Z" fill="#A6263E" stroke="#A6263E" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#38BDF8">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
        </svg>
      );

    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M21 5.2L12.4 20.6a.5.5 0 01-.88 0L3 5.2a.5.5 0 01.52-.74L12 6l8.48-1.54a.5.5 0 01.52.74z" fill="#646CFF" />
          <path d="M15.8 3.5L10.3 4.6a.4.4 0 00-.32.37l-.34 5.7a.4.4 0 00.49.41l1.55-.36a.4.4 0 01.48.47l-.46 2.25a.4.4 0 00.51.46l.96-.29a.4.4 0 01.5.46l-.73 3.54c-.05.22.25.34.37.15l5.15-8.95a.4.4 0 00-.43-.59l-1.6.31a.4.4 0 01-.46-.5l1.05-3.65a.4.4 0 00-.48-.5z" fill="#FFCA28" />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#E34F26" />
          <path d="M12 4.6v14.8l5.1-1.4L18.2 4.6H12z" fill="#EF652A" />
          <path d="M12 9.4H8.6l-.2-2.2H12V5.1H6.1l.6 6.5H12V9.4zm0 5.7l-2.4-.6-.15-1.7H7.3l.3 3.4L12 17.4v-2.3zm0-5.7v2.2h3.1l-.3 3.2-2.8.8v2.2l4.7-1.3.6-7.1H12zm0-4.3v2.1h5.6l.2-2.1H12z" fill="#FFF" />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#1572B6" />
          <path d="M12 4.6v14.8l5.1-1.4L18.2 4.6H12z" fill="#33A9DC" />
          <path d="M7.2 6.8h9.6l-.25 2.1H12l-.05.1h4.35l-.55 6.4L12 16.6l-3.75-1.2-.25-2.8h2.1l.13 1.4 1.77.55 1.77-.55.18-2.2H7.65l-.2-2.1H12l.05-.1H7.4L7.2 6.8z" fill="#FFF" />
        </svg>
      );

    case 'shadcn':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <line x1="19" y1="12" x2="12" y2="19" />
          <line x1="18" y1="5" x2="5" y2="18" />
        </svg>
      );

    case 'radix':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M11.5 21a6.5 6.5 0 010-13v13z" />
          <rect x="5" y="3" width="6.5" height="5" />
          <circle cx="15.5" cy="5.5" r="2.7" />
        </svg>
      );

    case 'mui':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#007FFF">
          <path d="M2 5.2v8.2l2.6 1.5V9.3l4.9 2.9 4.9-2.9v3.6l-4.9 2.9v3l7.5-4.4V5.2l-7.5 4.4L2 5.2zm17.4 4.1V15l-4.9 2.9v3L22 16.5V7.8l-2.6 1.5z" />
        </svg>
      );

    case 'tanstack':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="#FF4154" strokeWidth="2" />
          <path d="M7.5 14.5c1.5-3.2 4.5-4.8 9-4.2" stroke="#FFD94A" strokeWidth="2" strokeLinecap="round" />
          <circle cx="15.8" cy="10.3" r="2.1" fill="#FF4154" />
        </svg>
      );

    case 'zustand':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="7.5" cy="7.5" r="2.4" fill="#B88463" />
          <circle cx="16.5" cy="7.5" r="2.4" fill="#B88463" />
          <circle cx="12" cy="13.2" r="6.4" fill="#9E7B62" />
          <circle cx="9.8" cy="12" r="1" fill="#141414" />
          <circle cx="14.2" cy="12" r="1" fill="#141414" />
          <ellipse cx="12" cy="14.8" rx="2.4" ry="1.7" fill="#F6F1E9" />
          <circle cx="12" cy="14.1" r="0.85" fill="#141414" />
        </svg>
      );

    case 'vitest':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M3.5 6.5L12 20.5L20.5 6.5L14.5 8L12 13L9.5 8L3.5 6.5Z" fill="#729B1B" />
          <path d="M13.6 3.5L9.8 11.4H12.7L11.2 17.5L16.5 9.2H13.3L13.6 3.5Z" fill="#FCC72B" />
        </svg>
      );

    case 'playwright':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M3.5 9.2c0-2.6 2.8-4.7 6.3-4.7 3.5 0 6.3 2.1 6.3 4.7 0 4.5-2.8 8.3-6.3 8.3-3.5 0-6.3-3.8-6.3-8.3z" fill="#E2574C" />
          <path d="M10.4 11.5c0-2.5 2.6-4.5 5.8-4.5s5.8 2 5.8 4.5c0 4.2-2.6 7.8-5.8 7.8s-5.8-3.6-5.8-7.8z" fill="#2EAD33" />
          <circle cx="14.2" cy="11.2" r="1" fill="#FFF" />
          <circle cx="18.2" cy="11.2" r="1" fill="#FFF" />
          <path d="M14.2 14.3c1 1.1 3 1.1 4 0" stroke="#FFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <path d="M8.5 3h3.5v6H8.5a3 3 0 110-6z" fill="#F24E1E" />
          <path d="M12 3h3.5a3 3 0 110 6H12V3z" fill="#FF7262" />
          <path d="M12 12a3 3 0 116 0 3 3 0 01-6 0z" fill="#1ABCFE" />
          <path d="M8.5 9H12v6H8.5a3 3 0 110-6z" fill="#A259FF" />
          <path d="M8.5 15H12v3a3 3 0 11-3.5-3z" fill="#0ACF83" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.8" transform="rotate(45 12 12)" fill="#F05032" />
          <path d="M9.6 7.2l5.2 5.2M12 9.6v6.2" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="9.6" r="1.4" fill="#FFF" />
          <circle cx="14.8" cy="12.4" r="1.4" fill="#FFF" />
          <circle cx="12" cy="15.8" r="1.4" fill="#FFF" />
        </svg>
      );
  }
}
