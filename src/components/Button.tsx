import React from 'react'
import { Pressable, Text, ActivityIndicator, PressableProps, StyleProp, ViewStyle } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import type { AppAccent } from '../theme/tokens'

export type ButtonVariant = 'primary' | 'secondary' | 'outline-danger'

interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  label: string
  variant?: ButtonVariant
  /** Qué acento usar cuando variant="primary". A = Coach Data, R = Regatta RC. */
  accent?: AppAccent
  block?: boolean
  loading?: boolean
  style?: StyleProp<ViewStyle>
}

export function Button({ label, variant = 'secondary', accent = 'A', block, loading, disabled, style, ...rest }: ButtonProps) {
  const { colors, radii } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR
  const onAccent = accent === 'A' ? colors.onAccentA : colors.onAccentR

  const bg = variant === 'primary' ? accentColor : variant === 'outline-danger' ? 'transparent' : colors.surface2
  const textColor = variant === 'primary' ? onAccent : variant === 'outline-danger' ? colors.bad : colors.text

  return (
    <Pressable
      disabled={disabled || loading}
      style={({ pressed }) => [
        {
          backgroundColor: bg,
          borderColor: variant === 'outline-danger' ? colors.line : 'transparent',
          borderWidth: variant === 'outline-danger' ? 1 : 0,
          borderRadius: radii.sm,
          paddingVertical: block ? 15 : 10,
          paddingHorizontal: 16,
          width: block ? '100%' : undefined,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.85 : disabled || loading ? 0.5 : 1,
        },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={{ color: textColor, fontWeight: '700', fontSize: block ? 14.5 : 13.5 }}>{label}</Text>
      )}
    </Pressable>
  )
}
