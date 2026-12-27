// Generated from icons/unlock.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Unlock({ size = 24, color = 'currentColor', strokeWidth = 3, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M7.5 10h9q3.5 0 3.5 3.5v4q0 3.5 -3.5 3.5h-9q-3.5 0 -3.5 -3.5v-4q0 -3.5 3.5 -3.5ZM7 10V8a5 5 0 0 1 9.8-1.5M12 15v1.5" />
    </svg>
  )
}
