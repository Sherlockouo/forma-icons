// Generated from icons/node-js.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function NodeJs({ size = 24, color = 'currentColor', strokeWidth = 2.45, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9ZM9 15V9l6 6V9" />
    </svg>
  )
}
