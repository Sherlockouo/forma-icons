// Generated from icons/send.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Send({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4 9.5 19 3.4q2.3-.9 1.6 1.6l-5 15q-.8 2-2 .3L10 14l-6-2.5q-2-1 0-2ZM10 14l5-5" />
    </svg>
  )
}
