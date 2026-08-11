import React from 'react'
import Svg, { Path, Circle } from 'react-native-svg'
import type { IconProps } from './types'

/**
 * Set de íconos propio de Kalai Analytics — reemplaza los emojis que había
 * en las pantallas (💨🌊🚩📊👤⚙️📅). Trazo 1.8, esquinas redondeadas,
 * mismo lenguaje que se usa en todas las apps.
 */

function base(size: number) {
  return { fill: 'none' as const, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, width: size, height: size, viewBox: '0 0 24 24' }
}

export function WindIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Path d="M3 8h11a3 3 0 1 0-2.5-4.7" />
      <Path d="M3 13h15a3 3 0 1 1-2.5 4.7" />
      <Path d="M3 18h7" />
    </Svg>
  )
}

export function CurrentIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Path d="M2 8c2 2 4 2 6 0s4-2 6 0 4 2 6 0" />
      <Path d="M2 14c2 2 4 2 6 0s4-2 6 0 4 2 6 0" />
      <Path d="M2 20c2 2 4 2 6 0s4-2 6 0 4 2 6 0" />
    </Svg>
  )
}

export function CourseIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Path d="M6 21V4" />
      <Path d="M6 4l12 4-12 4" />
    </Svg>
  )
}

export function AnalysisIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Path d="M3 20V10M10 20V4M17 20v-7" />
    </Svg>
  )
}

export function ProfileIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Circle cx={12} cy={8} r={3.5} />
      <Path d="M5 20c1.5-4 4-5.5 7-5.5S18.5 16 20 20" />
    </Svg>
  )
}

export function SettingsIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Circle cx={12} cy={12} r={3} />
      <Path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
    </Svg>
  )
}

export function ShareIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Circle cx={6} cy={12} r={2.2} />
      <Circle cx={18} cy={6} r={2.2} />
      <Circle cx={18} cy={18} r={2.2} />
      <Path d="M8 11l8-4M8 13l8 4" />
    </Svg>
  )
}

export function EventsIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Path d="M3 5h18v16H3z" />
      <Path d="M3 10h18M8 3v4M16 3v4" />
    </Svg>
  )
}

export function VenueIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Path d="M4 18l6-13 4 9 3-5 3 9" />
    </Svg>
  )
}

export function CodeIcon({ size = 24, color = '#000' }: IconProps) {
  return (
    <Svg {...base(size)} stroke={color}>
      <Path d="M3 9h13v10H3z" />
      <Path d="M9 9V6a3 3 0 0 1 6 0" />
      <Circle cx={9.5} cy={14} r={1} fill={color} />
    </Svg>
  )
}

export function ChevronRightIcon({ size = 16, color = '#000' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round">
      <Path d="M9 6l6 6-6 6" />
    </Svg>
  )
}

/** Flecha de dirección (viento/corriente). `fromDegrees` sigue la convención del proyecto: dirección de origen, la flecha apunta hacia donde va (+180°). */
export function DirectionArrowIcon({ size = 24, color = '#000', fromDegrees = 0 }: IconProps & { fromDegrees?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" style={{ transform: [{ rotate: `${fromDegrees}deg` }] }}>
      <Path d="M12 2v16M12 18l-5-5M12 18l5-5" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}
