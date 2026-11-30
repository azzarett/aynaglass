import { Armchair, Building2, PanelsTopLeft } from 'lucide-react'
import styles from './home.module.css'

const applications = [
  {
    title: 'Мебель',
    icon: Armchair,
    text: 'Двери шкафов-купе, фасады и панели гардеробных систем. Зеркальная поверхность добавляет свет и визуально расширяет помещение.',
  },
  {
    title: 'Интерьеры',
    icon: PanelsTopLeft,
    text: 'Зеркала для ванных комнат, облицовка стен и потолков в жилых и офисных пространствах.',
  },
  {
    title: 'Архитектура',
    icon: Building2,
    text: 'Зеркальные плоскости в вестибюлях, ресторанах, гостиницах, торговых центрах и фитнес-залах.',
  },
]

export function Applications() {
  return (
    <section
      className={styles.applications}
      id="applications"
      aria-labelledby="applications-title"
    >
      <h2 id="applications-title">Применение</h2>
      <div className={styles.uses}>
        {applications.map(({ title, text, icon: Icon }) => (
          <article key={title}>
            <Icon size={26} strokeWidth={1.3} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function LayerDrawing() {
  return (
    <svg
      viewBox="0 0 470 235"
      className={styles.layerDrawing}
      role="img"
      aria-label="Схема покрытия. Под стеклом расположены отражающий алюминиевый слой и два защитных слоя краски."
    >
      <defs>
        <linearGradient
          id="glass"
          x2="1"
          y2=".35"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#e2eef1" />
          <stop offset=".47" stopColor="#7c8b91" />
          <stop offset=".6" stopColor="#c2cfd2" />
          <stop offset="1" stopColor="#8c9899" />
        </linearGradient>
        <linearGradient id="metal">
          <stop stopColor="#596369" />
          <stop offset=".6" stopColor="#d0d8db" />
          <stop offset="1" stopColor="#6c767b" />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" strokeWidth="1">
        <path
          d="m26 150 174-44 119 41-174 48Z"
          fill="#485157"
          stroke="#7d8689"
        />
        <path
          d="m26 136 174-44 119 41-174 48Z"
          fill="#636c70"
          stroke="#98a2a5"
        />
        <path
          d="m26 112 174-44 119 41-174 48Z"
          fill="url(#metal)"
          stroke="#cad3d4"
        />
        <path
          d="m26 81 174-44 119 41-174 48Z"
          fill="url(#glass)"
          stroke="#dce8e8"
        />
        <path
          d="m26 81 119 45 174-48v5l-174 48L26 86Z"
          fill="#879c9d"
          stroke="#bbcaca"
        />
      </g>
      <g fill="none" stroke="#a7b2b5" strokeWidth=".8">
        <path d="m284 69 27-20h30" />
        <path d="m299 115 22-9h20" />
        <path d="m289 158 27 10h25" />
      </g>
      <g fill="#e1e6e6" fontSize="15">
        <text x="350" y="54">
          Стекло
        </text>
        <text x="350" y="111">
          Алюминий
        </text>
        <text x="350" y="173">
          Два слоя
        </text>
        <text x="350" y="193">
          защиты
        </text>
      </g>
    </svg>
  )
}

export function Technology() {
  return (
    <section
      id="technology"
      className={styles.technology}
      aria-labelledby="technology-title"
    >
      <div>
        <h2 id="technology-title">Технология производства</h2>
        <p>
          На бесцветное флоат-стекло вакуумным магнетронным напылением наносят
          алюминий. Он образует отражающую поверхность, а два слоя защитной
          краски предохраняют её от повреждений.
        </p>
        <p>
          Такая конструкция обеспечивает чёткое отражение при более доступной
          цене, чем у зеркал с серебряным покрытием.
        </p>
      </div>
      <figure>
        <LayerDrawing />
        <figcaption>Слои зеркального полотна</figcaption>
      </figure>
    </section>
  )
}
