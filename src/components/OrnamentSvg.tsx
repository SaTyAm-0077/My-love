import type { OrnamentKind } from '../data/wonderlandContent';

interface OrnamentSvgProps {
  kind: OrnamentKind;
  size?: number;
  glow?: boolean;
}

export function OrnamentSvg({ kind, size = 28, glow = false }: OrnamentSvgProps) {
  switch (kind) {
    case 'bauble-gold':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="og-gold" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FFF6DD" />
              <stop offset="45%" stopColor="#E6C98B" />
              <stop offset="100%" stopColor="#9A7230" />
            </radialGradient>
          </defs>
          <rect x="15" y="4" width="6" height="4" rx="1" fill="#C9A25B" />
          <path d="M16 4 C16 1, 20 1, 20 4" stroke="#E6C98B" strokeWidth="1.2" fill="none" />
          <circle cx="18" cy="20" r="12" fill="url(#og-gold)" />
          <ellipse cx="13.5" cy="14.5" rx="3.2" ry="1.8" transform="rotate(-25 13.5 14.5)" fill="#FFFFFF" fillOpacity="0.55" />
          {glow && <circle cx="18" cy="20" r="14" stroke="#F6E2A8" strokeOpacity="0.45" strokeWidth="1.5" />}
        </svg>
      );

    case 'bauble-pink':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="og-pink" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FFF0F2" />
              <stop offset="48%" stopColor="#E8B4BC" />
              <stop offset="100%" stopColor="#A45D6A" />
            </radialGradient>
          </defs>
          <rect x="15" y="4" width="6" height="4" rx="1" fill="#D4AF6A" />
          <circle cx="18" cy="20" r="12" fill="url(#og-pink)" />
          <ellipse cx="13.5" cy="14.5" rx="3.2" ry="1.8" transform="rotate(-25 13.5 14.5)" fill="#FFFFFF" fillOpacity="0.58" />
        </svg>
      );

    case 'bauble-burgundy':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="og-burg" cx="34%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#E58B97" />
              <stop offset="42%" stopColor="#963B4A" />
              <stop offset="100%" stopColor="#4F1922" />
            </radialGradient>
          </defs>
          <rect x="15" y="4" width="6" height="4" rx="1" fill="#E6C98B" />
          <circle cx="18" cy="20" r="12" fill="url(#og-burg)" />
          <path d="M8 21 Q18 25 28 21" stroke="#E6C98B" strokeWidth="1.2" strokeOpacity="0.7" fill="none" />
          <ellipse cx="13.5" cy="14.5" rx="3" ry="1.6" transform="rotate(-25 13.5 14.5)" fill="#FFFFFF" fillOpacity="0.45" />
        </svg>
      );

    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="og-heart" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5CBD2" />
              <stop offset="55%" stopColor="#C95E70" />
              <stop offset="100%" stopColor="#7B2D3A" />
            </linearGradient>
          </defs>
          <path
            d="M18 30.5 C18 30.5 6 22.8 6 14.2 C6 9.8 9.4 6.5 13.4 6.5 C15.8 6.5 17.3 7.9 18 9.4 C18.7 7.9 20.2 6.5 22.6 6.5 C26.6 6.5 30 9.8 30 14.2 C30 22.8 18 30.5 18 30.5Z"
            fill="url(#og-heart)"
            stroke="#F2D9DC"
            strokeWidth="0.9"
          />
          <ellipse cx="12.5" cy="12" rx="2.1" ry="1.2" transform="rotate(-30 12.5 12)" fill="#FFFFFF" fillOpacity="0.48" />
        </svg>
      );

    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="og-star" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="55%" stopColor="#E6C98B" />
              <stop offset="100%" stopColor="#B88E47" />
            </linearGradient>
          </defs>
          <path
            d="M18 3.5 L21.9 12.4 L31.6 13.3 L24.2 19.7 L26.4 29.2 L18 24.2 L9.6 29.2 L11.8 19.7 L4.4 13.3 L14.1 12.4 Z"
            fill="url(#og-star)"
            stroke="#FFF4D0"
            strokeWidth="0.8"
          />
        </svg>
      );

    case 'ribbon':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 17 C12 10, 5 11, 7 18 C8.5 22, 14 19, 18 17Z" fill="#9E3C4C" stroke="#E8B4BC" strokeWidth="0.7" />
          <path d="M18 17 C24 10, 31 11, 29 18 C27.5 22, 22 19, 18 17Z" fill="#873241" stroke="#E8B4BC" strokeWidth="0.7" />
          <path d="M16 18 L11 30 L15 28.5 L18 20" fill="#7B2D3A" />
          <path d="M20 18 L25 30 L21 28.5 L18 20" fill="#9E3C4C" />
          <circle cx="18" cy="17.5" r="3" fill="#E6C98B" />
        </svg>
      );

    case 'bell':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="og-bell" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF0C4" />
              <stop offset="50%" stopColor="#D9B160" />
              <stop offset="100%" stopColor="#8E6626" />
            </linearGradient>
          </defs>
          <path d="M18 5 C12 5, 9.5 11, 9.5 17 C9.5 22, 7 25, 6 26.5 L30 26.5 C29 25, 26.5 22, 26.5 17 C26.5 11, 24 5, 18 5Z" fill="url(#og-bell)" />
          <circle cx="18" cy="28" r="2.8" fill="#A67A34" />
          <path d="M13 11 Q12 16 11 22" stroke="#FFF8E2" strokeWidth="1.2" strokeOpacity="0.55" strokeLinecap="round" />
          <circle cx="18" cy="6" r="2" fill="#963B4A" />
        </svg>
      );

    case 'lights':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="12" fill="#F4C881" fillOpacity="0.24" />
          <circle cx="18" cy="18" r="7" fill="#FFE6A8" fillOpacity="0.5" />
          <circle cx="18" cy="18" r="3.6" fill="#FFF9E8" />
        </svg>
      );

    case 'tiny-star':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M18 5 L20.4 15.2 L30.5 18 L20.4 20.8 L18 31 L15.6 20.8 L5.5 18 L15.6 15.2 Z"
            fill="#FFF3D1"
          />
          <circle cx="18" cy="18" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'snowflake':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <g stroke="#E3ECF2" strokeWidth="1.8" strokeLinecap="round">
            <line x1="18" y1="4" x2="18" y2="32" />
            <line x1="6" y1="11" x2="30" y2="25" />
            <line x1="30" y1="11" x2="6" y2="25" />
            <path d="M15 8 L18 11 L21 8" />
            <path d="M15 28 L18 25 L21 28" />
            <path d="M8 15 L12 14.5 L11.5 10.5" />
            <path d="M28 21 L24 21.5 L24.5 25.5" />
            <path d="M24.5 10.5 L24 14.5 L28 15" />
            <path d="M11.5 25.5 L12 21.5 L8 21" />
          </g>
        </svg>
      );
  }
}
