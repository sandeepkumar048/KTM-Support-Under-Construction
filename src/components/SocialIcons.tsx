import type { SVGProps } from 'react';

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M13.5 22v-8.8h2.96l.44-3.44H13.5V7.56c0-1 .28-1.67 1.7-1.67h1.82V2.82A24.5 24.5 0 0 0 14.37 2.68c-2.62 0-4.42 1.6-4.42 4.54v2.54H6.98v3.44h2.97V22h3.55Z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.35" cy="6.65" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.06 8.22C14.27 8.22 13.24 9.21 12.74 10.02V8.5H9.38C9.42 9.48 9.38 19.5 9.38 19.5H12.74V13.36C12.74 13.02 12.77 12.69 12.87 12.45C13.14 11.78 13.75 11.09 14.79 11.09C16.14 11.09 16.71 12.11 16.71 13.61V19.5H20.44V13.02Z" />
    </svg>
  );
}
