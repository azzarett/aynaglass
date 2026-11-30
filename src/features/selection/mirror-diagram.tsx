import type { FinishId, MirrorSize } from './selection-data'
import { formatMirrorSize } from './selection-data'
import styles from './selection-dialogs.module.css'

type MirrorDiagramProps = {
  readonly size: MirrorSize
  readonly finishId: FinishId
  readonly className?: string
}

export function MirrorDiagram({
  size,
  finishId,
  className,
}: MirrorDiagramProps) {
  const scale = Math.min(225 / size.width, 114 / size.height)
  const width = size.width * scale
  const height = size.height * scale
  const left = 153 - width / 2
  const right = left + width
  const top = 105 - height / 2
  const bottom = top + height
  const widthLine = top - 14
  const heightLine = right + 15

  return (
    <svg
      aria-label={`Чертёж листа ${formatMirrorSize(size)} мм`}
      className={className ? `${styles.diagram} ${className}` : styles.diagram}
      data-finish={finishId}
      role="img"
      viewBox="0 0 344 178"
    >
      <rect
        className={styles.diagramSheet}
        x={left}
        y={top}
        width={width}
        height={height}
      />
      <path
        className={styles.diagramLines}
        d={[
          `M ${left} ${widthLine - 4} V ${top - 3}`,
          `M ${right} ${widthLine - 4} V ${top - 3}`,
          `M ${left} ${widthLine} H ${right}`,
          `M ${right + 3} ${top} H ${heightLine + 4}`,
          `M ${right + 3} ${bottom} H ${heightLine + 4}`,
          `M ${heightLine} ${top} V ${bottom}`,
        ].join(' ')}
      />
      <text
        className={styles.diagramText}
        x="153"
        y={widthLine - 5}
        textAnchor="middle"
      >
        {size.width} мм
      </text>
      <text
        className={styles.diagramText}
        x={heightLine + 7}
        y="105"
        dominantBaseline="middle"
      >
        {size.height} мм
      </text>
    </svg>
  )
}
