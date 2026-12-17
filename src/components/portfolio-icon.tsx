import type { ReactNode } from "react";

export type IconName =
  | "activity"
  | "award"
  | "arrowRight"
  | "arrowUpRight"
  | "briefcase"
  | "building"
  | "calendar"
  | "code"
  | "database"
  | "eye"
  | "eyeOff"
  | "externalLink"
  | "fileDown"
  | "folder"
  | "github"
  | "gitCommit"
  | "gauge"
  | "layers"
  | "mail"
  | "mapPin"
  | "menu"
  | "mongo"
  | "next"
  | "node"
  | "phone"
  | "react"
  | "send"
  | "tailwind"
  | "terminal"
  | "wrench"
  | "close";

const paths: Record<IconName, ReactNode> = {
  activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  award: <><circle cx="12" cy="8" r="6" /><path d="m8.2 13.2-1.1 8 4.9-2.6 4.9 2.6-1.1-8M10 8l1.3 1.3L14 6.7" /></>,
  arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M7 7h10v10" />,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" /></>,
  building: <><path d="M4 21V5l8-3v19m0-14h8v14M2 21h20" /><path d="M7 7h2m-2 4h2m-2 4h2m7-2h2m-2 4h2" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  eye: <><path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.5" /></>,
  eyeOff: <><path d="m3 3 18 18M10.6 6.2A10.7 10.7 0 0 1 12 6c6.3 0 9.5 6 9.5 6a16 16 0 0 1-3.1 3.6M6.2 6.3C3.9 7.7 2.5 12 2.5 12s3.2 6 9.5 6c1 0 1.9-.2 2.7-.5" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>,
  externalLink: <><path d="M14 4h6v6m-11 4L20 4" /><path d="M18 13v6a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></>,
  fileDown: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6m-8 3v7m-3-3 3 3 3-3" /></>,
  folder: <path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
  github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.9 1.4a13.6 13.6 0 0 0-7.1 0C3 1.1 1.8 1.5 1.8 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 .3 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" transform="translate(2 0)" /></>,
  gitCommit: <><circle cx="12" cy="12" r="4" /><path d="M12 2v6m0 8v6M2 12h6m8 0h6" /></>,
  gauge: <><path d="M4.9 19a9 9 0 1 1 14.2 0M12 13l4-4" /><path d="M12 3v2m8.2 4.2-1.4 1.4M3.2 9.2l1.4 1.4" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  mapPin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  mongo: <><path d="M12 22c-.3-4.4-.7-8.3 0-15 1.7 2.5 3.2 4.8 3.2 7.7 0 3.4-1.6 5.7-3.2 7.3ZM12 3c-1.7 2.3-3.7 5.4-3.7 9.2 0 4 1.7 7.1 3.7 9.8" /></>,
  next: <><circle cx="12" cy="12" r="9" /><path d="M7.5 16V8l9 8V8" /></>,
  node: <><path d="m12 2 8.7 5v10L12 22l-8.7-5V7L12 2Z" /><path d="M9 16V8l6 8V8" /></>,
  phone: <path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-7-7l3-2-3-5Z" />,
  react: <><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" /></>,
  tailwind: <><path d="M2 12c2.4-4.8 5.3-7.2 8.7-7.2 5.1 0 5.7 7.2 10.8 7.2-2.4 4.8-5.3 7.2-8.7 7.2C7.7 19.2 7.1 12 2 12Z" /><path d="M9 12c1.2-2.4 2.7-3.6 4.4-3.6 2.5 0 2.9 3.6 5.4 3.6" /></>,
  terminal: <><path d="m4 7 5 5-5 5m8 0h8" /></>,
  wrench: <><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L15 12l-3-3 2.7-2.7Z" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
};

export function PortfolioIcon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
