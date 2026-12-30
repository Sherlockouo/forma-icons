// Generated from icons/form-select.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FormSelect({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="3" y="6.5" width="18" height="11" rx="3" />
        <path d="M7 12h4.5" />
        <path d="M14.5 10.8l2 2.2 2-2.2" />
    </svg>
  )
}
