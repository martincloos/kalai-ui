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
  const { colors } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR
  const onAccent = accent === 'A' ? colors.onAccentA : colors.onAccentR

  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 9,
        paddingHorizontal: 14,
        borderRadius: 999,
        backgroundColor: selected ? accentColor : colors.surface,
        borderWidth: selected ? 0 : 1,
        borderColor: colors.line,
      }}
    >
      <Text style={{ fontSize: 12, fontWeight: '700', color: selected ? onAccent : colors.text }}>{label}</Text>
    </Pressable>
  )
}
