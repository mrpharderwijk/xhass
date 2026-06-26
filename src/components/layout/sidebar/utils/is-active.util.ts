export const isActive = (pathname: string, path: string): boolean => {
  return pathname === path
}

export const hasActiveChild = (pathname: string, basePath: string): boolean => {
  return pathname.startsWith(basePath) && pathname !== basePath
}
