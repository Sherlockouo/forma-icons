// Generated from icons/folder-heart.svg · Forma Icons · MIT
import type { SVGProps } from 'react'

export function FolderHeart({ size = 24, color = 'currentColor', strokeWidth = 2.35, ...props }:
  SVGProps<SVGSVGElement> & { size?: number | string }) {
  const labeled = props['aria-label'] || props['aria-labelledby']
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} color={color}
      fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden={labeled ? undefined : true} role={labeled ? 'img' : undefined} {...props}>
      <path d="M3 7q0-3 3-3h4l3 3h5q3 0 3 3v7q0 3-3 3H6q-3 0-3-3ZM12 17q-7-4-3-6 1-1 3 1 2-2 3-1 4 2-3 6Z" />
    </svg>
  )
}
