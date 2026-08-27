import { useState, type MouseEvent } from 'react'

export type Theme = 'light' | 'dark'

type ViewTransition = { finished: Promise<void> }
type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransition
}

const storageKey = 'fluxo-theme'

function getInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  const toggleTheme = (event: MouseEvent<HTMLElement>) => {
    const nextTheme: Theme = theme === 'light' ? 'dark' : 'light'
    const root = document.documentElement
    const documentWithTransition = document as DocumentWithViewTransition

    root.style.setProperty('--theme-transition-x', `${event.clientX}px`)
    root.style.setProperty('--theme-transition-y', `${event.clientY}px`)

    const switchTheme = () => {
      root.dataset.theme = nextTheme
      root.classList.toggle('dark', nextTheme === 'dark')
      root.style.colorScheme = nextTheme
      try {
        localStorage.setItem(storageKey, nextTheme)
      } catch {
        // The visual preference still works when persistence is unavailable.
      }
      document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
        ?.setAttribute('content', nextTheme === 'dark' ? '#0d130f' : '#fcfcf9')
      setTheme(nextTheme)
    }

    if (!documentWithTransition.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      switchTheme()
      return
    }

    root.classList.add('theme-transitioning')
    const transition = documentWithTransition.startViewTransition(switchTheme)
    transition.finished.finally(() => root.classList.remove('theme-transitioning'))
  }

  return { theme, toggleTheme }
}
