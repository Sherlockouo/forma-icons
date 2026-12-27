// Generated from icons/message-circle.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function MessageCircle({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4.5 15.5Q3 14 3 11.5C3 .5 21 .5 21 11.5q0 9-11.5 8L4 21Z" />
    </svg>
  )
}
