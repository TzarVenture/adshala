"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { setLeadPopupOpen } from "./leadState";
import "./lead-popup.css";
import "@/styles/popup-motion.css";

interface LeadPopupShellProps {
  onClose: () => void;
  image: { src: string; alt: string; width: number; height: number };
  /** id of the heading inside children, for aria-labelledby */
  titleId: string;
  children: ReactNode;
}

/** Modal frame shared by the brochure and auto enquiry popups: image left, content right. */
export default function LeadPopupShell({ onClose, image, titleId, children }: LeadPopupShellProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setLeadPopupOpen(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lastFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector<HTMLElement>("input, select, button")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      // defaultPrevented: the course dropdown already used this Escape to close its list
      if (e.key === "Escape" && !e.defaultPrevented) onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      setLeadPopupOpen(false);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      lastFocused?.focus?.({ preventScroll: true });
    };
  }, []);

  // Rendered at page level so no section stacking context (z-index) can cover it.
  if (typeof document === "undefined") return null;
  return createPortal(
    <div className="lead-popup__overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className="lead-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="lead-popup__close" onClick={onClose} aria-label="Close">
          <i className="fas fa-times" aria-hidden="true"></i>
        </button>
        <div className="lead-popup__media">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 767px) 100vw, 440px"
          />
        </div>
        <div className="lead-popup__body">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
