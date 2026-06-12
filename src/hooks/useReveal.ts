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

    const reveal = (children: NodeListOf<HTMLElement>) => {
      children.forEach((child, i) => {
        child.style.animationDelay = `${i * stagger}ms`
        child.classList.add('animate-fade-up')
        child.classList.remove('opacity-0')
      })
    }

    const children = el.querySelectorAll<HTMLElement>('[data-animate]')

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Auch auslösen, wenn die Section bereits über dem Viewport liegt
        // (z. B. nach Anker-Sprung oder sehr schnellem Scrollen)
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          reveal(children)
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
