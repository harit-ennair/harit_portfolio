"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
  const strip = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [direction, setDirection] = useState(0);
  const reduceMotion = useReducedMotion();

  // Keep the current thumbnail in the middle of the strip.
  useEffect(() => {
    if (!isOpen || !strip.current) return;
    const current = strip.current.children[selected] as HTMLElement;
    const offset = current.getBoundingClientRect().left - strip.current.getBoundingClientRect().left;
    strip.current.scrollBy({ left: offset - (strip.current.clientWidth - current.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
  }, [isOpen, selected, reduceMotion]);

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

  function showPhoto(index: number) {
    setDirection(index > selected ? 1 : -1);
    setSelected(index);
  }

  function changePhoto(dir: number) {
    if (!photos?.length) return;
    setDirection(dir);
    setSelected(index => (index + dir + photos.length) % photos.length);
  }

  const firstPhoto = photos.findIndex((photo) => !photo.video);
  const photoCount = photos.filter((photo) => !photo.video).length;
  const current = photos[selected];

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
      <noscript><details><summary>{fill(gallery.browse, { count: photoCount })}</summary>{photos.map(photo => <p key={photo.src}><a href={photo.video?.src ?? photo.src}>{photo.alt}</a></p>)}</details></noscript>
      <div className="education-gallery-grid">
        {photos.slice(0, 3).map((photo, index) => (
          <motion.button
            className={photo.video ? "education-thumb is-video" : "education-thumb"}
            type="button"
            key={photo.src}
            aria-label={photo.video ? `${gallery.watch}: ${photo.alt}` : fill(gallery.view, { number: index - firstPhoto + 1, alt: photo.alt })}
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
            {photo.video && <span className="education-play"><Play aria-hidden="true" />{gallery.watch}<small>{photo.video.length}</small></span>}
          </motion.button>
        ))}
      </div>

      <motion.button
        className="education-gallery-link"
        type="button"
        onClick={(event) => openPhoto(firstPhoto, event.currentTarget)}
        whileHover={reduceMotion ? undefined : { x: 4 * forward }}
        transition={{ duration: duration.buttonHover }}
      >
        {fill(gallery.all, { count: photoCount })}{" "}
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
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          // Inside the video, the arrow keys move through the video.
          if (event.target instanceof HTMLVideoElement || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          changePhoto(event.key === "ArrowLeft" ? -forward : forward);
        }}
      >
        {isOpen && current && (
          <motion.div
            className={`education-lightbox-content${current.video ? " has-video" : ""}`}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: duration.modal, ease: ease.out }}
          >
            <div className="education-lightbox-bar">
              <span>{title}</span>
              <span className="education-lightbox-count" dir="ltr">{selected + 1} / {photos.length}</span>
              <button type="button" className="education-lightbox-close" onClick={() => dialog.current?.close()} aria-label={gallery.close}>
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div
              className="education-lightbox-image"
              onTouchStart={(event) => { touchStart.current = event.target instanceof HTMLVideoElement || event.touches.length > 1 ? null : event.touches[0].clientX; }}
              onTouchEnd={(event) => {
                if (touchStart.current === null) return;
                const distance = event.changedTouches[0].clientX - touchStart.current;
                touchStart.current = null;
                if (Math.abs(distance) > 45) changePhoto(distance < 0 ? forward : -forward);
              }}
            >
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={selected}
                  custom={direction}
                  variants={reduceMotion ? undefined : slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2, ease: ease.out }}
                  style={{ position: "absolute", inset: 0 }}
                >
                  {current.video ? (
                    <video controls autoPlay playsInline poster={current.src} src={current.video.src} aria-label={current.alt} />
                  ) : (
                    <Image src={getAssetPath(current.src)} alt={current.alt} fill sizes="(max-width: 760px) 100vw, 1200px" loading="eager" style={{ objectFit: "contain" }} />
                  )}
                </motion.div>
              </AnimatePresence>
              <button type="button" className="education-lightbox-arrow previous" onClick={() => changePhoto(-1)} aria-label={gallery.previous}>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="education-lightbox-arrow next" onClick={() => changePhoto(1)} aria-label={gallery.next}>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>

            <p className="education-lightbox-caption" aria-live="polite">{current.alt}</p>

            <div className="education-lightbox-strip" ref={strip}>
              {photos.map((photo, index) => (
                <button key={photo.src} type="button" aria-current={index === selected ? "true" : undefined} aria-label={photo.video ? gallery.watch : fill(gallery.view, { number: index - firstPhoto + 1, alt: photo.alt })} onClick={() => showPhoto(index)}>
                  <Image src={photo.thumb} alt="" width={200} height={140} />
                  {photo.video && <Play size={18} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </dialog>
    </div>
  );
}
