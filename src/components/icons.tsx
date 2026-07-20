/**
 * Lightweight inline SVG icon set — thin-lined, luxury feel. Keyed by name so
 * data files can reference an icon with a string (e.g. service.icon = "crown").
 */
import type { ReactElement, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const Icons: Record<string, (p: IconProps) => ReactElement> = {
  crown: (p) => (
    <svg {...base} {...p}>
      <path d="M3 8l4 3 5-6 5 6 4-3-2 11H5L3 8z" />
      <path d="M5 19h14" />
    </svg>
  ),
  sparkle: (p) => (
    <svg {...base} {...p}>
      <path d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  spray: (p) => (
    <svg {...base} {...p}>
      <rect x="8" y="9" width="7" height="12" rx="1.5" />
      <path d="M15 11h2l2-2M15 14h3M19 5v.01M21 7v.01M19 9v.01M15 6l1.5-1.5" />
    </svg>
  ),
  scissors: (p) => (
    <svg {...base} {...p}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8 8l12 8M8 16L20 8" />
    </svg>
  ),
  leaf: (p) => (
    <svg {...base} {...p}>
      <path d="M4 20C4 10 11 4 20 4c0 9-6 16-16 16z" />
      <path d="M4 20c4-6 8-9 12-11" />
    </svg>
  ),
  gem: (p) => (
    <svg {...base} {...p}>
      <path d="M6 4h12l4 6-10 11L2 10l4-6z" />
      <path d="M2 10h20M9 4l3 17 3-17M6 4l3 6M18 4l-3 6" />
    </svg>
  ),
  flower: (p) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 9.5C12 6 10 4 12 2c2 2 0 4 0 7.5M12 14.5c0 3.5 2 5.5 0 7.5-2-2 0-4 0-7.5M9.5 12C6 12 4 14 2 12c2-2 4 0 7.5 0M14.5 12c3.5 0 5.5-2 7.5 0-2 2-4 0-7.5 0" />
    </svg>
  ),
  calendar: (p) => (
    <svg {...base} {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01" />
    </svg>
  ),
  star: (p) => (
    <svg {...base} {...p}>
      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.9 6.6 20l1-6.1L3.2 9.5l6.1-.9L12 3z" />
    </svg>
  ),
  whatsapp: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M17.5 14.4c-.3-.15-1.8-.9-2.1-1-.28-.1-.48-.15-.68.15-.2.3-.78 1-.96 1.2-.18.2-.35.22-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.53.07-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.3 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.08 1.8-.73 2.05-1.44.25-.7.25-1.3.18-1.44-.07-.13-.27-.2-.57-.35z" />
      <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.15l-.3-.18-3.1.8.83-3-.2-.3A8.2 8.2 0 1112 20.2z" />
    </svg>
  ),
  arrowRight: (p) => (
    <svg {...base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  plus: (p) => (
    <svg {...base} {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  phone: (p) => (
    <svg {...base} {...p}>
      <path d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </svg>
  ),
  mapPin: (p) => (
    <svg {...base} {...p}>
      <path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  clock: (p) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  mail: (p) => (
    <svg {...base} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  instagram: (p) => (
    <svg {...base} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5v.01" />
    </svg>
  ),
  facebook: (p) => (
    <svg {...base} {...p}>
      <path d="M14 8h2V5h-2a3 3 0 00-3 3v2H9v3h2v6h3v-6h2l1-3h-3V8a1 1 0 011-1z" />
    </svg>
  ),
  youtube: (p) => (
    <svg {...base} {...p}>
      <rect x="3" y="6" width="18" height="12" rx="3" />
      <path d="M10 9l5 3-5 3V9z" />
    </svg>
  ),
  check: (p) => (
    <svg {...base} {...p}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  ),
  award: (p) => (
    <svg {...base} {...p}>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5L8 21l4-2 4 2-1-7.5" />
    </svg>
  ),
  menu: (p) => (
    <svg {...base} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  close: (p) => (
    <svg {...base} {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
};

export function Icon({ name, ...props }: { name: string } & IconProps) {
  const Cmp = Icons[name] ?? Icons.sparkle;
  return <Cmp {...props} />;
}
