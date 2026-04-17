import PubStore from 'zustand-pub'

// Create a shared pubStore instance for cross-microfrontend state sharing
export const pubStore = new PubStore('microfrontend-shared-state')

export default pubStore