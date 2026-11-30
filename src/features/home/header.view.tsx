import { Globe2 } from 'lucide-react'
import styles from './home.module.css'

const links = [
  ['#catalog', 'Каталог'],
  ['#sizes', 'Размеры'],
  ['#technology', 'Технология'],
  ['#applications', 'Применение'],
] as const

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <nav className={styles.nav} aria-label="Разделы сайта">
          {links.map(([href, name]) => (
            <a key={href} href={href}>
              {name}
            </a>
          ))}
        </nav>
        <span className={styles.country}>
          <Globe2 size={15} aria-hidden="true" /> Производство в Казахстане
        </span>
      </div>
    </header>
  )
}
