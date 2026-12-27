// Generated from icons/signal.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Signal({ size = 24, color = 'currentColor', strokeWidth = 3.3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 19v-2m5 2v-6m6 6V9m5 10V5" />
    </svg>
  )
}
