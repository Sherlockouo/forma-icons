// Generated from icons/log-in.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function LogIn({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M13 3.5h4q4 0 4 4v9q0 4-4 4h-4M3 12h12l-4.5-4.5M15 12l-4.5 4.5" />
    </svg>
  )
}
