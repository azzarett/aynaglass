import { useEffect, useId, useRef } from 'react'
import { Button } from '../../common/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '../../common/components/ui/dialog'
import { MirrorDiagram } from './mirror-diagram'
import {
  finishes,
  formatMirrorSize,
  getFinish,
  getMirrorSize,
  getSavedMirrorKey,
  mirrorSizes,
  mirrorThickness,
} from './selection-data'
import styles from './selection-dialogs.module.css'
import type { SelectionFlow } from './use-selection-flow'

type SelectionDialogsProps = {
  readonly flow: SelectionFlow
}

export function SelectionDialogs({ flow }: SelectionDialogsProps) {
  const { screen } = flow
  const contentRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const optionGroupId = useId()
  const finish = getFinish(flow.finishId)
  const size = getMirrorSize(flow.sizeId)

  useEffect(() => {
    if (!screen) return
    if (contentRef.current) contentRef.current.scrollTop = 0
    titleRef.current?.focus({ preventScroll: true })
  }, [screen])

  return (
    <Dialog
      open={screen !== null}
      onOpenChange={(open) => {
        if (!open) flow.close()
      }}
    >
      <DialogContent
        className={`${styles.dialog}${screen === 'saved' ? ` ${styles.savedDialog}` : ''}`}
        overlayClassName={styles.overlay}
        ref={contentRef}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          titleRef.current?.focus({ preventScroll: true })
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          flow.restoreTriggerFocus()
        }}
      >
        <div className={styles.closeRail}>
          <DialogClose aria-label="Закрыть" className={styles.close}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </DialogClose>
        </div>
        {screen === 'product' && (
          <div className={styles.product}>
            <div className={styles.productHeading}>
              <DialogTitle
                className={styles.title}
                ref={titleRef}
                tabIndex={-1}
              >
                {finish.name}
              </DialogTitle>
              <DialogDescription className={styles.description}>
                {finish.description}
              </DialogDescription>
            </div>

            <img
              className={styles.productPhoto}
              src={finish.image}
              alt={`Зеркало · ${finish.name}`}
            />

            <div className={styles.controls}>
              <fieldset className={styles.options}>
                <legend>Оттенок</legend>
                <div className={styles.finishes}>
                  {finishes.map((option) => (
                    <label className={styles.option} key={option.id}>
                      <input
                        checked={finish.id === option.id}
                        className={styles.optionInput}
                        name={`${optionGroupId}-finish`}
                        onChange={() => flow.setFinishId(option.id)}
                        type="radio"
                        value={option.id}
                      />
                      <span
                        className={styles.swatch}
                        data-finish={option.id}
                        aria-hidden="true"
                      />
                      {option.name}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className={styles.options}>
                <legend>Размер листа, мм</legend>
                <div className={styles.sizes}>
                  {mirrorSizes.map((option) => (
                    <label className={styles.option} key={option.id}>
                      <input
                        checked={size.id === option.id}
                        className={styles.optionInput}
                        name={`${optionGroupId}-size`}
                        onChange={() => flow.setSizeId(option.id)}
                        type="radio"
                        value={option.id}
                      />
                      {formatMirrorSize(option)}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className={styles.productDiagram}>
              <MirrorDiagram size={size} finishId={finish.id} />
            </div>

            <div className={styles.productActions}>
              <p className={styles.thickness}>
                Толщина <strong>{mirrorThickness} мм</strong>
              </p>
              <Button
                aria-disabled={flow.currentIsSaved}
                className={styles.primaryButton}
                onClick={flow.saveCurrent}
                type="button"
              >
                {flow.currentIsSaved ? 'В подборке' : 'Добавить в подборку'}
              </Button>
              {flow.savedCount > 0 && (
                <button
                  className={styles.textButton}
                  onClick={flow.showSaved}
                  type="button"
                >
                  Открыть подборку ({flow.savedCount})
                </button>
              )}
              {flow.storageUnavailable && (
                <p className={styles.message} role="status">
                  Подборка доступна до перезагрузки страницы.
                </p>
              )}
            </div>
          </div>
        )}

        {screen === 'saved' && (
          <div className={styles.saved}>
            <DialogTitle className={styles.title} ref={titleRef} tabIndex={-1}>
              Моя подборка
            </DialogTitle>
            <DialogDescription
              className={styles.description}
              aria-live="polite"
            >
              {flow.savedCount
                ? `Сохранённых вариантов: ${flow.savedCount}`
                : 'Здесь появятся варианты, которые вы добавите из каталога.'}
            </DialogDescription>

            {flow.savedCount > 0 ? (
              <>
                <ul className={styles.savedList}>
                  {flow.saved.map((mirror) => {
                    const itemFinish = getFinish(mirror.finishId)
                    const itemSize = formatMirrorSize(
                      getMirrorSize(mirror.sizeId),
                    )
                    const key = getSavedMirrorKey(mirror)

                    return (
                      <li className={styles.savedItem} key={key}>
                        <img src={itemFinish.image} alt="" />
                        <div>
                          <strong>{itemFinish.name}</strong>
                          <span>
                            {itemSize} мм · {mirrorThickness} мм
                          </span>
                        </div>
                        <button
                          aria-label={`Удалить: ${itemFinish.name}, ${itemSize} мм`}
                          className={styles.removeButton}
                          onClick={(event) => {
                            const row = event.currentTarget.closest('li')
                            const adjacent =
                              row?.nextElementSibling ??
                              row?.previousElementSibling
                            const nextControl =
                              adjacent?.querySelector('button') ??
                              titleRef.current
                            nextControl?.focus()
                            flow.removeSaved(key)
                          }}
                          type="button"
                        >
                          Удалить
                        </button>
                      </li>
                    )
                  })}
                </ul>
                <Button
                  className={styles.primaryButton}
                  onClick={flow.exportSaved}
                  type="button"
                >
                  Скачать спецификацию
                </Button>
              </>
            ) : (
              <DialogClose asChild>
                <Button className={styles.primaryButton} type="button">
                  Закрыть подборку
                </Button>
              </DialogClose>
            )}

            {flow.storageUnavailable && (
              <p className={styles.message} role="status">
                Изменения сохранятся до перезагрузки страницы.
              </p>
            )}
            {flow.exportError && (
              <p className={styles.message} role="alert">
                Не удалось скачать файл. Попробуйте ещё раз.
              </p>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
