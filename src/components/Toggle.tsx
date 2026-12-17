import React from 'react'
import { Pressable, View } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import type { AppAccent } from '../theme/tokens'

interface ToggleProps {
  value: boolean
  onValueChange: (value: boolean) => void
  accent?: AppAccent
  disabled?: boolean
}

export function Toggle({ value, onValueChange, accent = 'A', disabled }: ToggleProps) {
  const { colors } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR
  const onAccent = accent === 'A' ? colors.onAccentA : colors.onAccentR

  return (
    <Pressable
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      style={{
        width: 44,
        height: 26,
        borderRadius: 999,
        backgroundColor: value ? accentColor : colors.line,
        justifyContent: 'center',
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <View
        style={{
          position: 'absolute',
          top: 3,
          left: value ? 21 : 3,
          width: 20,
          height: 20,
          borderRadius: 10,
          backgroundColor: value ? onAccent : colors.surface,
        }}
      />
    </Pressable>
  )
}
