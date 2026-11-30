import { useEffect, useRef, useState } from 'react'
import { Bookmark, Menu, X } from 'lucide-react'
import { Brand } from '@/common/components/brand'
import { Button } from '@/common/components/ui/button'
import styles from './home.module.css'

const links = [
  { href: '#catalog', name: 'Каталог' },
  { href: '#applications', name: 'Применение' },
  { href: '#technology', name: 'Технология' },
]

export function Header({
  count,
  openSaved,
}: {
  count: number
  openSaved: (button: HTMLElement) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const wrapper = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!expanded) return
    function onEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setExpanded(false)
        toggle.current?.focus()
      }
    }
    function onOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !wrapper.current?.contains(event.target)
      )
        setExpanded(false)
    }
    document.addEventListener('keydown', onEscape)
    document.addEventListener('pointerdown', onOutside)
    return () => {
      document.removeEventListener('keydown', onEscape)
      document.removeEventListener('pointerdown', onOutside)
    }
  }, [expanded])

  return (
    <header className={styles.header} ref={wrapper}>
      <div className={styles.headerInner}>
        <Brand />
        <nav
          id="main-nav"
          className={styles.nav}
          data-open={expanded}
          aria-label="Разделы сайта"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setExpanded(false)}
            >
              {link.name}
            </a>
          ))}
        </nav>
        <div className={styles.headerActions}>
          <Button
            variant="outline"
            className={styles.savedButton}
            onClick={(e) => {
              setExpanded(false)
              openSaved(e.currentTarget)
            }}
          >
            <Bookmark size={16} />
            <span>Мой выбор</span>
            <span className={styles.count}>{count}</span>
          </Button>
          <button
            className={styles.menu}
            type="button"
            aria-controls="main-nav"
            aria-expanded={expanded}
            aria-label={expanded ? 'Закрыть меню' : 'Открыть меню'}
            ref={toggle}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
