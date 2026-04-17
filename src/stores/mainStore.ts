import { createStore } from './core/storeFactory'
import { microEventBus } from './core/eventBus'

// Main app global state types
export interface UserData {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user'
}

export interface MainNotification {
  id: string
  message: string
  type: 'info' | 'warning' | 'error' | 'success'
  timestamp: Date
  read: boolean
}

// Main store state
interface MainState {
  user: UserData | null
  theme: 'light' | 'dark'
  notifications: MainNotification[]
  isAuthenticated: boolean
  sidebarOpen: boolean
  preferences: {
    language: string
    timezone: string
    emailNotifications: boolean
  }
}

interface MainActions {
  // User management
  setUser: (user: UserData) => void
  logout: () => void
  
  // Theme management
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
  
  // Notification management
  addNotification: (notification: Omit<MainNotification, 'id' | 'timestamp' | 'read'>) => void
  markNotificationRead: (id: string) => void
  clearNotifications: () => void
  
  // UI state
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  
  // Preferences
  updatePreferences: (prefs: Partial<MainState['preferences']>) => void
}

type MainStore = MainState & MainActions

// Create main store using factory
export const useMainStore = createStore<MainStore>(
  (set, get) => ({
    // Initial state
    user: {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@company.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      role: 'admin'
    },
    theme: 'light',
    notifications: [
      {
        id: '1',
        message: 'Welcome to the new dashboard!',
        type: 'info',
        timestamp: new Date(),
        read: false
      },
      {
        id: '2',
        message: 'Profile update successful',
        type: 'success',
        timestamp: new Date(Date.now() - 3600000),
        read: false
      }
    ],
    isAuthenticated: true,
    sidebarOpen: true,
    preferences: {
      language: 'en',
      timezone: 'UTC',
      emailNotifications: true
    },

    // User management actions
    setUser: (user) => {
      set(state => { 
        state.user = user
        state.isAuthenticated = true
      })
      
      // Emit user data to dashboard app
      microEventBus.emit('main:user-data', { 
        user, 
        preferences: get().preferences 
      })
      
      microEventBus.emit('user:login', { user })
    },

    logout: () => {
      set(state => {
        state.user = null
        state.isAuthenticated = false
        state.notifications = []
      })
      
      microEventBus.emit('user:logout', {})
    },

    // Theme management with cross-app communication
    toggleTheme: () => {
      const newTheme = get().theme === 'light' ? 'dark' : 'light'
      
      set(state => { state.theme = newTheme })
      
      // Emit theme change to all microfrontends
      microEventBus.emit('main:theme-update', { theme: newTheme })
      microEventBus.emit('theme:changed', { theme: newTheme })
    },

    setTheme: (theme) => {
      set(state => { state.theme = theme })
      
      microEventBus.emit('main:theme-update', { theme })
      microEventBus.emit('theme:changed', { theme })
    },

    // Notification management
    addNotification: (notification) => {
      const newNotification: ShellNotification = {
        ...notification,
        id: crypto.randomUUID(),
        timestamp: new Date(),
        read: false
      }
      
      set(state => {
        state.notifications.unshift(newNotification)
      })
      
      // Emit notification count to dashboard app
      const { notifications } = get()
      microEventBus.emit('main:notifications', { 
        count: notifications.filter(n => !n.read).length,
        messages: notifications.slice(0, 5)
      })
    },

    markNotificationRead: (id) => {
      set(state => {
        const notification = state.notifications.find(n => n.id === id)
        if (notification) notification.read = true
      })
      
      // Update notification count
      const { notifications } = get()
      microEventBus.emit('main:notifications', { 
        count: notifications.filter(n => !n.read).length,
        messages: notifications.slice(0, 5)
      })
    },

    clearNotifications: () => {
      set(state => { state.notifications = [] })
      
      microEventBus.emit('main:notifications', { 
        count: 0,
        messages: []
      })
    },

    // UI state management
    toggleSidebar: () => set(state => { state.sidebarOpen = !state.sidebarOpen }),
    setSidebarOpen: (open) => set(state => { state.sidebarOpen = open }),

    // Preferences with cross-app sync
    updatePreferences: (prefs) => {
      set(state => { Object.assign(state.preferences, prefs) })
      
      const { user, preferences } = get()
      if (user) {
        microEventBus.emit('main:user-data', { user, preferences })
      }
    }
  }),
  {
    name: 'main-store',
    persist: true,
    persistKey: 'main-app-state'
  }
)