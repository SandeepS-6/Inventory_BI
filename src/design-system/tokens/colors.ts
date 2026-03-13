export const colors = {
  primary: '#2563EB',
  primaryHover: '#1D4ED8',
  background: '#F5F7FA',
  surface: '#FFFFFF',
  border: '#E2E8F0',
  textPrimary: '#0F172A',
  textSecondary: '#64748B',
  success: '#16A34A',
  warning: '#F59E0B',
  danger: '#DC2626',
} as const;

export type ColorToken = keyof typeof colors;

