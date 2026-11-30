import {
  finishes,
  formatMirrorSize,
  getFinish,
  getMirrorSize,
  getSavedMirrorKey,
  mirrorSizes,
  mirrorThickness,
  type SavedMirror,
} from './selection-data'

const storageKey = 'aynaglass.selection.v1'

function isSavedMirror(value: unknown): value is SavedMirror {
  return (
    typeof value === 'object' &&
    value !== null &&
    'finishId' in value &&
    finishes.some(({ id }) => id === value.finishId) &&
    'sizeId' in value &&
    mirrorSizes.some(({ id }) => id === value.sizeId)
  )
}

export function readSavedMirrors(): SavedMirror[] {
  try {
    const stored = window.localStorage.getItem(storageKey)
    const value: unknown = stored ? JSON.parse(stored) : []
    if (!Array.isArray(value)) return []

    const mirrors = value.filter(isSavedMirror)
    return Array.from(
      new Map(
        mirrors.map((mirror) => [getSavedMirrorKey(mirror), mirror]),
      ).values(),
    )
  } catch {
    return []
  }
}

export function writeSavedMirrors(mirrors: readonly SavedMirror[]) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(mirrors))
    return true
  } catch {
    return false
  }
}

export function downloadMirrorSpecs(mirrors: readonly SavedMirror[]) {
  const contents = [
    'AynaGlass — спецификация зеркал',
    '',
    ...mirrors.map(({ finishId, sizeId }, index) =>
      [
        `${index + 1}. ${getFinish(finishId).name}`,
        `Размер листа: ${formatMirrorSize(getMirrorSize(sizeId))} мм`,
        `Толщина: ${mirrorThickness} мм`,
        '',
      ].join('\r\n'),
    ),
  ].join('\r\n')

  const url = URL.createObjectURL(
    new Blob([contents], { type: 'text/plain;charset=utf-8' }),
  )
  const link = document.createElement('a')
  link.href = url
  link.download = 'aynaglass-specification.txt'

  try {
    document.body.append(link)
    link.click()
  } finally {
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}
