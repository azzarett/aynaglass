import { useState } from 'react'
import { Image, Ruler, Plus } from 'lucide-react'
import {
  finishes,
  MirrorDiagram,
  mirrorSizes,
  type FinishId,
} from '@/features/selection'
import styles from './catalog.module.css'

const previewText: Record<FinishId, string> = {
  clear: 'Естественное отражение',
  graphite: 'Холодный серый оттенок',
  bronze: 'Тёплый бронзовый оттенок',
}

export function CatalogView({
  openProduct,
}: {
  openProduct: (id: FinishId, trigger: HTMLElement) => void
}) {
  const [diagram, setDiagram] = useState(false)
  return (
    <section
      id="catalog"
      className={styles.catalog}
      aria-labelledby="catalog-title"
    >
      <div className={styles.head}>
        <div>
          <h2 id="catalog-title">Каталог зеркал</h2>
          <p>Выберите оттенок и формат листа для вашего проекта.</p>
        </div>
        <div className={styles.switcher} role="group" aria-label="Вид каталога">
          <button
            type="button"
            aria-pressed={!diagram}
            onClick={() => setDiagram(false)}
          >
            <Image size={16} />В интерьере
          </button>
          <button
            type="button"
            aria-pressed={diagram}
            onClick={() => setDiagram(true)}
          >
            <Ruler size={16} />
            Схема
          </button>
        </div>
      </div>
      <div className={styles.grid}>
        {finishes.map((finish) => (
          <button
            type="button"
            className={styles.card}
            key={finish.id}
            onClick={(e) => openProduct(finish.id, e.currentTarget)}
            aria-label={'Выбрать зеркало — ' + finish.name}
          >
            <span className={styles.media}>
              {diagram ? (
                <MirrorDiagram finishId={finish.id} size={mirrorSizes[0]} />
              ) : (
                <img
                  src={finish.image}
                  alt={previewText[finish.id]}
                  loading="lazy"
                  width="780"
                  height="560"
                />
              )}
              <span className={styles.badge}>
                <i className={styles[finish.id]} />4 мм
              </span>
            </span>
            <span className={styles.cardFoot}>
              <span>
                <strong>{finish.name}</strong>
                <small>{previewText[finish.id]}</small>
              </span>
              <span className={styles.open}>
                <Plus size={19} />
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
