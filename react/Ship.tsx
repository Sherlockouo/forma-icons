// Generated from icons/ship.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Ship({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3v3" />
        <path d="M6.5 11V7.5q0-1.5 1.5-1.5h8q1.5 0 1.5 1.5V11" />
        <path d="M3.5 12l2 5.5Q7 20 12 20t6.5-2.5l2-5.5-8.5-2.5Z" />
        <path d="M12 9.5V19" />
    </svg>
  )
}
