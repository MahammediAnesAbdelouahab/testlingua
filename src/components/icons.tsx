import type { SVGProps } from 'react';

export function LinguaSphereLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>LinguaSphere Logo</title>
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="hsl(var(--primary))" stroke="none" />
      <path d="M12 2a10 10 0 0 0-4.54 18.23" stroke="hsl(var(--primary-foreground))" />
      <path d="M22 12a10 10 0 0 0-18.23-4.54" stroke="hsl(var(--primary-foreground))" />
      <path d="M2 12a10 10 0 0 0 4.54 8.23" stroke="hsl(var(--primary-foreground))" />
      <path d="M17.46 3.77a10 10 0 0 1 0 16.46" stroke="hsl(var(--primary-foreground))" />
    </svg>
  );
}
