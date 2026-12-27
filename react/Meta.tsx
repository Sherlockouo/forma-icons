// Generated from icons/meta.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Meta({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 12C9 6 4 1 3 15q0 7 5 3l8-11q5-3 5 9 0 6-5 1Z" />
    </svg>
  )
}
