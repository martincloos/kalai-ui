import React, { useState } from 'react'
import { View, Text, Image } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import type { AppAccent } from '../theme/tokens'

interface AvatarProps {
  /** Iniciales a mostrar, ej. "MC". Se recomienda calcularlas del nombre o el email antes de pasar acá. */
  initials: string
  size?: number
  accent?: AppAccent
  /** Foto de perfil, si el usuario subió una. Si falta o falla la carga, se muestran las iniciales. */
  imageUri?: string | null
}

export function Avatar({ initials, size = 68, accent = 'A', imageUri }: AvatarProps) {
  const { colors, fonts } = useTheme()
  const accentColor = accent === 'A' ? colors.accentA : colors.accentR
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.surface2,
        borderWidth: 2,
        borderColor: accentColor,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {imageUri && !imageFailed ? (
        <Image source={{ uri: imageUri }} style={{ width: size, height: size }} onError={() => setImageFailed(true)} />
      ) : (
        <Text style={{ fontFamily: fonts.bold, fontSize: Math.round(size * 0.32), color: colors.text }}>{initials}</Text>
      )}
    </View>
  )
}
