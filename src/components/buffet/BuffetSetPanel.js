"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Sparkles } from "lucide-react";
import DishCard from "@/components/menu/DishCard"; // Adjust path if your DishCard lives in a different folder

const PANEL_TEXT = {
  fi: {
    monSatTag: "Maanantai – Lauantai",
    sundayTag: "Vain sunnuntaisin",
    servedToday: "Tarjolla tänään",
    emptyWeekday: "Tämän viikon lounaslistaa päivitetään parhaillaan.",
    emptySunday: "Sunnuntain erikoisbuffetin lista päivitetään pian.",
    dishesCount: (n) => `${n} ruokalajia`,
  },
  en: {
    monSatTag: "Monday – Saturday",
    sundayTag: "Sunday Only",
    servedToday: "Served Today",
    emptyWeekday: "This week's lunch buffet dishes are being updated.",
    emptySunday: "Sunday's special buffet menu is being updated.",
    dishesCount: (n) => `${n} dishes`,
  },
};

export default function BuffetSetPanel({
  set,
  variant = "weekday", // "weekday" | "sunday"
  dateLabel,
  isoWeek,
  isServedToday = false,
  lang = "fi",
}) {
  const reduce = useReducedMotion();
  const t = PANEL_TEXT[lang] || PANEL_TEXT.fi;
  const isSunday = variant === "sunday";

  const title =
    lang === "fi"
      ? set?.nameFi || set?.nameEn
      : set?.nameEn || set?.nameFi;

  const dishes = set?.dishes || [];

  const listVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.06,
      },
    },
  };

  return (
    <motion.article
      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col overflow-hidden rounded-3xl border p-6 sm:p-8 backdrop-blur-sm transition-shadow ${
        isSunday
          ? "border-[#F2A93B]/45 bg-linear-to-b from-[#331711]/95 to-[#1E0E0B]/95 shadow-2xl shadow-[#F2A93B]/10"
          : "border-[#F2A93B]/25 bg-linear-to-b from-[#2A1410]/90 to-[#1C0D0A]/90 shadow-2xl shadow-black/35"
      }`}
    >
      {/* Ambient top-right glow for Sunday Special */}
      {isSunday && (
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#F2A93B]/15 blur-3xl"
          aria-hidden="true"
        />
      )}

      {/* Top Meta Row */}
      <div className="relative flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F2A93B]/15 pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-sans text-xs font-semibold tracking-wide ${
              isSunday
                ? "bg-[#F2A93B] text-[#2A1206]"
                : "border border-[#F2A93B]/35 bg-[#F2A93B]/10 text-[#F2A93B]"
            }`}
          >
            {isSunday ? (
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {isSunday ? t.sundayTag : t.monSatTag}
          </span>

          {!isSunday && isoWeek && (
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-sans text-xs font-medium text-[#D9C6A8]">
              {lang === "fi" ? `Vko ${isoWeek}` : `Week ${isoWeek}`}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isServedToday && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-sans text-xs font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t.servedToday}
            </span>
          )}

          {dateLabel && (
            <span className="font-sans text-xs font-medium text-[#D9C6A8]/85">
              {dateLabel}
            </span>
          )}
        </div>
      </div>

      {/* Set Title & Dish Count */}
      <div className="relative mt-5 mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-2xl font-bold tracking-tight text-brand-cream sm:text-3xl">
          {title ||
            (isSunday
              ? lang === "fi"
                ? "Sunnuntain erikoisbuffet"
                : "Sunday Special Buffet"
              : lang === "fi"
                ? "Viikon lounassetti"
                : "Weekly Lunch Set")}
        </h3>

        {dishes.length > 0 && (
          <span className="font-sans text-xs font-medium text-[#F2A93B]/90">
            {t.dishesCount(dishes.length)}
          </span>
        )}
      </div>

      {/* Shared DishCard List */}
      {dishes.length === 0 ? (
        <div className="my-auto rounded-2xl border border-dashed border-[#F2A93B]/20 bg-black/20 p-8 text-center">
          <p className="font-sans text-sm text-[#D9C6A8]/80">
            {isSunday ? t.emptySunday : t.emptyWeekday}
          </p>
        </div>
      ) : (
        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="relative grid grid-cols-1 gap-4"
        >
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </motion.ul>
      )}
    </motion.article>
  );
}