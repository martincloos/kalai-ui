import React from 'react'
import { View, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

export type PillTone = 'good' | 'warn' | 'bad' | 'neutral'

interface PillProps {
  label: string
  tone?: PillTone
}

/**
 * Punto de color + texto sobre fondo neutro — a propósito NO es un fondo
 * sólido de color. Con varios pills juntos en una lista (estado de eventos,
 * por ejemplo) un fondo sólido por cada uno satura la pantalla; el punto
 * alcanza para leer el estado de un vistazo sin competir con el acento.
 */
export function Pill({ label, tone = 'neutral' }: PillProps) {
  const { colors, radii, fonts } = useTheme()
  const toneColor = tone === 'good' ? colors.good : tone === 'warn' ? colors.warn : tone === 'bad' ? colors.bad : colors.textDim

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: colors.surface2,
        borderColor: colors.line,
        borderWidth: 1,
        borderRadius: radii.xs,
        paddingVertical: 5,
        paddingHorizontal: tone === 'neutral' ? 10 : 8,
      }}
    >
      {tone !== 'neutral' && <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: toneColor }} />}
      <Text style={{ color: toneColor, fontSize: 13, fontFamily: fonts.semibold }}>{label}</Text>
    </View>
  )
}
