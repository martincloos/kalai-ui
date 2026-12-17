import React from 'react'
import { Pressable, View, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import { ChevronRightIcon } from '../icons/LineIcons'

interface ListRowProps {
  icon?: React.ReactNode
  title: string
  subtitle?: string
  /** Reemplaza el chevron por defecto — pasar un Pill, badge, etc. Pasar `null` para no mostrar nada. */
  trailing?: React.ReactNode
  onPress?: () => void
  disabled?: boolean
}

export function ListRow({ icon, title, subtitle, trailing, onPress, disabled }: ListRowProps) {
  const { colors, radii, fonts } = useTheme()

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || !onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.line,
        borderRadius: radii.md,
        padding: 14,
        opacity: disabled ? 0.5 : pressed ? 0.8 : 1,
      })}
    >
      {icon}
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontSize: 16, fontFamily: fonts.semibold, color: colors.text }}>{title}</Text>
        {subtitle ? <Text style={{ fontSize: 14, fontFamily: fonts.regular, color: colors.textDim }}>{subtitle}</Text> : null}
      </View>
      {trailing !== undefined ? trailing : onPress ? <ChevronRightIcon size={18} color={colors.textDim} /> : null}
    </Pressable>
  )
}
