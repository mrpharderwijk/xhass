import {
  createContext,
  PropsWithChildren,
  ReactElement,
  useContext,
  useState,
} from 'react'

type DropDownContextState = {
  currentOpenDropDown: string | null
  openDropDown: (dropDownId: string) => void
  closeDropDown: (dropDownId: string) => void
}

const DropDownContext = createContext<DropDownContextState | null>(null)

export function DropDownContextProvider({
  children,
}: PropsWithChildren): ReactElement {
  const [currentOpenDropDown, setCurrentOpenDropDown] = useState<string | null>(
    null,
  )

  function openDropDown(dropDownId: string): void {
    setCurrentOpenDropDown(dropDownId)
  }

  function closeDropDown(dropDownId: string): void {
    if (currentOpenDropDown === dropDownId) {
      setCurrentOpenDropDown(null)
    }
  }

  return (
    <DropDownContext.Provider
      value={{ currentOpenDropDown, openDropDown, closeDropDown }}
    >
      {children}
    </DropDownContext.Provider>
  )
}

export function useDropDownContext(): DropDownContextState {
  const context = useContext(DropDownContext)

  if (!context) {
    throw new Error(
      'useDropDownContext must be used within a DropDownContextProvider',
    )
  }

  return context
}
