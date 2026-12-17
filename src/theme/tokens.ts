import type { TextStyle } from 'react-native'

export type ThemeMode = 'dark' | 'light'

export interface ThemeColors {
  bg: string
  surface: string
  surface2: string
  line: string
  text: string
  textDim: string
  /** Texto apagado: rótulos chicos, horas de una lista. */
  textFaint: string
  /** Acento único (naranja boya): acción principal, boyas, lo que más importa. */
  accentA: string
  onAccentA: string
  /** Naranja para texto chico sobre el fondo (el boya puro no se lee al sol). */
  accentInk: string
  /** Regatta RC usa el mismo acento que Coach Data: las apps se distinguen por el nombre. */
  accentR: string
  onAccentR: string
  /** Segundo acento, solo dentro de Regatta RC. */
  senal: string
  onSenal: string
  /** Datos: curva de viento, series, precisión buena. */
  carta: string
  /** Corriente en mapas y gráficos; campos de marca. */
  navy: string
  /** Solo amura babor. */
  babor: string
  /** Solo amura estribor. */
  estribor: string
  good: string
  warn: string
  bad: string
}

/**
 * "Carta de regata" (DESIGN.md en el repo raíz). "light" es el tema de día,
 * el principal: se lee al sol. "dark" es el de noche (madrugada, atardecer),
 * navy profundo, nunca negro. Los mismos nombres de token con dos juegos de
 * valores.
 *
 * Rojo y verde quedan reservados para las amuras (`babor`/`estribor`): un
 * error no es rojo sino naranja boya oscuro (`bad`), y "bien" es azul carta
 * (`good`).
 */
export const colors: Record<ThemeMode, ThemeColors> = {
  light: {
    bg: '#ffffff',
    surface: '#ffffff',
    surface2: '#eef4f8',
    line: '#d9e1e8',
    text: '#0e1d33',
    textDim: '#4f5f73',
    textFaint: '#8a97a8',
    accentA: '#ff5b14',
    onAccentA: '#ffffff',
    accentInk: '#c93e00',
    accentR: '#ff5b14',
    onAccentR: '#ffffff',
    senal: '#f5c400',
    onSenal: '#0e1d33',
    carta: '#2f6f9f',
    navy: '#0e1d33',
    babor: '#d7263d',
    estribor: '#0f9d58',
    good: '#2f6f9f',
    warn: '#c93e00',
    bad: '#c93e00',
  },
  dark: {
    bg: '#0a1626',
    surface: '#102038',
    surface2: '#16294a',
    line: '#24395a',
    text: '#eef4f8',
    textDim: '#a3b3c6',
    textFaint: '#6f8299',
    accentA: '#ff5b14',
    onAccentA: '#ffffff',
    accentInk: '#ff8a52',
    accentR: '#ff5b14',
    onAccentR: '#ffffff',
    senal: '#f5c400',
    onSenal: '#0e1d33',
    carta: '#7fb3dc',
    navy: '#cfe2ec',
    babor: '#ff5a6e',
    estribor: '#3ccf8a',
    good: '#7fb3dc',
    warn: '#ff8a52',
    bad: '#ff8a52',
  },
}

/** 4 chips, 6 botones/inputs/flotantes, 10 paneles. No todo redondo. */
export const radii = {
  xs: 4,
  sm: 6,
  md: 10,
  lg: 10,
  pill: 999,
} as const

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const

/**
 * Nombres de las fuentes tal como las registra
 * `@expo-google-fonts/barlow` y `@expo-google-fonts/barlow-condensed`. La app
 * las carga (useFonts) antes de mostrar nada; kalai-ui solo usa los nombres.
 * Con fuentes propias no se usa `fontWeight`: cada peso es otra familia.
 */
export const fonts = {
  regular: 'Barlow_400Regular',
  medium: 'Barlow_500Medium',
  semibold: 'Barlow_600SemiBold',
  bold: 'Barlow_700Bold',
  numMedium: 'BarlowCondensed_500Medium',
  numSemibold: 'BarlowCondensed_600SemiBold',
  numBold: 'BarlowCondensed_700Bold',
} as const

/** Familia de Barlow para un `fontWeight` de React Native. */
export function fontFor(weight?: TextStyle['fontWeight'] | number | null): string {
  const w = typeof weight === 'number' ? weight : weight === 'bold' ? 700 : weight === 'normal' || weight == null ? 400 : parseInt(String(weight), 10) || 400
  if (w >= 700) return fonts.bold
  if (w >= 600) return fonts.semibold
  if (w >= 500) return fonts.medium
  return fonts.regular
}

/** Lecturas numéricas (rumbos, velocidades, horas): Barlow Condensed tabular. */
export const numeric: TextStyle = {
  fontFamily: fonts.numBold,
  fontVariant: ['tabular-nums'],
}

/** A = Coach Data, R = Regatta RC. Cada app pasa la suya a los componentes que aceptan `accent`. */
export type AppAccent = 'A' | 'R'
