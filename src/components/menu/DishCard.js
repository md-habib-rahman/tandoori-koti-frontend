"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatPrice } from "../../lib/formatPrice";
import ServingBadge from "../common/ServingBadge";
import DishInfoModal from "../delivery/DishInfoModal";

// One dish from the API. Animation variants come from the parent list so the cards stagger in.
export default function DishCard({ dish, badge = null }) {
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const fi = lang === "fi";

  const [open, setOpen] = useState(false);

  const name = fi ? dish.nameFi || dish.nameEn : dish.nameEn || dish.nameFi;
  const description = fi
    ? dish.preparationFi || dish.preparationEn
    : dish.preparationEn || dish.preparationFi;

  const variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <>
      <motion.li
        variants={variants}
        whileHover={reduce ? undefined : { y: -3 }}
        className="relative flex items-start gap-3 rounded-2xl border border-[#F2A93B]/20 bg-[#1C0D0A]/60 p-3 backdrop-blur-sm transition-colors duration-300 hover:border-[#F2A93B]/50 hover:bg-[#3B1511]/50 sm:gap-3.5 sm:p-3.5"
      >
        {badge && (
          <div className="pointer-events-none absolute top-0 right-4 z-10 -translate-y-1/2">
            {badge}
          </div>
        )}

        {dish.imageUrl ? (
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/25 shadow-sm shadow-black/40">
            <Image
              src={dish.imageUrl}
              alt={name || ""}
              fill
              unoptimized
              sizes="64px"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-[#F2A93B]/25 bg-[#3B1511] font-serif text-base font-bold text-[#F2A93B]"
          >
            TK
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="truncate font-serif text-base leading-snug font-bold text-brand-cream sm:text-lg">
              {name}
            </h4>

            {/* Opens the story, ingredients and serving details */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-label={`${fi ? "Näytä annoksen tarina ja tiedot:" : "Show the story and details of"} ${name}`}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#F2A93B]/40 text-[#F2A93B] transition duration-300 hover:bg-[#F2A93B] hover:text-[#2A1206] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2A93B]"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <span
              aria-hidden="true"
              className="hidden min-w-2 flex-1 border-b border-dotted border-[#F2A93B]/35 sm:block"
            />

            <span className="ml-auto shrink-0 font-serif text-base font-bold text-[#F2A93B] sm:ml-0 sm:text-lg">
              {formatPrice(dish.price, lang)}
            </span>
          </div>

          {description && (
            <p className="mt-1 line-clamp-2 font-sans text-xs leading-relaxed text-[#D9C6A8] sm:text-sm">
              {description}
            </p>
          )}

          {/* "Serves 2 · 6 pcs": renders nothing when the dish has no serving info */}
          <ServingBadge dish={dish} className="mt-1.5" />
        </div>
      </motion.li>

      {open && <DishInfoModal dish={dish} onClose={() => setOpen(false)} />}
    </>
  );
}
