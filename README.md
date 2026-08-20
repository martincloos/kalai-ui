# kalai-ui

Sistema de diseño compartido de **Kalai Analytics**: tokens de color, tema
claro/oscuro, set de íconos e componentes base. Lo usan Coach Data y
Regatta RC — dos repos separados — para que ambas apps se vean como parte
de la misma familia sin duplicar código.

Referencia visual completa (mockups, las dos apps lado a lado, el
razonamiento detrás de cada decisión): ver el artifact "Kalai Analytics —
Sistema de diseño" del proyecto Coach Data.

Parte de **Kalai Analytics** — ver [`../KALAI-ANALYTICS.md`](../KALAI-ANALYTICS.md)
y [`../ROADMAP.md`](../ROADMAP.md) en el repo raíz `sailing-analytics`,
asumiendo la estructura de carpetas descripta en su README.

## Instalación

Desde el repo de la app (Coach Data o Regatta RC):

```bash
npm install github:<tu-usuario>/kalai-ui
# o con pnpm:
pnpm add github:<tu-usuario>/kalai-ui
```

Requiere que la app ya tenga instalado (peer dependencies, no se
reinstalan solas): `react`, `react-native`, `react-native-svg`,
`@react-native-community/slider`. Coach Data ya los tiene todos.

## Uso

Envolver la app (o cada pantalla) en `ThemeProvider` — sigue el mismo
patrón que `LanguageContext`/`UnitPreferencesContext` que ya existen en
Coach Data:

```tsx
import { ThemeProvider, useTheme, Card, Button, WindIcon } from 'kalai-ui'

function App() {
  return (
    <ThemeProvider>
      <Screen />
    </ThemeProvider>
  )
}

function Screen() {
  const { colors } = useTheme()
  return (
    <Card>
      <WindIcon color={colors.accentA} />
      <Button label="Guardar lectura" variant="primary" accent="A" block />
    </Card>
  )
}
```

`ThemeProvider` sigue `useColorScheme()` de React Native automáticamente
— oscuro ("Profundo") y claro ("Nórdico") son el mismo set de tokens con
dos valores, no dos temas separados.

`accent="A"` es el acento de Coach Data (teal), `accent="R"` el de
Regatta RC (ámbar/terracota) — es el único parámetro que cambia entre
apps en casi todos los componentes.

## Qué falta probar

`CompassDial` es nuevo y usa gestos táctiles (`PanResponder`) — no se
probó todavía en un dispositivo real. Antes de usarlo en una pantalla de
producción, confirmar que el arrastre se siente bien en iPhone (ver
metodología de test en el proyecto Coach Data).

## Desarrollo

```bash
npm install
npm run typecheck   # tsc --noEmit
npm run build       # compila src/ -> dist/ (corre solo también al instalarse como dependencia git, via "prepare")
```
