'use client'

// The dynamic entry is intentionally separate from the static, tree-shakable barrel.
import { createElement, lazy, Suspense } from 'react'
import { loaders } from './loaders.js'

const components = new Map()

export function DynamicIcon({ name, fallback = null, ...props }) {
  if (!Object.prototype.hasOwnProperty.call(loaders, name)) return fallback
  if (!components.has(name)) {
    components.set(
      name,
      lazy(async () => ({ default: (await loaders[name]())[name] })),
    )
  }
  return createElement(Suspense, { fallback }, createElement(components.get(name), props))
}
