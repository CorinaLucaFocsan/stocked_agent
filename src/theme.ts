// All colors live here. Screens and components never hardcode colors.

// App palette: "Night shift" (dark)
export const colors = {
  background: '#16191B',
  surface: '#22272A',
  ink: '#F1F4F1',
  muted: '#9AA39F',
  primary: '#A6E3A1',
  onPrimary: '#14301A',
  warning: '#FFAD8A', // low-stock caution icon only
  neutral: '#6B7579', // fairness bars, same for everyone
  scrim: 'rgba(0, 0, 0, 0.55)', // dims the screen behind a sheet
} as const;

// Each roommate's color, used for their avatar and name tag
export const roommateColors = {
  maya: '#9CC9F5',
  jordan: '#D7B8F3',
  priya: '#F5E27A',
} as const;

// Mock iMessage: standard iOS dark mode
export const imessage = {
  background: '#000000',
  sent: '#0A84FF',
  received: '#26252A',
  text: '#FFFFFF',
  secondary: '#8E8E93',
  separator: '#38383A',
  header: '#1C1C1E', // translucent bar color in iOS dark
} as const;

// J1 join page: light mobile Safari
export const web = {
  background: '#FFFFFF',
  ink: '#000000',
  muted: '#6E6E73',
  urlBar: '#F2F2F7',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const type = {
  title: { fontSize: 28, fontWeight: '700' as const, lineHeight: 34 },
  heading: { fontSize: 20, fontWeight: '700' as const, lineHeight: 26 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 22 },
  bodyBold: { fontSize: 16, fontWeight: '600' as const, lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
} as const;
