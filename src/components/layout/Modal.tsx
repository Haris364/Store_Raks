import React, { useCallback, useRef } from 'react';
import { X } from 'lucide-react';
import { useDialogA11y } from '../../hooks/useDialogA11y';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: React.ReactNode;
  wide?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  closeLabel,
  children,
  wide = false,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const handleClose = useCallback(() => onClose(), [onClose]);
  useDialogA11y(open, handleClose, dialogRef);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="presentation">
      <div
        className="absolute inset-0 bg-navy/80 backdrop-blur-xs"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        className={`relative max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl ${
          wide ? 'w-full max-w-3xl' : 'w-full max-w-lg'
        }`}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label={closeLabel}
          className="absolute end-3 top-3 z-10 rounded-full bg-navy/80 p-2 text-white hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-safety"
        >
          <X className="h-5 w-5" />
        </button>
        <h3 id="modal-title" className="sr-only">
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
};
