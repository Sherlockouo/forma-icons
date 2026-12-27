// Generated from icons/apple.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Apple({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M18.7 7q-3-2-6.7.3C4 3 1 12 7 20q1.6 1.8 5 .3 3.4 1.5 5-.3l2.5-4q-6-4-.8-9ZM13 5l3-2.5" />
    </svg>
  )
}
