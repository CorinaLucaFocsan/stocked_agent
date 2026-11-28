# Stocked design system

Hand this file to Claude Code together with `tokens.ts`. It is the single source of truth for how Stocked looks. When this file and existing code disagree, this file wins.

**Stack:** Expo + React Native + TypeScript + Expo Router.
**Palette:** Night shift (dark charcoal + pistachio, butter yellow means "running low", no blue in the app).
**Type:** Pantry Label (Gabarito for headings and the wordmark, Hanken Grotesk for everything else). To swap pairings later, change only `fonts` and `fontAssets` in `tokens.ts`.
**Logo:** Neat Stack, simplified to three clean stacked bars.

---

## 1. Setup

```bash
npx expo install expo-font react-native-svg @expo-google-fonts/gabarito @expo-google-fonts/hanken-grotesk
```

1. Save `tokens.ts` as `src/theme/tokens.ts`.
2. In `app/_layout.tsx`, load fonts before rendering:

```tsx
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { fontAssets, colors } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
  const [loaded] = useFonts(fontAssets);
  useEffect(() => { if (loaded) SplashScreen.hideAsync(); }, [loaded]);
  if (!loaded) return null;
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />;
}
```

3. Set `"userInterfaceStyle": "dark"` and `"backgroundColor": "#191D1B"` in `app.json`. Status bar: `<StatusBar style="light" />`.

---

## 2. Two visual worlds

| Where | Look |
|---|---|
| Stocked app screens (onboarding, dashboard, item detail, settings, sheets) | Stocked system: charcoal, pistachio, Gabarito + Hanken Grotesk |
| Mock iMessage group chat (chrome, bubbles, header, input bar) | Standard iOS dark mode: `#000000` bg, `#0A84FF` sent, `#26252A` received, SF Pro (system font), 17/22 |
| Stocked cards **inside** the chat | Stocked system. They are the only branded thing in the chat, so they must read as "from Stocked" |

Never use `#0A84FF` or any blue outside the iMessage mock. Never use Gabarito or Hanken Grotesk for normal chat bubbles.

---

## 3. Color

Components use **semantic** tokens from `colors`, never raw hexes or `palette`.

| Token | Hex | Use |
|---|---|---|
| `bg` | `#191D1B` | App background |
| `bgDeep` | `#121513` | Tab bar, header blocks, logo stage |
| `surface` | `#232825` | Item cards, list rows |
| `surfaceRaised` | `#2A302C` | Bottom sheets, chat cards, inputs |
| `surfacePressed` | `#3E4741` | Pressed state of surfaces |
| `border` | `#323A35` | 1px hairlines, meter track |
| `text` | `#EEF2E6` | Body text |
| `textStrong` | `#F3F6EC` | Headings, wordmark, logo bars |
| `textMuted` | `#A9B3A6` | Metadata, captions, secondary buttons |
| `textDisabled` | `#6D7A6C` | Disabled only |
| `primary` | `#B8DC8A` | Pistachio. Primary buttons, "your turn" card, stocked meters, focus |
| `primaryDeep` | `#8FBE5F` | Pistachio on light grounds, secondary fills |
| `primaryTint` | `#26301F` | Selected rows, "stocked" chip bg |
| `onPrimary` | `#18200F` | Text/icons on pistachio |
| `low` | `#F2D36B` | Butter. **Running low or out. Nothing else.** |
| `lowTint` | `#3B3517` | "Low" chip bg |
| `onLow` | `#2B2306` | Text on butter |

### Roommate colors

| Roommate | Token | Hex | Ink on it |
|---|---|---|---|
| Maya | `roommates.maya` | `#F2A37E` apricot | `#3A1C0E` |
| Jordan | `roommates.jordan` | `#C3A8EE` lavender | `#24183A` |
| Priya | `roommates.priya` | `#7ED3C1` mint | `#0E2E27` |

Extra members cycle through `roommateCycle`. Roommate colors appear only on avatars, the "whose turn" ring, and small attribution dots. Never as button or card fills.

### Color rules

1. **Butter is a signal, not a style.** If something is not low or out, it is not butter. No butter headings, icons, illustrations or highlights.
2. **No red.** "Out" is solid butter with dark text; "low" is butter text on butter tint. Destructive actions (leave household, delete item) use `textMuted` text plus a confirm sheet, not red.
3. **No blue** anywhere outside the iMessage chrome.
4. **One pistachio hero per screen.** Only one large pistachio fill (usually the turn card or the primary button). Everything else is charcoal surfaces.
5. Text contrast: `text` and `textMuted` on `bg`/`surface` both pass WCAG AA. Never put `textMuted` on `surfacePressed`.

---

## 4. Typography

| Style | Font | Size / line | Tracking | Use |
|---|---|---|---|---|
| `wordmark` | Gabarito 800 | 24 / 24 | -0.5 | "stocked", always lowercase |
| `display` | Gabarito 800 | 34 / 36 | -0.7 | Dashboard hero ("2 things are running low") |
| `largeTitle` | Gabarito 800 | 28 / 32 | -0.5 | Screen titles |
| `title` | Gabarito 700 | 22 / 26 | -0.2 | Card titles, sheet titles |
| `headline` | Gabarito 700 | 18 / 22 | -0.1 | Section headers |
| `body` | Hanken 400 | 16 / 22 | 0 | Paragraphs |
| `bodyStrong` | Hanken 600 | 16 / 22 | 0 | Item names |
| `label` | Hanken 600 | 14 / 18 | 0 | Form labels, small buttons |
| `caption` | Hanken 400 | 13 / 16 | 0 | Metadata ("Jordan bought it last") |
| `count` | Hanken 700 | 28 / 30 | -0.3 | Quantities, tabular nums |
| `countSmall` | Hanken 700 | 20 / 22 | 0 | Quantities in compact rows |
| `button` | Hanken 600 | 16 / 20 | 0 | Button text |
| `chip` | Hanken 600 | 12 / 16 | 0.1 | Stock chips only (smallest allowed size) |

Rules: sentence case everywhere (no ALL CAPS, no tracked eyebrows). Gabarito only at 18px and up. All numbers that change use `fontVariant: ['tabular-nums']`. Minimum text size 13 (12 only for chips). Respect Dynamic Type: keep `allowFontScaling` on, cap with `maxFontSizeMultiplier={1.4}` on headings.

---

## 5. Spacing, radius, layout

**Spacing (4-pt base):** `2xs 2 · xs 4 · sm 8 · md 12 · lg 16 · xl 20 · 2xl 24 · 3xl 32 · 4xl 40 · 5xl 48`.

- Screen horizontal padding: 20. Card padding: 16. Gap between list cards: 8. Gap between sections: 28.
- Every tappable thing has at least a 44×44 hit area (`hitSlop` if the visual is smaller).

**Radius:** `xs 6` meters · `sm 10` inputs · `md 16` item cards · `lg 22` turn card + chat card · `xl 28` sheet top corners · `pill 999` buttons, chips, avatars. The logo bars use a 7/18 corner ratio; cards echo that soft-but-not-round feel. Nested radius = outer radius minus padding.

**Elevation (dark UI: lift with lighter surface first, shadow second):**
- `elevation[0]` background
- `elevation[1]` list cards: `surface`, no shadow
- `elevation[2]` turn card, chat card, toasts: `surfaceRaised` + 1px `border` + soft shadow
- `elevation[3]` bottom sheets: `surfaceRaised` + upward shadow + `scrim` behind

---

## 6. Logo

Neat Stack, simplified: three stacked rounded bars, widest at the base. No circle, no dark bars, no outlines.

```tsx
import Svg, { Rect } from 'react-native-svg';
import { logo } from '@/theme/tokens';
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox={logo.viewBox} accessibilityLabel="Stocked">
      {logo.bars.map((b, i) => <Rect key={i} {...b} />)}
    </Svg>
  );
}
```

- Top bar pistachio, middle chalk at 78%, base chalk. On a pistachio ground: all three `onPrimary` (middle at 78%).
- Lockup: mark at 1.25× the wordmark cap size, 10px gap, wordmark in `type.wordmark`, lowercase "stocked".
- App icon: mark at 72% on `#191D1B`. Minimum mark size 16px.

---

## 7. Components

Build these in `src/components/`. Each uses tokens only.

### 7.1 StockMeter
- Track: `stock.track`, height 6 (10 on item detail), radius `xs`, full width.
- Fill width = `fraction * 100%`, color from `stock[stockLevel(fraction)].fill`.
- Animate width changes over `motion.slow` with ease-out. No animation when Reduce Motion is on.
- Pair with an accessible label: `"Dish soap, low, about 1 bottle left"`.

### 7.2 StockChip
- Shown only when low or out (do not show a "Stocked" chip in lists; silence means fine).
- Pill, height 20, padding 8 horizontal, `type.chip`.
- Low: bg `lowTint`, text `low`, label "Low". Out: bg `low`, text `onLow`, label "Out".

### 7.3 ItemCard (dashboard list row)
- `surface`, radius `md`, padding 12×14, gap 4.
- Grid: name (`bodyStrong`) + chip on row 1; caption (`caption`) on row 2; quantity on the right spanning both rows (`countSmall`, tabular) with unit in `caption`; StockMeter across the full width below.
- Low/out: quantity number turns `low`. Nothing else changes color.
- Pressed: bg `surfacePressed`, scale `motion.pressScale`.
- Caption copy pattern: "{Name} bought it last" / "{Name} is up next" / "Restocked {day}".

### 7.4 TurnCard (hero "your turn")
- The one pistachio fill on the dashboard. bg `primary`, text `onPrimary`, radius `lg`, padding 16.
- Small line "Your turn this week" (`label` at 75% opacity), then task in `title` ("Grab dish soap on the way home"), then a dark pill button (bg `onPrimary`, text `primary`) "I got it".
- If it is someone else's turn, use `surfaceRaised` instead, with their Avatar and "{Name}'s turn".

### 7.5 Avatar
- Circle, sizes `xs 20 · sm 28 · md 36 · lg 48 · xl 64`.
- Fill = roommate color, initial in Gabarito 700 at 45% of size, color = roommate `ink`.
- "Whose turn" state: 2px ring in `primary` with a 2px `bg` gap (outer diameter +8).
- Stacked group: overlap by 30% of size, each with a 2px `bg` border, max 3 then "+N" in a `surfaceRaised` circle.

### 7.6 Buttons
| Variant | Bg | Text | Use |
|---|---|---|---|
| `primary` | `primary` | `onPrimary` | One per screen: Mark as bought, Continue |
| `secondary` | `surfaceRaised` + 1px `border` | `text` | Pass to someone, Edit |
| `ghost` | transparent | `primary` | Inline actions, "Why me?" |
| `onPrimary` | `onPrimary` | `primary` | Buttons placed on the pistachio TurnCard |
| `quiet` | transparent | `textMuted` | Skip, Cancel, destructive with confirm |

- Pill radius. Heights `sm 36 · md 48 · lg 56`. Padding 20 horizontal. `type.button`.
- Pressed: primary to `primaryPressed`, others to `surfacePressed`; scale 0.97 over `motion.fast`. Disabled: 40% opacity, no shadow.
- Full-width `lg` for the main action at the bottom of onboarding steps and sheets.

### 7.7 BottomSheet
- Use `@gorhom/bottom-sheet` (or a Reanimated modal) themed with tokens.
- bg `surfaceRaised`, top radius `xl`, `elevation[3]`, backdrop `scrim`.
- Handle: 36×5, radius pill, color `border`, 8 from top.
- Content padding 20, title in `title`, body in `body`, actions stacked at bottom with 8 gap, primary on top.
- Spring `motion.sheetSpring`. Uses: "Why me?" (private spend breakdown, caption "Only you can see this"), "Pass to someone", "Correct the estimate".
- In the iMessage mock, sheets that open from a chat card still use this Stocked sheet, not an iOS action sheet.

### 7.8 ChatCard (Stocked card inside the iMessage mock)
- Sits left-aligned like a received message, max width 300, on the `#000000` chat background.
- bg `surfaceRaised`, radius `lg`, 1px `border`, no tail.
- Header row (padding 14×16): LogoMark 16 + "Stocked · {Household}" in `caption`.
- Title in `title` at 20/24 ("Toilet paper is down to 2 rolls"), optional StockMeter, then body in `body` `textMuted` ("Jordan, you're up.") with the tagged roommate's Avatar `xs` inline.
- Footer: hairline `border` on top, up to two equal actions split by a hairline. First action `primary` text, second `textMuted`. Height 44.
- Confirmed state: footer collapses to "✓ Jordan got it · 2:14 PM" in `caption`, meter animates to full.
- Payback variant: "Pay Maya $8" and a "2 of 3 settled" row of Avatars, settled ones full opacity, unsettled at 35%.

### 7.9 Other bits
- **Inputs:** bg `surfaceRaised`, radius `sm`, height 48, 1px `border`, focus border `primary` 2px, text `body` 16 (never smaller, iOS zooms).
- **Tab bar:** bg `bgDeep`, top hairline `border`, active icon + label `primary`, inactive `textMuted`.
- **Empty states:** LogoMark 48 in `textDisabled`-tinted bars, `headline` + `caption`, one `secondary` button.
- **Toasts:** `elevation[2]`, pill radius, bottom 24 above tab bar, 3s.

---

## 8. Voice in UI copy

Friendly, short, never naggy. Name people, not "user". Say what to do: "Grab dish soap on the way home", not "Dish soap inventory low". Sentence case, no exclamation marks except celebrations ("Shelf is full again").

---

## 9. Do / don't

- Do keep the app dark only. Don't add a light theme for the demo.
- Do use semantic tokens. Don't hardcode hex values, font names, or numeric spacing in components.
- Do keep butter for low/out. Don't use butter, pistachio or roommate colors decoratively.
- Do use SF (system) for iMessage bubbles. Don't style chat bubbles with Stocked fonts or colors.
- Don't use gradients, glows, or drop shadows heavier than `elevation[2]` on cards.
- Don't use emoji as icons. Use one icon set (e.g. `lucide-react-native` at 1.75 stroke) in `textMuted` or `primary`.

---

## 10. Prompt for Claude Code

> Read `docs/stocked-design-system.md` and `src/theme/tokens.ts`. Apply this design system across the whole app:
> 1. Install the packages in section 1 and load fonts in `app/_layout.tsx`.
> 2. Build the components in section 7 in `src/components/` using only tokens from `tokens.ts`.
> 3. Refactor every screen under `app/` to use those components and tokens. Replace every hardcoded color, font, font size, radius and spacing value. Remove any blue outside the iMessage mock.
> 4. Keep the iMessage mock in standard iOS dark mode (section 2); only the Stocked chat cards and sheets use the Stocked system.
> 5. Follow the color rules in section 3 strictly: butter only for low/out, one pistachio hero per screen.
> 6. When done, run `npx tsc --noEmit`, then list any screen where you had to make a judgment call that the doc does not cover.

---

## Appendix: tokens.ts

The same file as `tokens.ts` next to this doc, included so this file stands alone.

```ts
/**
 * Stocked design tokens
 * Palette: "Night shift" (charcoal + pistachio, butter = running low, no blue)
 * Type: "Pantry Label" (Gabarito headings + wordmark, Hanken Grotesk body)
 *
 * Install fonts:
 *   npx expo install expo-font @expo-google-fonts/gabarito @expo-google-fonts/hanken-grotesk
 * Load them once in app/_layout.tsx with `fontAssets` (see bottom of file).
 */
import { Platform, TextStyle, ViewStyle } from 'react-native';
import {
  Gabarito_600SemiBold,
  Gabarito_700Bold,
  Gabarito_800ExtraBold,
} from '@expo-google-fonts/gabarito';
import {
  HankenGrotesk_400Regular,
  HankenGrotesk_500Medium,
  HankenGrotesk_600SemiBold,
  HankenGrotesk_700Bold,
} from '@expo-google-fonts/hanken-grotesk';

/* ------------------------------------------------------------------ */
/* 1. Raw palette. Do not use these directly in components.           */
/* ------------------------------------------------------------------ */
export const palette = {
  charcoal950: '#0D0F0E',
  charcoal900: '#121513', // deepest ground (tab bar, sheet scrim base)
  charcoal800: '#191D1B', // app background
  charcoal700: '#1C211E', // alternate band
  charcoal600: '#232825', // surface / card
  charcoal500: '#2A302C', // raised surface / sheet / chat card
  charcoal400: '#323A35', // borders, meter track
  charcoal300: '#3E4741', // pressed surface, strong border
  sage500: '#6D7A6C', // disabled text, mono logo support
  sage300: '#A9B3A6', // muted text
  chalk100: '#EEF2E6', // primary text
  chalk50: '#F3F6EC', // brightest (wordmark, logo bars, headings)

  pistachio300: '#CDE8AA', // pressed-on-dark highlight
  pistachio400: '#B8DC8A', // brand lead
  pistachio500: '#8FBE5F', // deeper pistachio (on light grounds, secondary fills)
  pistachio900: '#26301F', // pistachio tint surface
  pistachioInk: '#18200F', // text/icons on pistachio

  butter400: '#F2D36B', // RUNNING LOW. Reserved meaning.
  butter900: '#3B3517', // butter tint surface (low chip bg)
  butterInk: '#2B2306', // text on butter

  // Roommates. Warm/cool, none blue, none pistachio or butter.
  apricot: '#F2A37E', // Maya
  lavender: '#C3A8EE', // Jordan
  mint: '#7ED3C1', // Priya

  // iOS Messages, dark mode. Only for the mock chat chrome.
  iosBlack: '#000000',
  iosBlue: '#0A84FF',
  iosReceived: '#26252A',
  iosGray: '#8E8E93',
  iosSeparator: '#38383A',
  white: '#FFFFFF',
} as const;

/* ------------------------------------------------------------------ */
/* 2. Semantic colors. Components use ONLY these.                     */
/* ------------------------------------------------------------------ */
export const colors = {
  bg: palette.charcoal800,
  bgDeep: palette.charcoal900,
  bgAlt: palette.charcoal700,
  surface: palette.charcoal600,
  surfaceRaised: palette.charcoal500,
  surfacePressed: palette.charcoal300,
  border: palette.charcoal400,
  borderStrong: palette.charcoal300,
  divider: '#262C28',
  scrim: 'rgba(8, 10, 9, 0.64)',

  text: palette.chalk100,
  textStrong: palette.chalk50,
  textMuted: palette.sage300,
  textDisabled: palette.sage500,

  primary: palette.pistachio400,
  primaryPressed: palette.pistachio300,
  primaryDeep: palette.pistachio500,
  primaryTint: palette.pistachio900,
  onPrimary: palette.pistachioInk,

  low: palette.butter400, // running low / out. Never decorative.
  lowTint: palette.butter900,
  onLow: palette.butterInk,

  focus: palette.pistachio400,
} as const;

export const stock = {
  stocked: { fill: colors.primary, text: colors.text, chipBg: colors.primaryTint, chipText: colors.primary, label: 'Stocked' },
  low: { fill: colors.low, text: colors.low, chipBg: colors.lowTint, chipText: colors.low, label: 'Low' },
  out: { fill: colors.low, text: colors.low, chipBg: colors.low, chipText: colors.onLow, label: 'Out' },
  track: palette.charcoal400,
  /** fraction of predicted supply at or below which an item is "low" */
  lowThreshold: 0.25,
} as const;
export type StockLevel = 'stocked' | 'low' | 'out';
export const stockLevel = (fraction: number): StockLevel =>
  fraction <= 0 ? 'out' : fraction <= stock.lowThreshold ? 'low' : 'stocked';

export const roommates = {
  maya: { name: 'Maya', color: palette.apricot, ink: '#3A1C0E' },
  jordan: { name: 'Jordan', color: palette.lavender, ink: '#24183A' },
  priya: { name: 'Priya', color: palette.mint, ink: '#0E2E27' },
} as const;
export type RoommateId = keyof typeof roommates;
/** Fallback order for any extra household members */
export const roommateCycle = [palette.apricot, palette.lavender, palette.mint, '#E9B8D4', '#D9C49A'] as const;

export const imessage = {
  bg: palette.iosBlack,
  bubbleSent: palette.iosBlue,
  bubbleReceived: palette.iosReceived,
  textSent: palette.white,
  textReceived: palette.white,
  textSecondary: palette.iosGray,
  separator: palette.iosSeparator,
  bubbleRadius: 18,
  bubbleMaxWidth: '75%',
  // iMessage uses SF Pro. On iOS, omit fontFamily (or 'System') to get it.
  fontFamily: Platform.select({ ios: 'System', default: undefined }),
  fontSize: 17,
  lineHeight: 22,
} as const;

/* ------------------------------------------------------------------ */
/* 3. Typography                                                      */
/* ------------------------------------------------------------------ */
export const fonts = {
  headingXBold: 'Gabarito_800ExtraBold',
  headingBold: 'Gabarito_700Bold',
  headingSemi: 'Gabarito_600SemiBold',
  body: 'HankenGrotesk_400Regular',
  bodyMedium: 'HankenGrotesk_500Medium',
  bodySemi: 'HankenGrotesk_600SemiBold',
  bodyBold: 'HankenGrotesk_700Bold',
} as const;

export const fontAssets = {
  Gabarito_600SemiBold,
  Gabarito_700Bold,
  Gabarito_800ExtraBold,
  HankenGrotesk_400Regular,
  HankenGrotesk_500Medium,
  HankenGrotesk_600SemiBold,
  HankenGrotesk_700Bold,
};

const t = (fontFamily: string, fontSize: number, lineHeight: number, letterSpacing = 0, extra: TextStyle = {}): TextStyle => ({
  fontFamily, fontSize, lineHeight, letterSpacing, ...extra,
});

export const type = {
  wordmark: t(fonts.headingXBold, 24, 24, -0.5, { color: colors.textStrong }),
  display: t(fonts.headingXBold, 34, 36, -0.7, { color: colors.textStrong }),
  largeTitle: t(fonts.headingXBold, 28, 32, -0.5, { color: colors.textStrong }),
  title: t(fonts.headingBold, 22, 26, -0.2, { color: colors.textStrong }),
  headline: t(fonts.headingBold, 18, 22, -0.1, { color: colors.text }),
  body: t(fonts.body, 16, 22, 0, { color: colors.text }),
  bodyStrong: t(fonts.bodySemi, 16, 22, 0, { color: colors.text }),
  label: t(fonts.bodySemi, 14, 18, 0, { color: colors.text }),
  caption: t(fonts.body, 13, 16, 0, { color: colors.textMuted }),
  count: t(fonts.bodyBold, 28, 30, -0.3, { color: colors.text, fontVariant: ['tabular-nums'] }),
  countSmall: t(fonts.bodyBold, 20, 22, 0, { color: colors.text, fontVariant: ['tabular-nums'] }),
  button: t(fonts.bodySemi, 16, 20, 0),
  chip: t(fonts.bodySemi, 12, 16, 0.1),
} as const;

/* ------------------------------------------------------------------ */
/* 4. Spacing, radius, sizes                                          */
/* ------------------------------------------------------------------ */
export const space = { 0: 0, '2xs': 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 20, '2xl': 24, '3xl': 32, '4xl': 40, '5xl': 48 } as const;

export const layout = {
  screenPadding: 20,
  cardPadding: 16,
  listGap: 8,
  sectionGap: 28,
  hitTarget: 44,
  tabBarHeight: 64,
} as const;

export const radius = {
  xs: 6, // meter, tiny tags
  sm: 10, // inputs, small tiles
  md: 16, // item cards
  lg: 22, // hero / turn card, chat card
  xl: 28, // bottom sheet top corners
  pill: 999, // buttons, chips, avatars
} as const;

export const sizes = {
  avatar: { xs: 20, sm: 28, md: 36, lg: 48, xl: 64 },
  meterHeight: 6,
  meterHeightLarge: 10,
  buttonHeight: { sm: 36, md: 48, lg: 56 },
  sheetHandle: { width: 36, height: 5 },
  icon: { sm: 16, md: 20, lg: 24 },
} as const;

/* ------------------------------------------------------------------ */
/* 5. Elevation. On a dark UI, lift = lighter surface + soft shadow.  */
/* ------------------------------------------------------------------ */
const shadow = (y: number, blur: number, opacity: number, androidElevation: number): ViewStyle =>
  Platform.select<ViewStyle>({
    ios: { shadowColor: '#000', shadowOffset: { width: 0, height: y }, shadowRadius: blur, shadowOpacity: opacity },
    default: { elevation: androidElevation },
  })!;

export const elevation = {
  0: { backgroundColor: colors.bg } as ViewStyle,
  1: { backgroundColor: colors.surface } as ViewStyle, // list items: no shadow, surface only
  2: { backgroundColor: colors.surfaceRaised, borderWidth: 1, borderColor: colors.border, ...shadow(8, 16, 0.35, 4) } as ViewStyle, // turn card, chat card
  3: { backgroundColor: colors.surfaceRaised, ...shadow(-4, 24, 0.5, 16) } as ViewStyle, // bottom sheet
} as const;

/* ------------------------------------------------------------------ */
/* 6. Motion                                                          */
/* ------------------------------------------------------------------ */
export const motion = {
  fast: 120,
  base: 200,
  slow: 320,
  sheetSpring: { damping: 22, stiffness: 220, mass: 1 },
  pressScale: 0.97,
} as const;

/* ------------------------------------------------------------------ */
/* 7. Logo (Neat Stack, simplified): three stacked rounded bars       */
/* viewBox 0 0 100 100. Render with react-native-svg <Rect>.          */
/* ------------------------------------------------------------------ */
export const logo = {
  viewBox: '0 0 100 100',
  bars: [
    { x: 28, y: 24, width: 44, height: 18, rx: 7, fill: colors.primary, opacity: 1 }, // top, freshest
    { x: 22, y: 44, width: 56, height: 18, rx: 7, fill: colors.textStrong, opacity: 0.78 },
    { x: 16, y: 64, width: 68, height: 18, rx: 7, fill: colors.textStrong, opacity: 1 }, // base
  ],
  appIconBg: palette.charcoal800,
  minSize: 16,
} as const;

export const theme = { palette, colors, stock, roommates, imessage, fonts, type, space, layout, radius, sizes, elevation, motion, logo };
export type Theme = typeof theme;
export default theme;
```
