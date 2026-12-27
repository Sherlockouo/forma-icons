// Generated from icons/folder-open.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FolderOpen({ size = 24, color = 'currentColor', strokeWidth = 2.9, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 16V7q0-3 3-3h4l3 3h5M3 18l3-7h15l-3 9H5q-2 0-2-2Z" />
    </svg>
  )
}
