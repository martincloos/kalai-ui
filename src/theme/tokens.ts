export type ThemeMode = 'dark' | 'light'

export interface ThemeColors {
  bg: string
  surface: string
  surface2: string
  line: string
  text: string
  textDim: string
  accentA: string
  onAccentA: string
  accentR: string
  onAccentR: string
  good: string
  warn: string
  bad: string
}

/**
 * "dark" = Profundo, "light" = Nórdico. No son dos estilos separados: son
 * los mismos nombres de token con dos juegos de valores. accentA es el
 * acento de Coach Data (teal), accentR el de Regatta RC (ámbar/terracota).
 * El teal claro (#0d9488) es el mismo que usa la marca Kalai real.
 */
export const colors: Record<ThemeMode, ThemeColors> = {
  dark: {
    bg: '#0a121c',
    surface: '#101b28',
    surface2: '#16283a',
    line: '#223449',
    text: '#eef4f8',
    textDim: '#7f93a8',
    accentA: '#2dd4bf',
    onAccentA: '#04241f',
    accentR: '#ff9a4d',
    onAccentR: '#301400',
    good: '#34d399',
    warn: '#fbbf24',
    bad: '#f87171',
  },
  light: {
    bg: '#eef0ee',
    surface: '#ffffff',
    surface2: '#f5f6f4',
    line: '#dde1de',
    text: '#12181a',
    textDim: '#5c6663',
    accentA: '#0d9488',
    onAccentA: '#eafbf8',
    accentR: '#c2451c',
    onAccentR: '#fdf1ec',
    good: '#2f8f5c',
    warn: '#a9700f',
    bad: '#b23a34',
  },
}

export const radii = {
  sm: 12,
  md: 18,
  lg: 30,
  pill: 999,
} as const

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const

/** A = Coach Data, R = Regatta RC. Cada app pasa la suya a los componentes que aceptan `accent`. */
export type AppAccent = 'A' | 'R'
