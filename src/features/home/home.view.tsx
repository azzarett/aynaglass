import { Brand } from '@/common/components/brand'
import { CatalogView } from '@/features/catalog/catalog.view'
import { SelectionDialogs, useSelectionFlow } from '@/features/selection'
import { Header } from './header.view'
import { Hero } from './hero.view'
import { Applications, Technology } from './material.view'
import styles from './home.module.css'

export function HomeView() {
  const flow = useSelectionFlow()
  return (
    <div id="top">
      <a className={styles.skip} href="#catalog">
        Перейти к каталогу
      </a>
      <Header count={flow.savedCount} openSaved={flow.openSaved} />
      <main className={styles.page}>
        <Hero />
        <CatalogView openProduct={flow.openProduct} />
        <Applications />
        <Technology />
      </main>
      <footer className={styles.footer}>
        <div>
          <Brand />
          <p>Листовые зеркала из Казахстана</p>
          <a href="#top">Наверх ↑</a>
        </div>
      </footer>
      <SelectionDialogs flow={flow} />
    </div>
  )
}
