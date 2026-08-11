import React from 'react'
import { View, ViewProps } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

export function Card({ style, children, ...rest }: ViewProps) {
  const { colors, radii } = useTheme()
  return (
    <View
      style={[
        { backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: radii.md, padding: 16 },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  )
}
