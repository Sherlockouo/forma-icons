// Generated from icons/grip.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Grip({ size = 24, color = 'currentColor', strokeWidth = 3.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M8.5 5h.01M15.5 5h.01M8.5 12h.01M15.5 12h.01M8.5 19h.01M15.5 19h.01" />
    </svg>
  )
}
