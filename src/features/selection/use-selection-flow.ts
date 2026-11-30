import { useRef, useState } from 'react'
import {
  finishes,
  getSavedMirrorKey,
  mirrorSizes,
  type FinishId,
  type SavedMirror,
  type SizeId,
} from './selection-data'
import {
  downloadMirrorSpecs,
  readSavedMirrors,
  writeSavedMirrors,
} from './selection-storage'

type SelectionScreen = 'product' | 'saved'

export function useSelectionFlow() {
  const [screen, setScreen] = useState<SelectionScreen | null>(null)
  const [finishId, setFinishId] = useState<FinishId>(finishes[0].id)
  const [sizeId, setSizeId] = useState<SizeId>(mirrorSizes[0].id)
  const [saved, setSaved] = useState(readSavedMirrors)
  const [storageUnavailable, setStorageUnavailable] = useState(false)
  const [exportError, setExportError] = useState(false)
  const triggerRef = useRef<HTMLElement | null>(null)

  const currentKey = getSavedMirrorKey({ finishId, sizeId })
  const currentIsSaved = saved.some(
    (mirror) => getSavedMirrorKey(mirror) === currentKey,
  )

  function rememberTrigger(trigger?: HTMLElement) {
    const activeElement = document.activeElement
    triggerRef.current =
      trigger ?? (activeElement instanceof HTMLElement ? activeElement : null)
  }

  function openProduct(id: FinishId, trigger?: HTMLElement) {
    rememberTrigger(trigger)
    setFinishId(id)
    setSizeId(mirrorSizes[0].id)
    setScreen('product')
  }

  function showSaved() {
    setExportError(false)
    setScreen('saved')
  }

  function openSaved(trigger?: HTMLElement) {
    rememberTrigger(trigger)
    showSaved()
  }

  function close() {
    setScreen(null)
  }

  function restoreTriggerFocus() {
    triggerRef.current?.focus({ preventScroll: true })
  }

  function updateSaved(mirrors: SavedMirror[]) {
    setSaved(mirrors)
    setStorageUnavailable(!writeSavedMirrors(mirrors))
  }

  function saveCurrent() {
    if (currentIsSaved) return
    updateSaved([...saved, { finishId, sizeId }])
  }

  function removeSaved(key: string) {
    updateSaved(saved.filter((mirror) => getSavedMirrorKey(mirror) !== key))
  }

  function exportSaved() {
    if (!saved.length) return
    setExportError(false)
    try {
      downloadMirrorSpecs(saved)
    } catch {
      setExportError(true)
    }
  }

  return {
    screen,
    openProduct,
    openSaved,
    showSaved,
    close,
    restoreTriggerFocus,
    finishId,
    setFinishId,
    sizeId,
    setSizeId,
    saved,
    savedCount: saved.length,
    currentIsSaved,
    storageUnavailable,
    exportError,
    saveCurrent,
    removeSaved,
    exportSaved,
  }
}

export type SelectionFlow = ReturnType<typeof useSelectionFlow>
