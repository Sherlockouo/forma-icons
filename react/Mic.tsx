// Generated from icons/mic.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Mic({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3h0q3 0 3 3v5q0 3 -3 3h-0q-3 0 -3 -3v-5q0 -3 3 -3ZM5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  )
}
