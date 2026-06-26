import { ReactElement } from 'react'
type MoonNewIconProps = {
  className?: string
  dataTestId?: string
}

export function MoonNewIcon({ className, dataTestId }: MoonNewIconProps): ReactElement {
  return (
    <svg viewBox="0 0 64 64" className={className} data-testid={dataTestId ?? 'moon-new-icon'}>
    	<circle cx="32" cy="32" r="17.5" transform="translate(-13.25 32) rotate(-45)" fill="none" stroke="#e5e7eb" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" strokeDasharray="1.96 5.89"/>
    </svg>
  )
}
