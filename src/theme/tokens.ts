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

/* ------------------------------------------------------------------ */
/* Additions for this app (not in stocked-design-system.md).          */
/* Everything above this line is the doc's tokens.ts, unchanged.      */
/* ------------------------------------------------------------------ */

/** iOS Messages chrome sizes the doc doesn't define (iOS defaults). */
export const imessageChrome = {
  nameSize: 11, // sender name above a received message
  metaSize: 12, // timestamps, "joined" lines, header name
  headerAvatar: 36,
  composerHeight: 36,
  composerButton: 32,
  bubblePaddingV: 8,
  bubblePaddingH: 12,
  bubbleTailRadius: 4,
  threadPadding: 12,
  messageGap: 7,
  linkPreviewHeight: 72,
} as const;

/**
 * J1 (stocked.app/join) is a web page opened from the chat. The team chose a
 * light mobile-Safari look for it, so it needs light tokens the doc doesn't have.
 */
export const web = {
  bg: palette.white,
  ink: '#1C211E',
  muted: '#5F6A60',
  field: '#F2F4EE', // URL bar, feature box, input
  logoBars: '#1C211E', // logo middle/base on white; top bar uses colors.primaryDeep
} as const;

/** Sizes for product image tiles (radius.sm corners). */
export const imageTile = { sm: 40, md: 48, lg: 64 } as const;

/** ChatCard numbers given in the doc's §7.8 text but not in its tokens. */
export const chatCard = {
  maxWidth: 300,
  headerPaddingV: 14,
  titleSize: 20,
  titleLine: 24,
  footerHeight: 44,
} as const;
