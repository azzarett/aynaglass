import { finishes } from './catalog-data'
import { SizesView } from './sizes.view'
import styles from './catalog.module.css'

export function CatalogView() {
  return (
    <>
      <section id="catalog" className={styles.catalog} aria-labelledby="catalog-title">
        <h2 id="catalog-title" className={styles.title}>Каталог зеркал</h2>
        <div className={styles.grid}>
          {finishes.map((finish) => (
            <article className={styles.card} key={finish.id}>
              <img src={finish.image} alt={finish.imageDescription} loading="lazy" />
              <div className={styles.cardBody}>
                <h3>
                  <span className={styles.swatch} data-finish={finish.id} aria-hidden="true" />
                  {finish.name}
                </h3>
                <p>{finish.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <SizesView />
    </>
  )
}
