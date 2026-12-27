export const colors = {
  light: {
    primary: {
      red: '#EC1818',
      blue: '#003DF2',
    },
    accent: {
      yellow: '#F3E631',
      mint: '#9AD3C2',
      lavender: '#B5B2FE',
      pink: '#FE8888',
      sky: '#9AC7FE',
    },
    status: {
      success: '#00F230',
      danger: '#F34D4D',
    },
    neutral: {
      black: '#000000',
      white: '#FFFFFF',
      surface: '#FDFDFD',
      grid: '#F9F5F5',
      gray300: '#C4C4C4',
    },
    text: {
      primary: '#2A2434',
      secondary: '#827895',
      brand: '#222A41',
      muted: '#EFEEF2',
    },
    shadow: {
      hard: '#000000',
    },
  },
  dark: {
    primary: {
      red: '#FF4D4D',
      blue: '#4D7BFF',
    },
    accent: {
      yellow: '#F3E631',
      mint: '#9AD3C2',
      lavender: '#B5B2FE',
      pink: '#FE8888',
      sky: '#9AC7FE',
    },
    status: {
      success: '#00F230',
      danger: '#F34D4D',
    },
    neutral: {
      black: '#000000',
      white: '#221D2B',
      surface: '#14111A',
      grid: '#2A2434',
      gray300: '#5A5266',
    },
    text: {
      primary: '#F5F3F8',
      secondary: '#B7B1C2',
      brand: '#C9CFE0',
      muted: '#3A3346',
    },
    shadow: {
      hard: '#4D3A7A',
    },
  },
} as const;

export type ThemeMode = keyof typeof colors;

export const space = {
  0: 0,
  2: 2,
  4: 4,
  6: 6,
  8: 8,
  10: 10,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  64: 64,
} as const;

export const radius = {
  none: 0,
  md: 10,
  lg: 15,
  full: 999,
} as const;

export const border = {
  thin: 1,
  bold: 2,
  heavy: 3,
} as const;

export const shadow = {
  // Default kartu = 4; tombol kecil 2-3, CTA besar 5-6 (sesuai DESIGN.md)
  // Warna ambil dari colors[mode].shadow.hard (bukan string referensi json)
  hard: { x: 4, y: 4, blur: 0 },
} as const;

export const font = {
  family: {
    primary: 'Manrope',
  },
  weight: {
    extralight: '200',
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  size: {
    8: 8,
    12: 12,
    14: 14,
    16: 16,
    20: 20,
    24: 24,
    28: 28,
    32: 32,
  },
  lineHeight: {
    8: 10,
    12: 16,
    14: 18,
    16: 21,
    20: 26,
    24: 31,
    28: 36,
    32: 42,
  },
} as const;

export const textStyles = {
  headingH1: { fontFamily: 'Manrope', fontSize: 32, fontWeight: '800', lineHeight: 42 },
  headingH2: { fontFamily: 'Manrope', fontSize: 28, fontWeight: '700', lineHeight: 36 },
  headingH3: { fontFamily: 'Manrope', fontSize: 24, fontWeight: '600', lineHeight: 31 },
  headingH4: { fontFamily: 'Manrope', fontSize: 20, fontWeight: '500', lineHeight: 26 },
  body1: { fontFamily: 'Manrope', fontSize: 16, fontWeight: '400', lineHeight: 21 },
  body2: { fontFamily: 'Manrope', fontSize: 14, fontWeight: '300', lineHeight: 18 },
  captionSmall: { fontFamily: 'Manrope', fontSize: 12, fontWeight: '200', lineHeight: 16 },
  label12: { fontFamily: 'Manrope', fontSize: 12, fontWeight: '500', lineHeight: 16 },
  captionTinyMedium: { fontFamily: 'Manrope', fontSize: 8, fontWeight: '500', lineHeight: 10 },
  captionTinyLight: { fontFamily: 'Manrope', fontSize: 8, fontWeight: '300', lineHeight: 10 },
} as const;

export const tokens = {
  colors,
  space,
  radius,
  border,
  shadow,
  font,
  textStyles,
} as const;