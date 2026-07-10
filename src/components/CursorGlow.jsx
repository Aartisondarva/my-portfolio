import { useEffect, useRef } from 'react'
import './CursorGlow.css'

export default function CursorGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    const moveGlow = (event) => {
      if (!glowRef.current) return
      glowRef.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
    }

    window.addEventListener('pointermove', moveGlow)
    return () => window.removeEventListener('pointermove', moveGlow)
  }, [])

  return <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
}
