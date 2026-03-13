export const shadows = {
  sm: '0 1px 2px rgba(15, 23, 42, 0.06)',
  md: '0 4px 10px rgba(15, 23, 42, 0.08)',
  lg: '0 10px 25px rgba(15, 23, 42, 0.12)',
  xl: '0 20px 45px rgba(15, 23, 42, 0.16)',
} as const;

export type ShadowToken = keyof typeof shadows;

