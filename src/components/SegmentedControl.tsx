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
  const { colors, radii } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR
  const onAccent = accent === 'A' ? colors.onAccentA : colors.onAccentR

  return (
    <View style={{ flexDirection: 'row', backgroundColor: colors.surface2, borderRadius: radii.sm, padding: 3 }}>
      {options.map((opt) => {
        const on = opt.value === value
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={{
              flex: 1,
              alignItems: 'center',
              paddingVertical: 8,
              borderRadius: Math.max(radii.sm - 3, 0),
              backgroundColor: on ? accentColor : 'transparent',
            }}
          >
            <Text style={{ fontSize: 12, fontWeight: '700', color: on ? onAccent : colors.textDim }}>{opt.label}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}
