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
  /** Botón principal. De día azul; de noche naranja boya (es el único naranja de la pantalla). */
  primary: string
  onPrimary: string
  /** Links, íconos, pestaña activa, lo elegido, sliders. De día azul; de noche blanco. Nunca naranja. */
  tint: string
  onTint: string
  /** Toque naranja boya: solo lo que está vivo (última lectura de viento, medición o timer en curso) y las boyas. */
  accentA: string
  onAccentA: string
  /** Naranja para texto chico: avisos y errores (el boya puro no se lee al sol). */
  accentInk: string
  /** Regatta RC usa el mismo acento que Coach Data: las apps se distinguen por el nombre. */
  accentR: string
  onAccentR: string
  /** Segundo acento, solo dentro de Regatta RC. */
  senal: string
  onSenal: string
  /** Datos: curva de viento, series, precisión buena. */
  carta: string
  /** Corriente en gráficos y flechas; campos de marca. */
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
 * el principal: blanco con azul, se lee al sol. "dark" es el de noche: negro
 * con naranja y grises neutros, sin nada de azul (pedido de Martín,
 * 2026-12-18: naranja sobre navy no combinaba). Los mismos nombres de token
 * con dos juegos de valores.
 *
 * El naranja se usa poco: el botón principal de noche, lo que está vivo
 * (`accentA`) y los avisos (`warn`/`bad`). Para todo lo demás que se toca o
 * está elegido va `tint`.
 *
 * Rojo y verde quedan reservados para las amuras (`babor`/`estribor`).
 */
export const colors: Record<ThemeMode, ThemeColors> = {
  light: {
    bg: '#ffffff',
    surface: '#ffffff',
    surface2: '#eef4f8',
    line: '#d9e1e8',
    text: '#0e1d33',
    textDim: '#4f5f73',
    textFaint: '#66748a',
    primary: '#17508a',
    onPrimary: '#ffffff',
    tint: '#17508a',
    onTint: '#ffffff',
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
    bg: '#000000',
    surface: '#141414',
    surface2: '#242424',
    line: '#3a3a3a',
    text: '#f5f5f5',
    textDim: '#b8b8b8',
    textFaint: '#8a8a8a',
    primary: '#ff5b14',
    onPrimary: '#000000',
    tint: '#f5f5f5',
    onTint: '#000000',
    accentA: '#ff5b14',
    onAccentA: '#000000',
    accentInk: '#ff8a52',
    accentR: '#ff5b14',
    onAccentR: '#000000',
    senal: '#f5c400',
    onSenal: '#000000',
    carta: '#d6d6d6',
    navy: '#a3a3a3',
    babor: '#ff5a6e',
    estribor: '#3ccf8a',
    good: '#f5f5f5',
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

/** A = Coach Data, R = Regatta RC. Hoy las dos se ven igual; los componentes lo aceptan por compatibilidad. */
export type AppAccent = 'A' | 'R'
