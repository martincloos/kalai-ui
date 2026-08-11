import React from 'react'
import { View, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import type { AppAccent } from '../theme/tokens'

interface AvatarProps {
  /** Iniciales a mostrar, ej. "MC". Se recomienda calcularlas del nombre o el email antes de pasar acá. */
  initials: string
  size?: number
  accent?: AppAccent
}

export function Avatar({ initials, size = 68, accent = 'A' }: AvatarProps) {
  const { colors } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.surface2,
        borderWidth: 2,
        borderColor: accentColor,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontWeight: '800', fontSize: Math.round(size * 0.32), color: colors.text }}>{initials}</Text>
    </View>
  )
}
