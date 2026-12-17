import React from 'react'
import { View, Text, TextInput, TextInputProps } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

interface TextFieldProps extends TextInputProps {
  label?: string
}

/**
 * Único punto de entrada de teclado que sigue siendo necesario: email,
 * contraseña, nombres propios. No reemplaza selectores/sliders — es para
 * lo que genuinamente no tiene alternativa sin teclado.
 */
export function TextField({ label, style, ...rest }: TextFieldProps) {
  const { colors, radii, fonts } = useTheme()

  return (
    <View style={{ gap: 6 }}>
      {label ? <Text style={{ fontSize: 14, fontFamily: fonts.semibold, color: colors.text }}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.textDim}
        style={[
          {
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.line,
            borderRadius: radii.sm,
            paddingHorizontal: 16,
            paddingVertical: 15,
            fontSize: 16,
            fontFamily: fonts.regular,
            color: colors.text,
          },
          style,
        ]}
        {...rest}
      />
    </View>
  )
}
