import { Layers3, Palette, Proportions, ScanLine } from 'lucide-react'
import { Button } from '@/common/components/ui/button'
import styles from './home.module.css'

const properties = [
  { name: 'Толщина листа', value: '4 мм', icon: Layers3 },
  { name: 'Цветовая гамма', value: '3 оттенка', icon: Palette },
  { name: 'Размерный ряд', value: '4 формата', icon: Proportions },
  { name: 'Покрытие', value: 'Алюминий', icon: ScanLine },
]

export function Hero() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <img
          className={styles.heroPhoto}
          src="/images/hero.webp"
          alt="Высокие зеркальные панели отражают геометрию бетонного интерьера и дневной свет"
          width="1774"
          height="887"
          fetchPriority="high"
        />
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <p className={styles.manufacturer}>AynaGlass</p>
            <h1 id="hero-title">
              Листовые
              <br />
              зеркала
            </h1>
            <p className={styles.lead}>
              Зеркала казахстанского производства для мебели, интерьеров и
              архитектурных проектов.
            </p>
            <Button asChild>
              <a href="#catalog">Смотреть каталог</a>
            </Button>
          </div>
        </div>
      </section>
      <div className={styles.specStrip}>
        <dl className={styles.keySpecs}>
          {properties.map(({ name, value, icon: Icon }) => (
            <div key={name}>
              <dt>
                <Icon size={22} strokeWidth={1.35} aria-hidden="true" />
                {name}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}
