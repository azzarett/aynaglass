import { useState } from 'react'
import { Armchair, Bath, Building2, Minus, Plus } from 'lucide-react'
import styles from './home.module.css'

const applications = [
  {
    title: 'Мебель и гардеробные',
    icon: Armchair,
    text: 'Зеркальные фасады шкафов-купе и гардеробных систем помогают визуально расширить пространство и добавить света.',
    image: '/images/hero.webp',
    alt: 'Большое зеркало в жилом интерьере',
  },
  {
    title: 'Жилые интерьеры и ванные',
    icon: Bath,
    text: 'Зеркала для ванных комнат, настенные панно и потолочные вставки работают с пропорциями помещения и отражают естественный и искусственный свет.',
    image: '/images/clear.webp',
    alt: 'Пример интерьерного зеркала',
  },
  {
    title: 'Коммерческие пространства',
    icon: Building2,
    text: 'Листовой формат подходит для отделки офисов, гостиниц, ресторанов, торговых центров и фитнес-залов, в том числе по индивидуальным архитектурным проектам.',
    image: '/images/graphite.webp',
    alt: 'Деталь зеркального оформления в графитовой гамме',
  },
]

export function Applications() {
  const [active, setActive] = useState<number | null>(0)
  const displayed = applications[active ?? 0]
  return (
    <section
      className={styles.applications}
      id="applications"
      aria-labelledby="applications-title"
    >
      <div className={styles.useImage}>
        <img
          src={displayed.image}
          alt={displayed.alt}
          loading="lazy"
          width="900"
          height="700"
        />
      </div>
      <div className={styles.useCopy}>
        <h2 id="applications-title">
          Зеркала
          <br />
          <em>в пространстве</em>
        </h2>
        <p className={styles.intro}>
          От мебельного фасада до зеркальной стены — один материал, разные
          задачи.
        </p>
        <div className={styles.accordion}>
          {applications.map(({ title, icon: Icon, text }, index) => (
            <div key={title}>
              <button
                aria-expanded={active === index}
                aria-controls={'application-' + index}
                onClick={() => setActive(active === index ? null : index)}
              >
                <Icon size={19} strokeWidth={1.45} />
                <span>{title}</span>
                {active === index ? <Minus size={16} /> : <Plus size={16} />}
              </button>
              <p id={'application-' + index} hidden={active !== index}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Technology() {
  return (
    <section
      id="technology"
      className={styles.technology}
      aria-labelledby="technology-title"
    >
      <h2 id="technology-title">Технология AynaGlass</h2>
      <div className={styles.techGrid}>
        <article>
          <span>Основа</span>
          <h3>Флоат-стекло</h3>
          <p>
            Бесцветное листовое стекло толщиной 4 мм с ровной поверхностью
            обеспечивает чёткое отражение.
          </p>
        </article>
        <article>
          <span>Отражение</span>
          <h3>Слой алюминия</h3>
          <p>
            Вакуумное магнетронное напыление создаёт отражающий слой. Эта
            технология делает зеркала доступнее серебряных аналогов.
          </p>
        </article>
        <article>
          <span>Защита</span>
          <h3>Двойное покрытие</h3>
          <p>
            Два лакокрасочных слоя защищают алюминиевое покрытие и помогают
            сохранить качество отражения при длительной эксплуатации.
          </p>
        </article>
      </div>
    </section>
  )
}
