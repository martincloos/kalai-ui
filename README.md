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

`ThemeProvider` sigue `useColorScheme()` de React Native: de día salvo que
el sistema pida modo oscuro. Día y noche son el mismo set de tokens con dos
valores, no dos temas separados.

### Carta de regata (desde 0.4.0, paleta por modo desde 0.5.0)

Los valores siguen [`DESIGN.md`](../DESIGN.md) del repo raíz. De día, blanco
con azul; de noche, negro con naranja y grises neutros. Rojo y verde solo
para las amuras (`babor`/`estribor`), radios 4/6/10 y Barlow.

Qué token va en cada cosa:

- `primary`/`onPrimary`: botón principal. Azul de día, naranja de noche.
- `tint`/`onTint`: links, íconos, pestaña activa, lo elegido, sliders. Azul de
  día, blanco de noche. Nunca naranja.
- `accentA`: toque naranja, solo para lo que está vivo (última lectura de
  viento, medición o timer en curso) y las boyas.
- `accentInk`, `warn`, `bad`: naranja para texto de avisos y errores. Lo
  destructivo (borrar, finalizar) va en tinta: avisa el texto, no el color.

- **Fuentes**: kalai-ui usa los nombres de `@expo-google-fonts/barlow` y
  `@expo-google-fonts/barlow-condensed` (`fonts.regular`, `fonts.bold`,
  `fonts.numBold`…). La app tiene que cargarlas con `useFonts` antes de
  montar nada. Con fuentes propias no se usa `fontWeight`: `fontFor(peso)`
  devuelve la familia de cada peso.
- **Lecturas numéricas**: `numeric` (Barlow Condensed tabular) para rumbos,
  velocidades y horas.
- `accentR` es el mismo naranja que `accentA` (las apps se distinguen por el
  nombre); `senal` `#f5c400` es el segundo acento, solo en Regatta RC.
- Cambio visible para Regatta RC al actualizar el pin: `Chip` y
  `SegmentedControl` elegidos pasan a tinta llena, los botones secundarios a
  borde, y todo a Barlow (Regatta RC tiene que cargar las fuentes).

`accent="A"` (Coach Data) y `accent="R"` (Regatta RC) hoy se ven igual: los
componentes usan `primary` y `tint`. La prop queda por compatibilidad.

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
