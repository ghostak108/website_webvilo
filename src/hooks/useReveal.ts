import { useEffect, useRef } from 'react'

/**
 * Beobachtet eine Section und blendet alle Kinder mit [data-animate]
 * gestaffelt ein, sobald die Section in den Viewport scrollt.
 * Kinder starten mit der Klasse "opacity-0".
 */
export default function useReveal<T extends HTMLElement = HTMLElement>(stagger = 120) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.querySelectorAll<HTMLElement>('[data-animate]')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const reveal = () => {
      children.forEach((child, i) => {
        if (!reduceMotion) {
          child.style.animationDelay = `${i * stagger}ms`
          child.classList.add('animate-fade-up')
        }
        child.classList.remove('opacity-0')
      })
    }

    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveal()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Auch auslösen, wenn die Section bereits über dem Viewport liegt
        // (z. B. nach Anker-Sprung oder sehr schnellem Scrollen)
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          reveal()
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px 80px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [stagger])

  return ref
}
