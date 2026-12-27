// Generated from icons/teams.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Teams({ size = 24, color = 'currentColor', strokeWidth = 2.15, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 10h10v10H3ZM6 13h4m-2 0v4M15 11h6v4q0 5-6 4M8.5 5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0ZM17 6a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z" />
    </svg>
  )
}
