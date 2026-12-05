/**
 * FairTime Design System Tokens
 * Synced 1:1 with Figma file `FairTimeApp01` -> Page `Hệ thống thiết kế`
 */

export const Colors = {
  // Bề mặt & chữ
  bg: '#F4F3EF',            // bề mặt/nền
  surface: '#FFFFFF',       // bề mặt/thẻ
  surface2: '#ECEBE5',      // bề mặt/chìm
  line: '#E3E1D9',          // viền/mặc định
  ink: '#15201C',           // chữ/chính
  ink2: '#4A5651',          // chữ/phụ
  ink3: '#868F8B',          // chữ/mờ
  onDark: '#FFFFFF',        // chữ/trên-nền-đậm

  // Thương hiệu
  primary: '#0D5C48',       // thương hiệu/chính
  primaryDeep: '#083D30',   // thương hiệu/đậm
  primarySoft: '#E1EDE8',   // thương hiệu/nhạt
  accent: '#E8B54A',        // thương hiệu/điểm nhấn (logo)

  // Trạng thái
  success: '#1C7A4D',       // trạng thái/thành công
  successSoft: '#E0F0E7',   // trạng thái/thành công nhạt
  warn: '#9A5308',          // trạng thái/cảnh báo
  warnSoft: '#FAEEDC',      // trạng thái/cảnh báo nhạt
  warnLine: '#EFCD9F',      // trạng thái/viền cảnh báo
  danger: '#B0261C',        // trạng thái/nguy hiểm
  dangerSoft: '#F9E6E3',    // trạng thái/nguy hiểm nhạt
  dangerLine: '#EFC0BA',    // trạng thái/viền nguy hiểm

  // Camera / Overlay
  darkStage: '#121815',
  overlay: 'rgba(21, 32, 28, 0.45)',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  page: 20,
  xl: 24,
  xxl: 32,
} as const;

export const Radius = {
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 28,
  pill: 999,
} as const;

export const FontFamily = {
  regular: 'BeVietnamPro_400Regular',
  medium: 'BeVietnamPro_500Medium',
  semiBold: 'BeVietnamPro_600SemiBold',
  bold: 'BeVietnamPro_700Bold',
} as const;

export const Typography = {
  display: {
    fontFamily: FontFamily.bold,
    fontSize: 40,
    lineHeight: 46,
    letterSpacing: -1.0,
  },
  title1: {
    fontFamily: FontFamily.bold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.42,
  },
  title2: {
    fontFamily: FontFamily.semiBold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.22,
  },
  title3: {
    fontFamily: FontFamily.semiBold,
    fontSize: 19,
    lineHeight: 26,
    letterSpacing: -0.095,
  },
  headline: {
    fontFamily: FontFamily.semiBold,
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.051,
  },
  body: {
    fontFamily: FontFamily.regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
  },
  callout: {
    fontFamily: FontFamily.regular,
    fontSize: 15,
    lineHeight: 22,
    letterSpacing: 0,
  },
  subhead: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  footnote: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
  },
  caption: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
  },
  overline: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.72,
    textTransform: 'uppercase' as const,
  },
} as const;

export const Shadows = {
  card: {
    shadowColor: '#15201C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: '#15201C',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
} as const;
