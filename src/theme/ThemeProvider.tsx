import React, { createContext, useContext, useMemo } from 'react'
import { useColorScheme } from 'react-native'
import { colors, radii, spacing, fonts, ThemeMode, ThemeColors } from './tokens'

interface ThemeContextValue {
  mode: ThemeMode
  colors: ThemeColors
  radii: typeof radii
  spacing: typeof spacing
  fonts: typeof fonts
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

interface ThemeProviderProps {
  children: React.ReactNode
  /** Fuerza claro/oscuro ignorando el sistema operativo. Pensado para un toggle manual en Configuración, si se agrega más adelante. */
  forceMode?: ThemeMode
}

export function ThemeProvider({ children, forceMode }: ThemeProviderProps) {
  const systemScheme = useColorScheme()
  // De día por defecto (se lee al sol): solo noche si el sistema lo pide.
  const mode: ThemeMode = forceMode ?? (systemScheme === 'dark' ? 'dark' : 'light')
  const value = useMemo(() => ({ mode, colors: colors[mode], radii, spacing, fonts }), [mode])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme debe usarse dentro de <ThemeProvider>')
  return ctx
}
