// Generated from icons/podcast.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Podcast({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="8.5" y="2.7" width="7" height="11" rx="3.5" />
        <path d="M4 10Q4 18 12 18T20 10M12 18V21.5" strokeWidth="2.8" />
    </svg>
  )
}
