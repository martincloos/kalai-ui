import React from 'react'
import { Pressable, PressableProps } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

interface IconButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  children: React.ReactNode
  size?: number
}

export function IconButton({ children, size = 34, ...rest }: IconButtonProps) {
  const { colors, radii } = useTheme()
  return (
    <Pressable
      style={({ pressed }) => ({
        width: size,
        height: size,
        borderRadius: radii.sm - 2,
        backgroundColor: colors.surface2,
        borderWidth: 1,
        borderColor: colors.line,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.7 : 1,
      })}
      {...rest}
    >
      {children}
    </Pressable>
  )
}
