// Generated from icons/folder-tree.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FolderTree({ size = 24, color = 'currentColor', strokeWidth = 2.7, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 3v14h7M3 7h7M12 3h7q2 0 2 2v3q0 2 -2 2h-7q-2 0 -2 -2v-3q0 -2 2 -2ZM12 14h7q2 0 2 2v3q0 2 -2 2h-7q-2 0 -2 -2v-3q0 -2 2 -2Z" />
    </svg>
  )
}
