import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

export interface ApiCall {
  id: string
  url: string
  method: string
  status: 'pending' | 'success' | 'error'
  timestamp: number
  data?: any
  error?: string
}

export interface ApiState {
  calls: ApiCall[]
  cache: Record<string, any>
}

export interface ApiActions {
  addCall: (call: Omit<ApiCall, 'id' | 'timestamp'>) => void
  updateCall: (id: string, updates: Partial<ApiCall>) => void
  setCache: (key: string, data: any) => void
  getCache: (key: string) => any
  clearCache: () => void
}

export type ApiStore = ApiState & ApiActions

export const useApiStore = create<ApiStore>()(
  devtools(
    immer((set, get) => ({
      calls: [],
      cache: {},
      
      addCall: (call) =>
        set((state) => {
          const newCall: ApiCall = {
            ...call,
            id: crypto.randomUUID(),
            timestamp: Date.now(),
          }
          state.calls.unshift(newCall)
          if (state.calls.length > 100) {
            state.calls.pop()
          }
        }),
        
      updateCall: (id, updates) =>
        set((state) => {
          const call = state.calls.find(c => c.id === id)
          if (call) {
            Object.assign(call, updates)
          }
        }),
        
      setCache: (key, data) =>
        set((state) => {
          state.cache[key] = data
        }),
        
      getCache: (key) => get().cache[key],
      
      clearCache: () =>
        set((state) => {
          state.cache = {}
        }),
    })),
    { name: 'api-store' }
  )
)