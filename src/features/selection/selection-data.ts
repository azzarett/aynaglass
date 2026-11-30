export const finishes = [
  {
    id: 'clear',
    name: 'Бесцветное',
    image: '/images/clear.webp',
    description: 'Нейтральное отражение без цветового оттенка.',
  },
  {
    id: 'graphite',
    name: 'Графит',
    image: '/images/graphite.webp',
    description: 'Холодный серый оттенок с мягким отражением.',
  },
  {
    id: 'bronze',
    name: 'Бронза',
    image: '/images/bronze.webp',
    description: 'Тёплый бронзовый оттенок с мягким отражением.',
  },
] as const

export const mirrorSizes = [
  { id: '2600x1800', width: 2600, height: 1800 },
  { id: '2750x1605', width: 2750, height: 1605 },
  { id: '3210x2250', width: 3210, height: 2250 },
  { id: '3210x2550', width: 3210, height: 2550 },
] as const

export const mirrorThickness = 4

export type FinishId = (typeof finishes)[number]['id']
export type MirrorSize = (typeof mirrorSizes)[number]
export type SizeId = MirrorSize['id']

export type SavedMirror = {
  readonly finishId: FinishId
  readonly sizeId: SizeId
}

export function getFinish(id: FinishId) {
  return finishes.find((finish) => finish.id === id) ?? finishes[0]
}

export function getMirrorSize(id: SizeId) {
  return mirrorSizes.find((size) => size.id === id) ?? mirrorSizes[0]
}

export function formatMirrorSize(size: MirrorSize) {
  return `${size.width} × ${size.height}`
}

export function getSavedMirrorKey(mirror: SavedMirror) {
  return `${mirror.finishId}-${mirror.sizeId}`
}
