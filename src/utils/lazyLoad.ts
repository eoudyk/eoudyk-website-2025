import { lazy } from 'react'

// Helper function to lazy load named exports
export const lazyNamed = (path: string, exportName: string) =>
  lazy(() => import(path).then(module => ({ default: module[exportName] })))
