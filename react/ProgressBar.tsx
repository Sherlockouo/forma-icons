// Generated from icons/progress-bar.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ProgressBar({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="3" y="8" width="18" height="8" rx="4" />
        <path d="M7 12h6" />
    </svg>
  )
}
