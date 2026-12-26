// Generated from icons/dashboard.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Dashboard({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="2.8" y="3.5" width="18.4" height="17" rx="4.6" />
        <path d="M3.5 10h17M10 10v10" />
    </svg>
  )
}
