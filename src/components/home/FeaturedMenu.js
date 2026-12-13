"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useApi } from "@/hooks/useApi";
import FeaturedMenuPanel from "./FeaturedMenuPanel";
import FeaturedMenuSkeleton from "./FeaturedMenuSkeleton";

const SECTION_COPY = {
  fi: {
    title: "Valikoituja makuja",
    subtitle: "Pieni kurkistus suosituimpiin tandoori- ja curryannoksiimme.",
    viewAll: "Katso koko ruokalista",
    favourite: "Suosikki",
  },
  en: {
    title: "A taste of our menu",
    subtitle:
      "A short preview of our most loved tandoor-fired and slow-simmered dishes.",
    viewAll: "View the full menu",
    favourite: "Favourite",
  },
};

export default function FeaturedMenu() {
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const copy = SECTION_COPY[lang] || SECTION_COPY.fi;
  const fi = lang === "fi";

  const { request, isLoading } = useApi();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    request({ url: "/menu/featured", method: "GET" })
      .then((res) => setCategories(res?.data || []))
      .catch(() => setCategories([]));
  }, [request]);

  const money = (price) => {
    const formatted = Number(price || 0).toFixed(2);
    return fi ? `${formatted.replace(".", ",")} €` : `€${formatted}`;
  };

  return (
    <section
      className="relative w-full overflow-hidden border-t border-[#F2A93B]/15 py-24 md:py-32"
      style={{
        backgroundImage:
          "radial-gradient(50% 45% at 8% 85%, rgba(200,50,30,.24), transparent 70%), radial-gradient(45% 45% at 95% 10%, rgba(242,169,59,.12), transparent 70%), linear-gradient(180deg, #170A08, #1C0D0A)",
      }}
    >
      <style>{`
        @keyframes fmShine { from { transform: translateX(-150%) skewX(-20deg); } to { transform: translateX(450%) skewX(-20deg); } }
        .fm-btn:hover .fm-shine { animation: fmShine .9s ease; }
        @media (prefers-reduced-motion: reduce) { .fm-btn:hover .fm-shine { animation: none !important; } }
      `}</style>

      {/* Dot pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20px 20px, #F2A93B 1.5px, transparent 2px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating plate on the left edge */}
      <motion.div
        aria-hidden="true"
        animate={
          reduce ? undefined : { y: [-10, 10, -10], rotate: [-2, 2, -2] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 -left-24 hidden h-64 w-64 2xl:block"
      >
        <div
          className="absolute -inset-10 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(242,169,59,.4), rgba(200,50,30,.2) 45%, transparent 70%)",
          }}
        />
        <div className="absolute -inset-3 rounded-full border-2 border-dashed border-[#F2A93B]/35" />
        <div className="relative h-full w-full overflow-hidden rounded-full border-[6px] border-white/30 shadow-2xl shadow-black/60">
          <Image
            src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80"
            alt=""
            fill
            unoptimized
            sizes="256px"
            className="object-cover"
          />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl space-y-4 text-center"
        >
          <h2 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-brand-cream sm:text-5xl lg:text-6xl">
            {copy.title}
          </h2>
          <p className="font-sans text-lg leading-relaxed text-[#D9C6A8]">
            {copy.subtitle}
          </p>

          <div
            className="flex items-center justify-center gap-3 pt-2"
            aria-hidden="true"
          >
            <span className="h-px w-12 bg-[#F2A93B]/40" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#F2A93B]" />
            <span className="h-px w-12 bg-[#F2A93B]/40" />
          </div>
        </motion.div>

        {/* Two menu panels */}
        {isLoading ? (
          <FeaturedMenuSkeleton />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {categories.map((category) => (
              <FeaturedMenuPanel
                key={category.id || category.slug}
                category={category}
                lang={lang}
                favouriteLabel={copy.favourite}
                formatMoney={money}
              />
            ))}
          </div>
        )}

        {/* View all */}
        <motion.div
          initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.2 }}
          className="text-center"
        >
          <Link
            href="/menu"
            className="fm-btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F2A93B] px-8 py-3.5 font-sans text-base font-semibold text-[#2A1206] transition duration-300 hover:-translate-y-0.5 hover:bg-[#FFBD57] hover:shadow-lg hover:shadow-[#F2A93B]/30 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2A93B]"
          >
            <span
              aria-hidden="true"
              className="fm-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 -translate-x-[150%] bg-white/40"
            />
            <span className="relative">{copy.viewAll}</span>
            <ArrowUpRight className="relative h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
