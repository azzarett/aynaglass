import * as DialogPrimitive from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'

export const Dialog = DialogPrimitive.Root
export const DialogClose = DialogPrimitive.Close
export const DialogDescription = DialogPrimitive.Description
export const DialogTitle = DialogPrimitive.Title
export const DialogTrigger = DialogPrimitive.Trigger

type DialogContentProps = ComponentProps<typeof DialogPrimitive.Content> & {
  readonly overlayClassName?: string
}

export function DialogContent({
  overlayClassName,
  ...props
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={overlayClassName} />
      <DialogPrimitive.Content {...props} />
    </DialogPrimitive.Portal>
  )
}
