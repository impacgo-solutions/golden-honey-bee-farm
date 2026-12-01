import { useEffect } from 'react'
import { ScrollTrigger } from '@/lib/motion'
import { useUI } from '@/store'

/** Header label quietly changes to the name of the section in view ([data-section]) */
export function useSectionLabels() {
  const set = useUI((s) => s.setSectionLabel)
  useEffect(() => {
    let triggers: ScrollTrigger[] = []
    const id = window.setTimeout(() => {
      triggers = Array.from(document.querySelectorAll<HTMLElement>('[data-section]')).map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => self.isActive && set(el.dataset.section ?? ''),
        }),
      )
    }, 300)
    return () => {
      window.clearTimeout(id)
      triggers.forEach((t) => t.kill())
      set('')
    }
  }, [set])
}
