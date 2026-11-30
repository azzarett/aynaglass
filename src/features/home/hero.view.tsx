import { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Layers3,
  LayoutGrid,
  MapPin,
  Palette,
  Ruler,
} from 'lucide-react'
import { Button } from '@/common/components/ui/button'
import styles from './home.module.css'

const slides = [
  {
    src: '/images/hero.webp',
    label: 'Бесцветное зеркало',
    alt: 'Свет и отражение в зеркале современного интерьера',
  },
  {
    src: '/images/graphite.webp',
    label: 'Оттенок графит',
    alt: 'Интерьер с зеркалом в графитовой гамме',
  },
  {
    src: '/images/bronze.webp',
    label: 'Оттенок бронза',
    alt: 'Тёплые тона в интерьере с зеркалом',
  },
]

export function Hero() {
  const [current, setCurrent] = useState(0)
  const slide = slides[current]
  const move = (step: number) =>
    setCurrent((index) => (index + step + slides.length) % slides.length)
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroCopy}>
        <div className={styles.origin}>
          <MapPin size={14} strokeWidth={1.65} />
          Сделано в Казахстане
        </div>
        <h1 id="hero-title">
          Искусство
          <br />
          <em>отражения</em>
        </h1>
        <p>
          Листовые зеркала для интерьеров, мебели и&nbsp;архитектуры. Чистота
          отражения в&nbsp;каждом оттенке.
        </p>
        <Button asChild className={styles.catalogCta}>
          <a href="#catalog">
            <LayoutGrid size={17} /> Смотреть каталог
          </a>
        </Button>
        <ul className={styles.facts} aria-label="Характеристики коллекции">
          <li>
            <Layers3 />4 мм
          </li>
          <li>
            <Palette />3 оттенка
          </li>
          <li>
            <Ruler />4 формата
          </li>
        </ul>
      </div>
      <figure className={styles.heroPhoto} aria-label="Галерея интерьеров">
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fetchPriority="high"
          width="1536"
          height="1024"
        />
        <figcaption className={styles.caption}>
          <span className={styles.slideText} aria-live="polite">
            <small>Зеркало в интерьере</small>
            <span>{slide.label}</span>
          </span>
          <span className={styles.controls}>
            <button aria-label="Предыдущее фото" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <button aria-label="Следующее фото" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </span>
        </figcaption>
      </figure>
    </section>
  )
}
