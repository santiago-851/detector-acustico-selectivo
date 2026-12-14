import type { ReactNode, SVGProps } from 'react'

type IconName = 'arrow' | 'down' | 'github' | 'menu' | 'close' | 'document' | 'download' | 'pause' | 'play' | 'wave' | 'stop' | 'reset' | 'plus' | 'minus' | 'expand'

const paths: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  down: <path d="M12 4v16m-6-6 6 6 6-6" />,
  github: <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.8c0-1.1-.4-1.8-.9-2.2 3-.3 6.2-1.5 6.2-6.8 0-1.5-.5-2.7-1.4-3.6.1-.4.6-1.8-.1-3.6 0 0-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.7 0C5.9.9 4.8 1.3 4.8 1.3c-.7 1.8-.2 3.2-.1 3.6a5.3 5.3 0 0 0-1.4 3.6c0 5.3 3.2 6.5 6.2 6.8-.4.4-.8 1.1-.8 2.2v3.8" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  document: <><path d="M14 3H5v18h14V8zM14 3v5h5" /><path d="M8 12h8M8 16h6" /></>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />,
  pause: <path d="M8 5v14M16 5v14" />,
  play: <path d="m8 4 12 8-12 8z" />,
  wave: <path d="M1 12h3c2 0 2-8 4-8s2 16 4 16 2-16 4-16 2 8 4 8h3" />,
  stop: <path d="M6 6h12v12H6z" />,
  reset: <path d="M3 10a9 9 0 1 1 2 8M3 4v6h6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />,
}

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>
}
