// Generated from icons/desktop.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Desktop({ size = 24, color = 'currentColor', strokeWidth = 3.2, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <rect x="2.7" y="3.6" width="18.6" height="13" rx="3.2" />
        <path d="M12 17v3.5m-4 0h8" />
    </svg>
  )
}
