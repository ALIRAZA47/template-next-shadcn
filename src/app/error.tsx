'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import ErrorIllustration from '@/assets/illustrations/something-went-wrong-illus.svg'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Error:', error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-lg mx-auto text-center space-y-8">
        <div className="w-full max-w-md mx-auto">
          <img 
            src={ErrorIllustration.src} 
            alt="Error occurred" 
            className="w-full h-auto drop-shadow-lg"
          />
        </div>
        
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-foreground">
            Oops! Something went wrong
          </h1>
          <p className="text-base text-muted-foreground max-w-sm mx-auto">
            An unexpected error occurred. Don't worry, we're on it!
          </p>
        </div>

        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-sm font-mono text-left break-all text-destructive">
              {error.message}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 max-w-xs mx-auto">
          <Button onClick={() => (window.location.href = '/')} className="flex-1" size="lg">
            Go to Home
          </Button>
          <Button onClick={reset} variant="outline" className="flex-1" size="lg">
            Try Again
          </Button>
        </div>
      </div>
    </div>
  )
}

