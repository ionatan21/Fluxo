import type { ReactNode, SVGProps } from 'react'

export type IconName = 'arrow-up' | 'check' | 'chevron-down' | 'moon' | 'plus' | 'sparkles' | 'sun' | 'wallet' | 'x'

type IconProps = SVGProps<SVGSVGElement> & { name: IconName; size?: number }

const paths: Record<IconName, ReactNode> = {
  'arrow-up': <path d="m18 15-6-6-6 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  sparkles: <path d="m12 3-1.1 3.4a6 6 0 0 1-3.8 3.8L4 11.3l3.1 1a6 6 0 0 1 3.8 3.8L12 20l1.1-3.9a6 6 0 0 1 3.8-3.8l3.1-1-3.1-1.1a6 6 0 0 1-3.8-3.8L12 3Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></>,
  wallet: <><path d="M19 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h14v10H5a3 3 0 0 1-3-3V6" /><path d="M16 13h.01" /></>,
  x: <path d="M18 6 6 18M6 6l12 12" />,
}

export function Icon({ name, size = 20, ...props }: IconProps) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" {...props}>
      {paths[name]}
    </svg>
  )
}
