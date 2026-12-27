// Generated from icons/scale.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Scale({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3v17M6 21h12M5 6h14M5 6l-3 8q3 3 6 0ZM19 6l-3 8q3 3 6 0Z" />
    </svg>
  )
}
