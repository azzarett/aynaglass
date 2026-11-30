import { useId, useState } from 'react'
import { formatSize, mirrorSizes, sheetThickness, type MirrorSize } from './catalog-data'
import styles from './catalog.module.css'

function SheetDiagram({ size }: { readonly size: MirrorSize }) {
  const width = size.width / 10
  const height = size.height / 10
  const centerX = 215
  const centerY = 198
  const left = centerX - width / 2
  const right = left + width
  const top = centerY - height / 2
  const bottom = top + height
  const widthLine = top - 18
  const heightLine = right + 19

  return (
    <svg
      className={styles.diagram}
      role="img"
      aria-label={`Чертёж листа размером ${formatSize(size)} мм`}
      viewBox="0 0 500 372"
    >
      <rect className={styles.sheet} x={left} y={top} width={width} height={height} />
      <path
        className={styles.reflection}
        d={`M ${left + 28} ${bottom - 38} l 62 -62 m -38 61 l 42 -42
            M ${right - 93} ${top + 98} l 62 -62 m -35 62 l 42 -42`}
      />
      <path
        className={styles.dimensionLines}
        d={[
          `M ${left} ${top - 5} V ${widthLine - 7}`,
          `M ${right} ${top - 5} V ${widthLine - 7}`,
          `M ${left} ${widthLine} H ${right}`,
          `M ${left - 4} ${widthLine + 4} l 8 -8`,
          `M ${right - 4} ${widthLine + 4} l 8 -8`,
          `M ${right + 6} ${top} H ${heightLine + 7}`,
          `M ${right + 6} ${bottom} H ${heightLine + 7}`,
          `M ${heightLine} ${top} V ${bottom}`,
          `M ${heightLine - 4} ${top + 4} l 8 -8`,
          `M ${heightLine - 4} ${bottom + 4} l 8 -8`,
        ].join(' ')}
      />
      <text className={styles.dimension} x={centerX} y={widthLine - 10} textAnchor="middle">
        {size.width} мм
      </text>
      <text className={styles.dimension} x={heightLine + 10} y={centerY} dominantBaseline="middle">
        {size.height} мм
      </text>
    </svg>
  )
}

export function SizesView() {
  const groupName = useId()
  const [size, setSize] = useState<MirrorSize>(mirrorSizes[0])

  return (
    <section id="sizes" className={styles.sizes} aria-labelledby="sizes-title">
      <h2 className={styles.title} id="sizes-title">Размеры листа</h2>
      <div className={styles.specs}>
        <fieldset className={styles.sizeGroup}>
          <legend>Ширина × высота, мм</legend>
          <div className={styles.sizeOptions}>
            {mirrorSizes.map((option) => {
              const label = formatSize(option)
              return (
                <label className={styles.sizeOption} key={label}>
                  <input
                    type="radio"
                    name={groupName}
                    value={label}
                    checked={size === option}
                    onChange={() => setSize(option)}
                  />
                  <span>{label}</span>
                </label>
              )
            })}
          </div>
        </fieldset>
        <figure className={styles.figure}>
          <SheetDiagram size={size} />
          <figcaption className={styles.thickness}>
            <span>Толщина листа</span>
            <strong>{sheetThickness} мм</strong>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
