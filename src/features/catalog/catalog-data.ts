export const finishes = [
  {
    id: 'clear',
    name: 'Бесцветное',
    image: '/images/clear.webp',
    imageDescription: 'Образец бесцветного зеркального листа',
    description: 'Нейтральное зеркало сохраняет цвета отражения. Подходит для ванных комнат, гардеробных и просторных зеркальных панелей.',
  },
  {
    id: 'graphite',
    name: 'Графит',
    image: '/images/graphite.webp',
    imageDescription: 'Образец зеркального листа графитового оттенка',
    description: 'Холодный серый оттенок приглушает отражение. Сочетается с металлом, бетоном и тёмными фасадами.',
  },
  {
    id: 'bronze',
    name: 'Бронза',
    image: '/images/bronze.webp',
    imageDescription: 'Образец зеркального листа бронзового оттенка',
    description: 'Тёплый коричнево-золотистый оттенок смягчает отражение. Сочетается с деревом и отделкой тёплых тонов.',
  },
] as const

export const mirrorSizes = [
  { width: 2600, height: 1800 },
  { width: 2750, height: 1605 },
  { width: 3210, height: 2250 },
  { width: 3210, height: 2550 },
] as const

export type MirrorSize = (typeof mirrorSizes)[number]
export const sheetThickness = 4

export function formatSize({ width, height }: MirrorSize) {
  return `${width} × ${height}`
}
