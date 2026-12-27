// Generated from icons/messages.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Messages({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 15V6q0-3 3-3h8q3 0 3 3v4q0 3-3 3H7ZM9 17q0 1.5 3 1.5h5l4 2.5V9" />
    </svg>
  )
}
