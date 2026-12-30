// Generated from icons/tree-pine.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function TreePine({ size = 24, color = 'currentColor', strokeWidth = 2.75, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3L6.5 10.5h3L5 17h14l-4.5-6.5h3Z" />
        <path d="M12 17v4" />
    </svg>
  )
}
