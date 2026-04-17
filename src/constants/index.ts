// Application constants

export const THEMES = {
  LIGHT: 'light' as const,
  DARK: 'dark' as const
} as const

export const USER_ROLES = {
  ADMIN: 'admin' as const,
  USER: 'user' as const
} as const

export const EVENT_NAMES = {
  THEME_CHANGED: 'theme:changed' as const,
  USER_UPDATED: 'user:updated' as const,
  USER_LOGIN: 'user:login' as const,
  USER_LOGOUT: 'user:logout' as const
} as const

export const STORAGE_KEYS = {
  MAIN_STORE: 'main-store' as const,
  THEME: 'app-theme' as const,
  USER: 'app-user' as const
} as const