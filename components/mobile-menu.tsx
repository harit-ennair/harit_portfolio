"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useContent } from "@/components/content-provider";
import { duration, ease } from "@/lib/animations";
import { languages } from "@/lib/i18n";

export function MobileMenu() {
  const { locale, ui, navigation } = useContent();
  const slideFrom = languages[locale].dir === "rtl" ? 12 : -12;
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  return (
    <div className="mobile-menu">
      <motion.button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-label={open ? ui.nav.close : ui.nav.open}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(!open)}
        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={reduceMotion ? false : { rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={reduceMotion ? undefined : { rotate: 90, opacity: 0 }}
              transition={{ duration: duration.fast }}
            >
              <X size={23} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={reduceMotion ? false : { rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={reduceMotion ? undefined : { rotate: -90, opacity: 0 }}
              transition={{ duration: duration.fast }}
            >
              <Menu size={23} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label={ui.nav.mobile}
            initial={reduceMotion ? false : { opacity: 0, y: -12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12, filter: "blur(4px)" }}
            transition={{ duration: 0.22, ease: ease.out }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setOpen(false);
                toggleRef.current?.focus();
              }
            }}
          >
            {navigation.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                initial={reduceMotion ? false : { opacity: 0, x: slideFrom }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.2,
                  delay: reduceMotion ? 0 : index * 0.04,
                  ease: ease.out,
                }}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
