// Generated from icons/export.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Export({ size = 24, color = 'currentColor', strokeWidth = 2.85, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 21H6q-3 0-3-3V9q0-3 3-3h3M9 15q0-7 7-7h5m-4-4 4 4-4 4" />
    </svg>
  )
}
