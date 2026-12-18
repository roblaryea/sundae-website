'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { formatPacingSeries } from './pacingSeries'

type Display = ReturnType<typeof formatPacingSeries>
const PacingContext = createContext<Display | null>(null)

export function PacingFormat({ value, children }: { value: Display; children: ReactNode }) {
  return <PacingContext.Provider value={value}>{children}</PacingContext.Provider>
}

// A live language switch can precede the next server response.
export function usePacingFormat(intl: string, currency: string) {
  const value = useContext(PacingContext)
  return value?.intl === intl && value.currency === currency ? value : null
}
