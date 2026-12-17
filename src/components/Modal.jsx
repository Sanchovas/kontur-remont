import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "../lib/utils";

const SIZES = {
  md: "sm:max-w-lg",
  lg: "sm:max-w-2xl",
  xl: "sm:max-w-5xl",
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Базовая модалка: портал в body, закрытие по Esc и клику по фону,
 * блокировка скролла страницы, возврат фокуса и простой focus-trap.
 */
export default function Modal({ open, onClose, children, labelledBy, size = "md", panelClassName, hideClose }) {
  const panelRef = useRef(null);
  const lastFocused = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    lastFocused.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const nodes = Array.from(panelRef.current.querySelectorAll(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null || node === document.activeElement
      );
      if (!nodes.length) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);

    const focusTimer = window.setTimeout(() => {
      const target =
        panelRef.current?.querySelector("[data-autofocus]") ?? panelRef.current?.querySelector(FOCUSABLE) ?? panelRef.current;
      target?.focus?.({ preventScroll: true });
    }, 80);

    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      if (lastFocused.current instanceof HTMLElement) lastFocused.current.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div
        className="absolute inset-0 animate-overlay bg-ink/60 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={cn(
          "no-scrollbar relative flex max-h-[94dvh] w-full animate-panel flex-col overflow-y-auto rounded-t-3xl border border-line bg-card shadow-lift outline-none sm:rounded-3xl",
          "max-w-none",
          SIZES[size],
          panelClassName
        )}
      >
        {!hideClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-line bg-card/95 text-muted backdrop-blur transition-colors hover:border-ink/20 hover:text-ink focus-visible:ring-4 focus-visible:ring-accent/20"
          >
            <X className="h-[18px] w-[18px]" />
          </button>
        ) : null}
        {children}
      </div>
    </div>,
    document.body
  );
}
