export const hasActiveChild = (pathname: string, basePath: string): boolean => {
  return pathname.startsWith(basePath) && pathname !== basePath
}
