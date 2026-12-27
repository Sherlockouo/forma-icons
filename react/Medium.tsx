// Generated from icons/medium.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Medium({ size = 24, color = 'currentColor', strokeWidth = 2.5, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M2.3 12a5.2 5.2 0 1 0 10.4 0a5.2 5.2 0 1 0 -10.4 0ZM16 6q-4 6 0 12 4-6 0-12Zm5 2v8" />
    </svg>
  )
}
