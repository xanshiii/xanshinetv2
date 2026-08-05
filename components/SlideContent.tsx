"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ContentSlide } from "@/lib/content";

interface SlideContentProps {
  slide: ContentSlide;
}

export default function SlideContent({ slide }: SlideContentProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slide.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto flex w-full max-w-[300px] flex-col items-center gap-4 px-1 text-center"
      >
        {slide.title && (
          <h2 className="text-lg font-semibold tracking-tight text-white/90 sm:text-xl">
            {slide.title}
          </h2>
        )}

        <div className="space-y-3 text-[15px] leading-relaxed text-white/75 sm:text-base sm:leading-7">
          {slide.paragraphs.length > 0 ? (
            slide.paragraphs.map((paragraph, index) => (
              <p key={`paragraph-${index}`}>{paragraph}</p>
            ))
          ) : (
            <p className="text-white/30">—</p>
          )}
        </div>

        {slide.quote && (
          <motion.blockquote
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-left text-[13px] italic leading-relaxed text-white/55 sm:text-sm"
          >
            <span
              aria-hidden
              className="absolute -left-px top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-white/30 via-white/10 to-transparent"
            />
            &ldquo;{slide.quote}&rdquo;
          </motion.blockquote>
        )}

        {slide.bullets && slide.bullets.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: "easeOut" }}
            className="w-full space-y-1.5 text-left text-[13px] text-white/60 sm:text-sm"
          >
            {slide.bullets.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden
                  className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-white/35"
                />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        )}

        {slide.links && slide.links.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-2 pt-1"
          >
            {slide.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/60 transition-colors hover:border-white/20 hover:bg-white/[0.09] hover:text-white/85"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
