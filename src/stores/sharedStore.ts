import { create } from 'zustand'
import { pubStore } from './core/pubStore'
import { UserData, ThemeType } from '../types'
import { THEMES, USER_ROLES } from '../constants'

// Define the shared store interface
interface SharedState {
  user: UserData | null
  theme: ThemeType
  isAuthenticated: boolean
}

interface SharedActions {
  setUser: (user: UserData) => void
  logout: () => void
  toggleTheme: () => void
  setTheme: (theme: ThemeType) => void
}

export type SharedStore = SharedState & SharedActions

// Define the shared store using pubStore
const sharedStore = pubStore.defineStore<SharedStore>('shared-store', (set, get) => ({
  // Initial state
  user: {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@company.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    role: USER_ROLES.ADMIN
  },
  theme: THEMES.LIGHT,
  isAuthenticated: true,

  // Actions
  setUser: (user) => {
    set((state) => ({ 
      ...state,
      user, 
      isAuthenticated: true 
    }))
  },

  logout: () => {
    set((state) => ({ 
      ...state,
      user: null, 
      isAuthenticated: false 
    }))
  },

  toggleTheme: () => {
    const currentTheme = get().theme
    const newTheme = currentTheme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT
    set((state) => ({ 
      ...state,
      theme: newTheme 
    }))
  },

  setTheme: (theme) => {
    set((state) => ({ 
      ...state,
      theme 
    }))
  }
}))

// Create the hook for this application
export const useSharedStore = create(sharedStore)