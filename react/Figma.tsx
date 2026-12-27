// Generated from icons/figma.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function Figma({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3h3a3 3 0 0 1 0 6H9a3 3 0 0 1 0-6Zm0 0v15a3 3 0 1 1-3-3h3m-3 0a3 3 0 0 1 0-6M12 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z" />
    </svg>
  )
}
