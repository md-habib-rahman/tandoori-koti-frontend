"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

import BuffetSetPanel from "./BuffetSetPanel";
import useBuffetMenu from "./useBuffetMenu";

const TEXT = {
  fi: {
    eyebrow: "Tuoreena joka päivä",
    title: "Viikon lounasbuffet",
    thisWeek: "Tämä viikko",
    nextWeek: "Ensi viikko",
    noMenu:
      "Lounasbuffet-listaa ei ole saatavilla juuri nyt. Tarkista hetken kuluttua uudelleen.",
    error: "Lounaslistan lataaminen epäonnistui.",
    retry: "Yritä uudelleen",
  },
  en: {
    eyebrow: "Fresh every day",
    title: "Weekly Lunch Buffet",
    thisWeek: "This week",
    nextWeek: "Next week",
    noMenu:
      "No buffet menu is available right now. Please check back in a moment.",
    error: "We couldn't load the lunch menu.",
    retry: "Try again",
  },
};

function Skeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-6 pt-4 lg:grid-cols-12"
      aria-hidden="true"
    >
      <div className="animate-pulse rounded-3xl border border-[#F2A93B]/15 bg-linear-to-b from-[#2A1410]/80 to-[#1C0D0A]/80 p-8 lg:col-span-7">
        <div className="mb-6 h-7 w-1/3 rounded-full bg-[#F2A93B]/15" />
        <div className="mb-6 h-px w-full bg-[#F2A93B]/10" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-[#F2A93B]/10" />
          ))}
        </div>
      </div>

      <div className="animate-pulse rounded-3xl border border-[#F2A93B]/15 bg-linear-to-b from-[#2A1410]/80 to-[#1C0D0A]/80 p-8 lg:col-span-5">
        <div className="mb-6 h-7 w-2/5 rounded-full bg-[#F2A93B]/15" />
        <div className="mb-6 h-px w-full bg-[#F2A93B]/10" />
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-[#F2A93B]/10" />
          ))}
        </div>
      </div>
    </div>
  );
}

function Message({ children, action }) {
  return (
    <div className="relative mx-auto my-8 max-w-2xl overflow-hidden rounded-3xl border border-[#F2A93B]/25 bg-linear-to-b from-[#2A1410]/80 to-[#1C0D0A]/80 p-10 text-center shadow-2xl shadow-black/30 backdrop-blur-sm">
      <div
        className="pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#F2A93B]/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative space-y-5">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#F2A93B]/40 bg-[#F2A93B]/10 text-[#F2A93B]">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-serif text-xl leading-snug text-brand-cream">
          {children}
        </p>
        {action}
      </div>
    </div>
  );
}

export default function BuffetWeek() {
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const t = TEXT[lang] || TEXT.fi;

  const {
    meta,
    weekdaySet,
    weekendSpecial,
    dateRanges,
    weekOffset,
    setWeekOffset,
    isSundayToday,
    loading,
    error,
    refetch,
  } = useBuffetMenu();

  const hasWeekday = Boolean(weekdaySet);
  const hasSunday = Boolean(weekendSpecial);
  const hasAnyData = hasWeekday || hasSunday;

  return (
    <section
      id="weekly-menu"
      className="relative w-full scroll-mt-16 overflow-hidden py-20 md:py-28"
      style={{
        backgroundImage:
          "radial-gradient(50% 45% at 90% 10%, rgba(200,50,30,.22), transparent 70%), radial-gradient(45% 45% at 5% 95%, rgba(242,169,59,.12), transparent 70%), linear-gradient(180deg, #1C0D0A, #170A08)",
      }}
    >
      {/* Dot pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20px 20px, #F2A93B 1.5px, transparent 2px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Hairline gold divider at the top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#F2A93B]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-4">
            <span className="flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-[#F2A93B]">
              <span className="h-px w-8 bg-[#F2A93B]/70" aria-hidden="true" />
              {t.eyebrow}
            </span>
            <h2 className="font-serif text-4xl font-bold leading-[1.05] tracking-tight text-brand-cream sm:text-5xl lg:text-6xl">
              {t.title}
            </h2>
          </div>

          {/* This Week / Next Week Switcher */}
          <div
            role="group"
            aria-label="Buffet week selector"
            className="inline-flex self-start rounded-full border border-[#F2A93B]/35 bg-[#160A08]/80 p-1.5 backdrop-blur-sm md:self-auto"
          >
            {[
              { offset: 0, label: t.thisWeek },
              { offset: 1, label: t.nextWeek },
            ].map(({ offset, label }) => {
              const active = weekOffset === offset;
              return (
                <button
                  key={offset}
                  type="button"
                  onClick={() => setWeekOffset(offset)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 font-sans text-xs font-semibold tracking-wide transition-all duration-300 ${
                    active
                      ? "bg-[#F2A93B] text-[#2A1206] shadow-md shadow-[#F2A93B]/25"
                      : "text-[#D9C6A8] hover:text-brand-cream"
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {loading && <Skeleton />}

        {!loading && error && (
          <Message
            action={
              <button
                type="button"
                onClick={refetch}
                className="inline-flex items-center justify-center rounded-full bg-[#F2A93B] px-8 py-3.5 font-sans text-base font-semibold text-[#2A1206] transition duration-300 hover:-translate-y-0.5 hover:bg-[#FFBD57] hover:shadow-lg hover:shadow-[#F2A93B]/30 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2A93B]"
              >
                {t.retry}
              </button>
            }
          >
            {t.error}
          </Message>
        )}

        {!loading && !error && !hasAnyData && <Message>{t.noMenu}</Message>}

        {!loading && !error && hasAnyData && (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {hasWeekday && (
              <div className={hasSunday ? "lg:col-span-7" : "lg:col-span-12"}>
                <BuffetSetPanel
                  set={weekdaySet}
                  variant="weekday"
                  isoWeek={meta?.isoWeek}
                  dateLabel={
                    lang === "fi" ? dateRanges.weekdayFi : dateRanges.weekdayEn
                  }
                  isServedToday={weekOffset === 0 && !isSundayToday}
                  lang={lang}
                />
              </div>
            )}

            {hasSunday && (
              <div className={hasWeekday ? "lg:col-span-5" : "lg:col-span-12"}>
                <BuffetSetPanel
                  set={weekendSpecial}
                  variant="sunday"
                  dateLabel={
                    lang === "fi" ? dateRanges.sundayFi : dateRanges.sundayEn
                  }
                  isServedToday={weekOffset === 0 && isSundayToday}
                  lang={lang}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
