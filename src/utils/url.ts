/**
 * URL utility functions for encoding/decoding floor and room names
 */

/**
 * Encode a name for use in URL (lowercase, spaces to hyphens)
 */
export const encodeParam = (str: string): string => {
  return encodeURIComponent(str.toLowerCase().replace(/\s+/g, '-'))
}

/**
 * Decode a URL parameter back to a name (case-insensitive match)
 * Returns the original case version from the provided list
 */
export const decodeParam = (
  encoded: string,
  possibleValues: string[],
): string | null => {
  const decoded = decodeURIComponent(encoded).replace(/-/g, '_')

  // Find case-insensitive match
  const match = possibleValues.find(
    (val) => val.toLowerCase() === decoded.toLowerCase(),
  )

  return match || null
}
