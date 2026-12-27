// Generated from icons/archive-restore.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function ArchiveRestore({ size = 24, color = 'currentColor', strokeWidth = 2.65, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M4.5 3h15q1.5 0 1.5 1.5v2q0 1.5 -1.5 1.5h-15q-1.5 0 -1.5 -1.5v-2q0 -1.5 1.5 -1.5ZM5 9v11h14V9M9 15l3-3 3 3m-3-3v7" />
    </svg>
  )
}
