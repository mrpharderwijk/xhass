import { ReactElement } from 'react'
type MoonFullIconProps = {
  className?: string
  dataTestId?: string
}

export function MoonFullIcon({ className, dataTestId }: MoonFullIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'moon-full-icon'}>
    	<circle cx="32" cy="32" r="17.5" fill="none" stroke="#72b9d5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"/>
    </svg>
  )
}
