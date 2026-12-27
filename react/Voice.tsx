// Generated from icons/voice.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Voice({ size = 24, color = 'currentColor', strokeWidth = 2.8, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM3 20q0-5 4.5-5t5 5M15 9q2 3 0 6m4-10q4 7 0 14" />
    </svg>
  )
}
