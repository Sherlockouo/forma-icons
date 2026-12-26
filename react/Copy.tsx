// Generated from icons/copy.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Copy({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="8.5" y="8.5" width="12.5" height="13" rx="3.2" />
        <path d="M15 4Q14.2 2.5 12 2.5H6Q3 2.5 3 6v6q0 2 1.4 2.5" />
    </svg>
  )
}
