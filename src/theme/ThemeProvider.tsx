import React, { createContext, useContext, useMemo } from 'react'
import { useColorScheme } from 'react-native'
import { colors, radii, spacing, ThemeMode, ThemeColors } from './tokens'

interface ThemeContextValue {
  mode: ThemeMode
  colors: ThemeColors
  radii: typeof radii
  spacing: typeof spacing
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

interface ThemeProviderProps {
  children: React.ReactNode
  /** Fuerza claro/oscuro ignorando el sistema operativo. Pensado para un toggle manual en Configuración, si se agrega más adelante. */
  forceMode?: ThemeMode
}

export function ThemeProvider({ children, forceMode }: ThemeProviderProps) {
  const systemScheme = useColorScheme()
  const mode: ThemeMode = forceMode ?? (systemScheme === 'light' ? 'light' : 'dark')
  const value = useMemo(() => ({ mode, colors: colors[mode], radii, spacing }), [mode])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme debe usarse dentro de <ThemeProvider>')
  return ctx
}
