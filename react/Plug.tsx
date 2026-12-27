// Generated from icons/plug.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Plug({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M6 9h12v3a6 6 0 0 1-12 0ZM9 3v6m6-6v6M12 18v3" />
    </svg>
  )
}
