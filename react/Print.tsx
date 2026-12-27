// Generated from icons/print.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Print({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 9V3h10v6M7 17H5q-2 0-2-2v-4q0-2 2-2h14q2 0 2 2v4q0 2-2 2h-2M7 14h10v7H7Z" />
    </svg>
  )
}
