/**
 * CricScorer design tokens — "Dark Stadium Broadcast" direction.
 * Mirrors the palette defined in design/canvas/SignIn.dc.html so the
 * mockup and the shipped screen stay in sync. oklch() isn't available
 * as a React Native color value, so the accent/danger hues are the
 * pre-converted sRGB equivalents of the oklch() tokens used there.
 */

export const colors = {
  bg: '#0B0F0D',
  surface: '#141B18',
  surfaceElevated: '#1B2420',
  border: '#242F29',
  text: '#F3F6F4',
  textSecondary: '#8FA096',
  textTertiary: '#5E6C64',
  accent: '#00C565',
  accentStrong: '#00983A',
  danger: '#E23439',
  onAccent: '#06110C',
} as const;

export const alpha = {
  accentGlow: 'rgba(0, 197, 101, 0.28)',
  accentBorder: 'rgba(0, 197, 101, 0.3)',
  accentRing: 'rgba(0, 197, 101, 0.16)',
  accentShadow: 'rgba(0, 197, 101, 0.5)',
  accentShadowStrong: 'rgba(0, 197, 101, 0.55)',
  dangerRing: 'rgba(226, 52, 57, 0.14)',
} as const;

export const fontFamily = {
  displayBold: 'Oswald_700Bold',
  displaySemiBold: 'Oswald_600SemiBold',
  displayMedium: 'Oswald_500Medium',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
} as const;

export const radius = {
  sm: 10,
  md: 12,
  lg: 16,
  xl: 18,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  xxl: 26,
} as const;
