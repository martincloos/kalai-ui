import React, { useMemo } from 'react'
import { View, PanResponder, GestureResponderEvent } from 'react-native'
import Svg, { Circle, Line, Text as SvgText } from 'react-native-svg'
import { useTheme } from '../theme/ThemeProvider'
import type { AppAccent } from '../theme/tokens'

interface CompassDialProps {
  /** Grados 0-360, convención "from" del proyecto (de dónde viene el viento/corriente). */
  value: number
  onChange: (degrees: number) => void
  size?: number
  accent?: AppAccent
}

/**
 * Dial circular para fijar una dirección arrastrando, sin teclado.
 * NUEVO — no probado todavía en dispositivo real. PanResponder usa
 * locationX/locationY (relativas al propio View), no requiere medir
 * offsets de página. Probar en iPhone antes de confiar en el gesto.
 */
export function CompassDial({ value, onChange, size = 150, accent = 'A' }: CompassDialProps) {
  const { colors, fonts } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR
  const center = size / 2
  const r = center - 13

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderMove: (evt: GestureResponderEvent) => {
          const { locationX, locationY } = evt.nativeEvent
          const dx = locationX - center
          const dy = locationY - center
          let deg = (Math.atan2(dx, -dy) * 180) / Math.PI
          if (deg < 0) deg += 360
          onChange(Math.round(deg))
        },
      }),
    [center, onChange]
  )

  const rad = (value * Math.PI) / 180
  const handleX = center + r * Math.sin(rad)
  const handleY = center - r * Math.cos(rad)

  return (
    <View style={{ width: size, height: size }} {...panResponder.panHandlers}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle cx={center} cy={center} r={r} fill="none" stroke={colors.line} strokeWidth={2} />
        <SvgText x={center} y={center - r + 11} textAnchor="middle" fontSize={11} fontFamily={fonts.bold} fill={colors.textDim}>
          N
        </SvgText>
        <SvgText x={center + r - 3} y={center + 4} textAnchor="middle" fontSize={11} fontFamily={fonts.bold} fill={colors.textDim}>
          E
        </SvgText>
        <SvgText x={center} y={center + r - 3} textAnchor="middle" fontSize={11} fontFamily={fonts.bold} fill={colors.textDim}>
          S
        </SvgText>
        <SvgText x={center - r + 3} y={center + 4} textAnchor="middle" fontSize={11} fontFamily={fonts.bold} fill={colors.textDim}>
          O
        </SvgText>
        <Line x1={center} y1={center} x2={handleX} y2={handleY} stroke={accentColor} strokeWidth={3} strokeLinecap="round" />
        <Circle cx={handleX} cy={handleY} r={7} fill={accentColor} />
        <Circle cx={center} cy={center} r={3} fill={colors.textDim} />
      </Svg>
    </View>
  )
}
