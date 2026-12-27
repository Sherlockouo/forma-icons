// Generated from icons/git-lab.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function GitLab({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 14l2-10 3 6h8l3-6 2 10-9 7ZM8 10l4 11 4-11" />
    </svg>
  )
}
