"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useContent } from "@/components/content-provider";
import type { EducationPhoto } from "@/data/education-photos";
import { getAssetPath } from "@/lib/assets";
import { duration, ease } from "@/lib/animations";
import { fill, languages } from "@/lib/i18n";

export function EducationGallery({
  title,
  photos,
}: {
  title: string;
  photos?: EducationPhoto[];
}) {
  const { locale, ui: { gallery } } = useContent();
  // "Next" is on the left in Arabic, so the slides and arrow keys turn around.
  const forward = languages[locale].dir === "rtl" ? -1 : 1;
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [direction, setDirection] = useState(0);
  const reduceMotion = useReducedMotion();

  if (!photos || photos.length === 0) {
    return null;
  }

  function openPhoto(index: number, button: HTMLButtonElement) {
    opener.current = button;
    setSelected(index);
    setDirection(0);
    setIsOpen(true);
    dialog.current?.showModal();
  }

  function changePhoto(dir: number) {
    if (!photos?.length) return;
    setDirection(dir);
    setSelected(index => (index + dir + photos.length) % photos.length);
  }

  const slideVariants = {
    enter: (dir: number) => ({
      x: (dir > 0 ? 60 : -60) * forward,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: (dir > 0 ? -60 : 60) * forward,
      opacity: 0,
    }),
  };

  return (
    <div
      className="education-gallery"
      role="group"
      aria-label={fill(gallery.group, { title })}
    >
      <noscript><details><summary>{fill(gallery.browse, { count: photos.length })}</summary>{photos.map(photo => <p key={photo.src}><a href={photo.src}>{photo.alt}</a></p>)}</details></noscript>
      <div className="education-gallery-grid">
        {photos.slice(0, 3).map((photo, index) => (
          <motion.button
            className="education-thumb"
            type="button"
            key={photo.src}
            aria-label={fill(gallery.view, { number: index + 1, alt: photo.alt })}
            onClick={(event) => openPhoto(index, event.currentTarget)}
            whileHover={reduceMotion ? undefined : { scale: 1.03 }}
            transition={{ duration: duration.buttonHover }}
          >
            <Image
              src={getAssetPath(photo.src)}
              alt=""
              fill
              sizes="(max-width: 760px) 28vw, (max-width: 1050px) 25vw, 12vw"
            />
          </motion.button>
        ))}
      </div>

      <motion.button
        className="education-gallery-link"
        type="button"
        onClick={(event) => openPhoto(0, event.currentTarget)}
        whileHover={reduceMotion ? undefined : { x: 4 * forward }}
        transition={{ duration: duration.buttonHover }}
      >
        {fill(gallery.all, { count: photos.length })}{" "}
        <ArrowRight size={15} aria-hidden="true" />
      </motion.button>

      <dialog
        ref={dialog}
        className="education-lightbox"
        aria-label={fill(gallery.photos, { title })}
        onClose={() => {
          setIsOpen(false);
          opener.current?.focus();
        }}
        onKeyDown={(event) => {
          if (
            event.key === "ArrowLeft" ||
            event.key === "ArrowRight"
          ) {
            event.preventDefault();
            changePhoto(event.key === "ArrowLeft" ? -forward : forward);
          }
        }}
      >
        {isOpen && photos[selected] && (
          <motion.div
            className="education-lightbox-content"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: duration.modal,
              ease: ease.out,
            }}
          >
            <div className="education-lightbox-bar">
              <span>{title}</span>
              <button
                type="button"
                className="education-lightbox-close"
                onClick={() => dialog.current?.close()}
                aria-label={gallery.close}
                autoFocus
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="education-lightbox-image">
              <AnimatePresence
                mode="wait"
                custom={direction}
                initial={false}
              >
                <motion.div
                  key={selected}
                  custom={direction}
                  variants={reduceMotion ? undefined : slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: 0.25,
                    ease: ease.out,
                  }}
                  style={{
                    position: "absolute",
                    inset: 0,
                  }}
                >
                  <Image
                    src={getAssetPath(photos[selected].src)}
                    alt={photos[selected].alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 1100px"
                    loading="eager"
                    style={{ objectFit: "contain" }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="education-lightbox-footer">
              <p aria-live="polite" aria-atomic="true">
                {photos[selected].alt}{" "}
                <span>
                  ({selected + 1} / {photos.length})
                </span>
              </p>
              <div className="education-lightbox-controls">
                <motion.button
                  type="button"
                  onClick={() => changePhoto(-1)}
                  aria-label={gallery.previous}
                  whileHover={reduceMotion ? undefined : { scale: 1.08 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                >
                  <ArrowLeft size={20} aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => changePhoto(1)}
                  aria-label={gallery.next}
                  whileHover={reduceMotion ? undefined : { scale: 1.08 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </dialog>
    </div>
  );
}
