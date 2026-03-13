export const radius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
} as const;

export type RadiusToken = keyof typeof radius;

