// Generated from icons/file-image.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FileImage({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7 3h7l5 5v10q0 3-3 3H7q-3 0-3-3V6q0-3 3-3ZM5 17l5-5 4 4 2-2 3 3M9 8h.02" />
    </svg>
  )
}
