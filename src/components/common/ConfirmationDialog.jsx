import Modal from './Modal.jsx'
import SecondaryButton from './SecondaryButton.jsx'
import { cn } from '../../utils/helpers.js'

/**
 * ConfirmationDialog — asks "are you sure?" before a destructive action.
 * Composition: it reuses <Modal> and only adds the message + two buttons.
 */
export default function ConfirmationDialog({
  open,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal open={open} onClose={onCancel} title={title} size="sm">
      <p className="text-[15px] leading-relaxed text-muted">{message}</p>
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <SecondaryButton size="sm" onClick={onCancel}>
          {cancelLabel}
        </SecondaryButton>
        <button
          type="button"
          onClick={onConfirm}
          className={cn(
            'inline-flex h-10 items-center justify-center px-4 font-display text-[14px] font-bold uppercase tracking-[0.06em] transition-colors duration-200 active:scale-[0.97]',
            danger ? 'bg-error text-white hover:bg-[#dc2626]' : 'bg-lime text-ink hover:bg-lime-hover',
          )}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
