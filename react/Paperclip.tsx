// Generated from icons/paperclip.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Paperclip({ size = 24, color = 'currentColor', strokeWidth = 2.55, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M20 11 12 19A5.3 5.3 0 0 1 4.5 11.5L12 4a3.6 3.6 0 0 1 5.1 5.1L10 16a1.9 1.9 0 0 1-2.7-2.7L14 7" />
    </svg>
  )
}
