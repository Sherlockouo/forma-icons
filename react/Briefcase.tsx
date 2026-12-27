// Generated from icons/briefcase.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Briefcase({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 7h12q3 0 3 3v7q0 3 -3 3h-12q-3 0 -3 -3v-7q0 -3 3 -3ZM9 7V3h6v4M3 12q9 4 18 0M12 14v2" />
    </svg>
  )
}
