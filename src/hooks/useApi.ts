import { useCallback, useEffect, useState } from 'react'
import { useApiStore } from '../stores/apiStore'
import { useGlobalStore } from '../stores/globalStore'

export interface UseApiOptions {
  cacheKey?: string
  cacheDuration?: number
  immediate?: boolean
}

export function useApi<T = any>(
  url: string,
  options: RequestInit & UseApiOptions = {}
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const { addCall, updateCall, getCache, setCache } = useApiStore()
  const { setError: setGlobalError } = useGlobalStore()
  
  const { cacheKey, cacheDuration = 300000, immediate = false, ...fetchOptions } = options
  
  const execute = useCallback(async () => {
    if (cacheKey) {
      const cached = getCache(cacheKey)
      if (cached && Date.now() - cached.timestamp < cacheDuration) {
        setData(cached.data)
        return cached.data
      }
    }
    
    setLoading(true)
    setError(null)
    
    const callId = addCall({
      url,
      method: fetchOptions.method || 'GET',
      status: 'pending',
    })
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...fetchOptions.headers,
        },
        ...fetchOptions,
      })
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }
      
      const result = await response.json()
      
      updateCall(callId, {
        status: 'success',
        data: result,
      })
      
      setData(result)
      
      if (cacheKey) {
        setCache(cacheKey, {
          data: result,
          timestamp: Date.now(),
        })
      }
      
      return result
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      
      updateCall(callId, {
        status: 'error',
        error: errorMessage,
      })
      
      setError(errorMessage)
      setGlobalError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }, [url, JSON.stringify(fetchOptions), cacheKey, cacheDuration])
  
  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, [execute, immediate])
  
  return {
    data,
    loading,
    error,
    execute,
    refetch: execute,
  }
}