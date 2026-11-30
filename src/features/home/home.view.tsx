import { CatalogView } from '@/features/catalog/catalog.view'
import { Header } from './header.view'
import { Hero } from './hero.view'
import { Applications, Technology } from './material.view'
import styles from './home.module.css'

export function HomeView() {
  return (
    <div id="top">
      <a className={styles.skip} href="#catalog">
        Перейти к каталогу
      </a>
      <Header />
      <main>
        <Hero />
        <div className={styles.page}>
          <CatalogView />
          <Technology />
          <Applications />
        </div>
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>AynaGlass · Казахстан</span>
          <a href="#top">К началу страницы</a>
        </div>
      </footer>
    </div>
  )
}
