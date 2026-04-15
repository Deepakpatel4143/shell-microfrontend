import { create } from 'zustand'
import { devtools, subscribeWithSelector } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface GlobalState {
  user: User | null
  theme: 'light' | 'dark'
  loading: boolean
  error: string | null
}

export interface GlobalActions {
  setUser: (user: User | null) => void
  setTheme: (theme: 'light' | 'dark') => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

export type GlobalStore = GlobalState & GlobalActions

export const useGlobalStore = create<GlobalStore>()(
  devtools(
    subscribeWithSelector(
      immer((set) => ({
        user: null,
        theme: 'light',
        loading: false,
        error: null,
        
        setUser: (user) =>
          set((state) => {
            state.user = user
          }),
          
        setTheme: (theme) =>
          set((state) => {
            state.theme = theme
          }),
          
        setLoading: (loading) =>
          set((state) => {
            state.loading = loading
          }),
          
        setError: (error) =>
          set((state) => {
            state.error = error
          }),
          
        clearError: () =>
          set((state) => {
            state.error = null
          }),
      }))
    ),
    { name: 'global-store' }
  )
)