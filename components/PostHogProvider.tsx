'use client'

import posthog from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { useEffect } from 'react'

interface PostHogProviderProps {
  children: React.ReactNode
  apiKey?: string
  apiHost?: string
}

export function PostHogProvider({ children, apiKey, apiHost }: PostHogProviderProps) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && apiKey) {
      posthog.init(apiKey, {
        api_host: apiHost || 'https://us.i.posthog.com',
        person_profiles: 'identified_only',
        capture_pageview: false,
      })
    }
  }, [apiKey, apiHost])

  if (process.env.NODE_ENV !== 'production' || !apiKey) {
    return <>{children}</>
  }

  return <PHProvider client={posthog}>{children}</PHProvider>
}
