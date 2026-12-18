import React from 'react'
import { Pressable, Text, View } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import type { AppAccent } from '../theme/tokens'

interface Option<T extends string> {
  value: T
  label: string
}

interface SegmentedControlProps<T extends string> {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  accent?: AppAccent
}

export function SegmentedControl<T extends string>({ options, value, onChange, accent = 'A' }: SegmentedControlProps<T>) {
  const { colors, radii, fonts } = useTheme()
  // Elegido = tinta llena, como los controles de velocidad de Analysis App.
  void accent
  const accentColor = colors.tint
  const onAccent = colors.onTint

  return (
    <View style={{ flexDirection: 'row', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: radii.sm, padding: 3 }}>
      {options.map((opt) => {
        const on = opt.value === value
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={{
              flex: 1,
              alignItems: 'center',
              paddingVertical: 10,
              minHeight: 38,
              justifyContent: 'center',
              borderRadius: radii.xs,
              backgroundColor: on ? accentColor : 'transparent',
            }}
          >
            <Text style={{ fontSize: 14, fontFamily: fonts.semibold, color: on ? onAccent : colors.textDim }}>{opt.label}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}
