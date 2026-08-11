import React from 'react'
import RNSlider from '@react-native-community/slider'
import { useTheme } from '../theme/ThemeProvider'
import type { AppAccent } from '../theme/tokens'

interface SliderProps {
  value: number
  minimumValue: number
  maximumValue: number
  step?: number
  onValueChange: (value: number) => void
  accent?: AppAccent
}

/** Wrapper delgado sobre @react-native-community/slider (ya es dependencia de apps/mobile) con los colores del theme. */
export function Slider({ value, minimumValue, maximumValue, step, onValueChange, accent = 'A' }: SliderProps) {
  const { colors } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR

  return (
    <RNSlider
      value={value}
      minimumValue={minimumValue}
      maximumValue={maximumValue}
      step={step}
      onValueChange={onValueChange}
      minimumTrackTintColor={accentColor}
      maximumTrackTintColor={colors.surface2}
      thumbTintColor={accentColor}
    />
  )
}
