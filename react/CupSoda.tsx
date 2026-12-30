// Generated from icons/cup-soda.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function CupSoda({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 8h12l-1.5 11q-.3 2-2.3 2H9.8q-2 0-2.3-2Z" />
        <path d="M4.5 8h15" />
        <path d="M12 8l1.2-4.8L16.5 3" />
        <path d="M7.5 13.5h9" />
    </svg>
  )
}
