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
  const { colors, radii, fonts } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR
  const onAccent = accent === 'A' ? colors.onAccentA : colors.onAccentR

  // Principal: fondo boya, texto blanco. Secundaria: borde línea, texto tinta.
  const bg = variant === 'primary' ? accentColor : 'transparent'
  const textColor = variant === 'primary' ? onAccent : variant === 'outline-danger' ? colors.bad : colors.text

  return (
    <Pressable
      disabled={disabled || loading}
      style={({ pressed }) => [
        {
          backgroundColor: bg,
          borderColor: variant === 'primary' ? 'transparent' : colors.line,
          borderWidth: variant === 'primary' ? 0 : 1,
          minHeight: 44,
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
        <Text style={{ color: textColor, fontFamily: fonts.bold, fontSize: block ? 16 : 15 }}>{label}</Text>
      )}
    </Pressable>
  )
}
