import styles from './brand.module.css'

export function Brand() {
  return (
    <a
      href="#top"
      className={styles.brand}
      aria-label="AynaGlass — начало страницы"
    >
      <img src="/favicon.svg" width="37" height="37" alt="" />
      <span>AynaGlass</span>
    </a>
  )
}
