import React from 'react'
import { Pressable, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import type { AppAccent } from '../theme/tokens'

interface ChipProps {
  label: string
  selected?: boolean
  accent?: AppAccent
  onPress?: () => void
}

export function Chip({ label, selected, accent = 'A', onPress }: ChipProps) {
  const { colors, radii, fonts } = useTheme()
  // Elegido = azul lleno de día, blanco de noche (se lee al sol); el acento queda para la acción principal.
  void accent
  const accentColor = colors.tint
  const onAccent = colors.onTint

  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 9,
        paddingHorizontal: 14,
        borderRadius: radii.xs,
        minHeight: 40,
        justifyContent: 'center',
        backgroundColor: selected ? accentColor : colors.surface,
        borderWidth: selected ? 0 : 1,
        borderColor: selected ? accentColor : colors.line,
      }}
    >
      <Text style={{ fontSize: 15, fontFamily: fonts.semibold, color: selected ? onAccent : colors.text }}>{label}</Text>
    </Pressable>
  )
}
