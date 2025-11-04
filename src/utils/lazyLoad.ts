import { lazy } from 'react'

// Helper function to lazy load named exports
// Must accept a function that returns the import() promise so Vite can statically analyze it
export const lazyNamed = <T extends Record<string, any>>(
  importFn: () => Promise<T>,
  exportName: keyof T
) => lazy(() => importFn().then(module => ({ default: module[exportName] })))
