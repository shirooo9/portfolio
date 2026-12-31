import { lazy, Suspense, useSyncExternalStore } from 'react'

// https://reactbits.dev/r/SplashCursor-JS-CSS.json
const FluidCursor = lazy(() => import('./react-bits/SplashCursor.jsx'))
const motion = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')

function subscribe(listener: () => void) {
  motion.addEventListener('change', listener)
  return () => motion.removeEventListener('change', listener)
}

export default function SplashCursor({ light }: { light: boolean }) {
  const enabled = useSyncExternalStore(subscribe, () => motion.matches)
  if (!enabled) return null

  return (
    <Suspense fallback={null}>
      <FluidCursor
        theme={light ? 'light' : 'dark'}
        zIndex={-1}
        quality="medium"
        className="opacity-60"
        intro={false}
      />
    </Suspense>
  )
}
