import { useEffect } from "react";
import { useFocusTrap } from "../hooks/use-focus-trap";
import { createPortal } from "react-dom";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
}: ModalProps) {
  const { containerRef } = useFocusTrap({ isOpen, onClose });

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-black/80"
      onClick={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
        ref={containerRef}
        onClick={(e) => e.stopPropagation()}
        className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-xl translate-x-[-50%] translate-y-[-50%] gap-4 border bg-white p-6 shadow-lg duration-200 sm:rounded-lg"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-7"
        >
          <img
            src={"/images/icon-remove-item.svg"}
            alt="close"
            className="size-6 border border-gray-300 rounded-full p-1"
          />
          <span className="sr-only">Close</span>
        </button>
        {title && <h1 id="modal-title">{title}</h1>}
        {children}
      </div>
    </div>,
    document.body
  );
}
