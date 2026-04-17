import { MicroEventMap, EventCallback } from '../../types'

class EventBus {
  private events: Map<string, EventCallback[]> = new Map()

  // Subscribe to an event
  on<K extends keyof MicroEventMap>(
    event: K, 
    callback: EventCallback<MicroEventMap[K]>
  ) {
    if (!this.events.has(event)) {
      this.events.set(event, [])
    }
    this.events.get(event)!.push(callback)
    
    // Return unsubscribe function
    return () => this.off(event, callback)
  }

  // Unsubscribe from an event
  off<K extends keyof MicroEventMap>(
    event: K, 
    callback: EventCallback<MicroEventMap[K]>
  ) {
    const callbacks = this.events.get(event)
    if (callbacks) {
      const index = callbacks.indexOf(callback)
      if (index > -1) {
        callbacks.splice(index, 1)
      }
    }
  }

  // Emit an event
  emit<K extends keyof MicroEventMap>(
    event: K, 
    data: MicroEventMap[K]
  ) {
    const callbacks = this.events.get(event)
    if (callbacks) {
      callbacks.forEach(callback => callback(data))
    }
    console.log('🚀 EventBus emit:', event, data) // Debug logging
  }

  // Clear all events
  clear() {
    this.events.clear()
  }
}

// Global singleton instance - shared across microfrontends
declare global {
  interface Window {
    __MICRO_EVENT_BUS__: EventBus;
  }
}

// Use global instance for cross-microfrontend communication
export const microEventBus = window.__MICRO_EVENT_BUS__ || (window.__MICRO_EVENT_BUS__ = new EventBus())

// Hook for easy usage in React components
import { useEffect } from 'react'

export function useEventBus<K extends keyof MicroEventMap>(
  event: K,
  callback: EventCallback<MicroEventMap[K]>,
  deps: any[] = []
) {
  useEffect(() => {
    const unsubscribe = microEventBus.on(event, callback)
    return unsubscribe
  }, deps)
}