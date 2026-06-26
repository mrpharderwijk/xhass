import { readdir, readFile, mkdir, writeFile, rm } from 'fs/promises'
import { join, dirname, basename, extname } from 'path'

const ANIMATED_ICONS_DIR = join(
  process.cwd(),
  'src/components/widgets/weather-widget/components/weather-icon/icons/animated'
)
const COMPONENTS_OUTPUT_DIR = join(
  process.cwd(),
  'src/components/widgets/weather-widget/components/weather-icon/icons/components'
)

function addIconSuffix(baseName: string): string {
  const parts = baseName.split('-')
  const lastPart = parts[parts.length - 1]
  
  if (/^\d+$/.test(lastPart)) {
    parts[parts.length - 1] = `icon-${lastPart}`
  } else {
    parts.push('icon')
  }
  
  return parts.join('-')
}

function kebabToPascal(kebab: string): string {
  return kebab
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')
}

function pascalToKebab(pascal: string): string {
  return pascal
    .replace(/([A-Z])/g, '-$1')
    .toLowerCase()
    .replace(/^-/, '')
}

function extractStyleContent(svgContent: string): string | null {
  const styleMatch = svgContent.match(/<style[^>]*>[\s\S]*?<!\[CDATA\[([\s\S]*?)\]\]>[\s\S]*?<\/style>/i)
  if (styleMatch && styleMatch[1]) {
    return styleMatch[1].trim()
  }
  return null
}

function convertKebabToCamel(str: string): string {
  return str.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
}

function convertSvgAttributesToJsx(jsx: string): string {
  const attributeMap: Record<string, string> = {
    'stroke-miterlimit': 'strokeMiterlimit',
    'stroke-dasharray': 'strokeDasharray',
    'stroke-dashoffset': 'strokeDashoffset',
    'font-family': 'fontFamily',
    'font-size': 'fontSize',
    'font-weight': 'fontWeight',
    'text-anchor': 'textAnchor',
    'letter-spacing': 'letterSpacing',
    'word-spacing': 'wordSpacing',
    'text-decoration': 'textDecoration',
    'baseline-shift': 'baselineShift',
    'dominant-baseline': 'dominantBaseline',
    'alignment-baseline': 'alignmentBaseline',
    'text-rendering': 'textRendering',
    'writing-mode': 'writingMode',
    'glyph-orientation-horizontal': 'glyphOrientationHorizontal',
    'glyph-orientation-vertical': 'glyphOrientationVertical',
    'kerning': 'kerning',
    'fill-opacity': 'fillOpacity',
    'stroke-opacity': 'strokeOpacity',
    'stop-color': 'stopColor',
    'stop-opacity': 'stopOpacity',
    'flood-color': 'floodColor',
    'flood-opacity': 'floodOpacity',
    'lighting-color': 'lightingColor',
    'color-interpolation': 'colorInterpolation',
    'color-interpolation-filters': 'colorInterpolationFilters',
    'color-profile': 'colorProfile',
    'color-rendering': 'colorRendering',
    'enable-background': 'enableBackground',
    'image-rendering': 'imageRendering',
    'shape-rendering': 'shapeRendering',
    'buffered-rendering': 'bufferedRendering',
    'mask-type': 'maskType',
    'paint-order': 'paintOrder',
    'vector-effect': 'vectorEffect',
    'marker-start': 'markerStart',
    'marker-end': 'markerEnd',
    'marker-mid': 'markerMid',
    'marker-width': 'markerWidth',
    'marker-height': 'markerHeight',
    'marker-units': 'markerUnits',
    'ref-x': 'refX',
    'ref-y': 'refY',
    'preserve-aspect-ratio': 'preserveAspectRatio',
  }

  let result = jsx

  for (const [kebab, camel] of Object.entries(attributeMap)) {
    const regex = new RegExp(`\\s${kebab.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}="([^"]*)"`, 'gi')
    result = result.replace(regex, ` ${camel}="$1"`)
  }

  result = result.replace(/\s([a-z]+)-([a-z-]+)="([^"]*)"/g, (match, prefix, rest, value) => {
    if (!attributeMap[`${prefix}-${rest}`]) {
      const camelAttr = convertKebabToCamel(`${prefix}-${rest}`)
      return ` ${camelAttr}="${value}"`
    }
    return match
  })

  return result
}

function convertSvgToJsx(svgContent: string): { jsx: string; hasStyles: boolean } {
  let jsx = svgContent
  const hasStyles = jsx.includes('<style')

  jsx = jsx.replace(/<\?xml[^>]*\?>/g, '')
  jsx = jsx.replace(/<!--[\s\S]*?-->/g, '')

  jsx = jsx.replace(/\sclass="([^"]*)"/g, ' className="$1"')

  jsx = jsx.replace(/\sxmlns="[^"]*"/g, '')
  jsx = jsx.replace(/\sversion="[^"]*"/g, '')

  jsx = jsx.replace(/\sxmlns:xlink="[^"]*"/g, ' xmlnsXlink="http://www.w3.org/1999/xlink"')

  jsx = jsx.replace(/\sxlink:href="([^"]*)"/g, ' xlinkHref="$1"')

  jsx = jsx.replace(/\sviewbox="([^"]*)"/gi, ' viewBox="$1"')

  jsx = convertSvgAttributesToJsx(jsx)

  jsx = jsx.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')

  jsx = jsx.trim()

  return { jsx, hasStyles }
}

function replaceClassWithCssModule(svgJsx: string): string {
  return svgJsx.replace(/className="([^"]*)"/g, (match, className) => {
    const classes = className.split(/\s+/).filter((cls: string) => cls.length > 0)
    if (classes.length === 1) {
      return `className={css['${classes[0]}']}`
    }
    const cssModuleArray = classes.map((cls: string) => `css['${cls}']`).join(', ')
    return `className={[${cssModuleArray}].filter(Boolean).join(' ')}`
  })
}

function generateComponentContent(
  componentName: string,
  svgJsx: string,
  fileName: string,
  hasStyles: boolean,
): string {
  let svgWithClassName = svgJsx

  if (hasStyles) {
    svgWithClassName = replaceClassWithCssModule(svgWithClassName)
  }

  const lines = svgWithClassName.split('\n')
  let svgStartLine = -1
  let svgEndLine = -1
  
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim()
    if (trimmed.startsWith('<svg') && !trimmed.includes('className')) {
      svgStartLine = i
    }
    if (svgStartLine >= 0 && trimmed.endsWith('>') && !trimmed.startsWith('</')) {
      svgEndLine = i
      break
    }
  }
  
  if (svgStartLine >= 0 && svgEndLine >= 0) {
    const svgTagLines = lines.slice(svgStartLine, svgEndLine + 1)
    const allAttrs: string[] = []
    
    for (const line of svgTagLines) {
      const trimmed = line.trim()
      if (!trimmed) {
        continue
      }
      
      if (trimmed.startsWith('<svg')) {
        const afterSvg = trimmed.slice(4).trim()
        if (afterSvg && !afterSvg.startsWith('>')) {
          const attrPart = afterSvg.endsWith('>') ? afterSvg.slice(0, -1).trim() : afterSvg
          if (attrPart && !attrPart.startsWith('version') && !attrPart.includes('className')) {
            allAttrs.push(attrPart)
          }
        }
        continue
      }
      
      if (trimmed.endsWith('>')) {
        const attrPart = trimmed.slice(0, -1).trim()
        if (attrPart && !attrPart.startsWith('version') && !attrPart.includes('className')) {
          allAttrs.push(attrPart)
        }
        break
      }
      
      if (!trimmed.startsWith('version') && !trimmed.includes('className')) {
        allAttrs.push(trimmed)
      }
    }
    
    const attrs = allAttrs
      .filter((attr) => attr.length > 0)
      .join(' ')
      .trim()
    
    const newSvgTag = attrs
      ? `<svg ${attrs} className={className}>`
      : `<svg className={className}>`
    
    lines.splice(svgStartLine, svgEndLine - svgStartLine + 1, newSvgTag)
    svgWithClassName = lines.join('\n')
  }

  const cleanedLines = svgWithClassName
    .split('\n')
    .map((line) => line.trimEnd())
    .filter((line, index, arr) => {
      if (index === 0 || index === arr.length - 1) {
        return true
      }
      const trimmed = line.trim()
      if (!trimmed) {
        return false
      }
      return true
    })

  const indentedSvg = cleanedLines
    .map((line) => '    ' + line)
    .join('\n')

  const defaultDataTestId = pascalToKebab(componentName)
  const svgWithDataTestId = indentedSvg.replace(
    /<svg([^>]*?)>/,
    (match, attrs) => {
      return `<svg${attrs} data-testid={dataTestId ?? '${defaultDataTestId}'}>`
    },
  )

  const cssImport = hasStyles ? `import css from './${fileName}.module.scss'\n\n` : ''

  return `${hasStyles ? '/* eslint-disable */\n' : ''}import { ReactElement } from 'react'
${cssImport}type ${componentName}Props = {
  className?: string
  dataTestId?: string
}

export function ${componentName}({ className, dataTestId }: ${componentName}Props): ReactElement {
  return (
${svgWithDataTestId}
  )
}
`
}

async function ensureDirectoryExists(dirPath: string): Promise<void> {
  try {
    await mkdir(dirPath, { recursive: true })
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') {
      throw error
    }
  }
}

async function clearComponentsDirectory(): Promise<void> {
  try {
    await rm(COMPONENTS_OUTPUT_DIR, { recursive: true, force: true })
    console.log('✓ Cleared components directory\n')
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      throw error
    }
  }
}

async function convertSvgFile(fileName: string): Promise<void> {
  const filePath = join(ANIMATED_ICONS_DIR, fileName)
  const svgContent = await readFile(filePath, 'utf-8')
  const { jsx: jsxContent, hasStyles } = convertSvgToJsx(svgContent)
  const styleContent = extractStyleContent(svgContent)

  const baseName = basename(fileName, extname(fileName))
  const iconBaseName = addIconSuffix(baseName)
  const componentName = kebabToPascal(iconBaseName)
  const componentDir = join(COMPONENTS_OUTPUT_DIR, iconBaseName)
  const componentFilePath = join(componentDir, `${iconBaseName}.tsx`)

  await ensureDirectoryExists(componentDir)

  const componentContent = generateComponentContent(
    componentName,
    jsxContent,
    iconBaseName,
    hasStyles,
  )
  await writeFile(componentFilePath, componentContent, 'utf-8')

  if (hasStyles && styleContent) {
    const scssFilePath = join(componentDir, `${iconBaseName}.module.scss`)
    await writeFile(scssFilePath, styleContent, 'utf-8')
    console.log(`✓ Converted ${fileName} → ${componentName} (+ CSS module)`)
  } else {
    console.log(`✓ Converted ${fileName} → ${componentName}`)
  }
}

async function main(): Promise<void> {
  try {
    console.log('Starting SVG to React component conversion...\n')

    await clearComponentsDirectory()
    await ensureDirectoryExists(COMPONENTS_OUTPUT_DIR)

    const files = await readdir(ANIMATED_ICONS_DIR)
    const svgFiles = files.filter((file) => file.endsWith('.svg'))

    if (svgFiles.length === 0) {
      console.log('No SVG files found in the animated folder.')
      return
    }

    console.log(`Found ${svgFiles.length} SVG file(s) to convert.\n`)

    for (const file of svgFiles) {
      await convertSvgFile(file)
    }

    console.log(`\n✓ Successfully converted ${svgFiles.length} SVG file(s) to React components!`)
    console.log(`Output directory: ${COMPONENTS_OUTPUT_DIR}`)
  } catch (error) {
    console.error('Error converting SVG files:', error)
    process.exit(1)
  }
}

main()
