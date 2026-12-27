// Generated from icons/we-com.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function WeCom({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M15 5Q6 1 3 10q-1 9 10 9l5 2-.7-3Q23 14 20 9M7 12q3 4 7 0m-3-3q5 1 8-5" />
    </svg>
  )
}
