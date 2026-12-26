"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/lib/content";

type GalleryGridProps = {
  items: GalleryItem[];
};

export function GalleryGrid({ items }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [dialogElement, setDialogElement] = useState<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();
  const isOpen = activeIndex !== null;

  const close = useCallback(() => {
    setActiveIndex(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 0);
  }, []);

  const goTo = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length],
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") goTo(-1);
      if (event.key === "ArrowRight") goTo(1);
      if (event.key !== "Tab" || !dialogElement) return;

      const focusable = dialogElement.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close, goTo, dialogElement]);

  const activeItem = activeIndex === null ? null : items[activeIndex];

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className={`gallery-item is-${item.orientation}`}
            onClick={(event) => {
              lastTriggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
            aria-label={`Ampliar fotografía: ${item.caption}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              quality={75}
              sizes="(max-width: 760px) 60vw, (max-width: 1000px) 38vw, 28vw"
            />
            <span className="gallery-caption">
              {String(index + 1).padStart(2, "0")} / {item.caption}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {isOpen && activeItem && activeIndex !== null && (
          <motion.div
            ref={setDialogElement}
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Galería de fotos: ${activeItem.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={close}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="lightbox-close"
              onClick={(event) => {
                event.stopPropagation();
                close();
              }}
              aria-label="Cerrar galería"
            >
              <X aria-hidden="true" />
            </button>

            <button
              type="button"
              className="lightbox-nav prev"
              onClick={(event) => {
                event.stopPropagation();
                goTo(-1);
              }}
              aria-label="Fotografía anterior"
            >
              <ChevronLeft aria-hidden="true" />
            </button>

            <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
              <div className="lightbox-image">
                <Image
                  key={activeItem.src}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  quality={85}
                  sizes="(max-width: 760px) 96vw, 1100px"
                />
              </div>
              <figcaption className="lightbox-caption">
                {activeItem.caption}
                <span>
                  {" "}
                  · {activeIndex + 1} / {items.length}
                </span>
              </figcaption>
            </figure>

            <button
              type="button"
              className="lightbox-nav next"
              onClick={(event) => {
                event.stopPropagation();
                goTo(1);
              }}
              aria-label="Fotografía siguiente"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
