// Generated from icons/external-link.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ExternalLink({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M10 4H7Q3 4 3 8v9q0 4 4 4h9q4 0 4-4v-3M11 13l9-9m-6-.5h6.5V10" />
    </svg>
  )
}
