// Generated from icons/yuan.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Yuan({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M5 3.5l7 7.5 7-7.5M5 11h14M6 16h12m-6-5v10" />
    </svg>
  )
}
