"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import DishCard from "@/components/menu/DishCard"; // Adjust path if DishCard lives in a different folder

function mapFeaturedItemToDish(item, category) {
  return {
    id: item.id,
    nameEn: typeof item.name === "string" ? item.name : item.name?.en || "",
    nameFi: typeof item.name === "string" ? item.name : item.name?.fi || "",
    preparationEn:
      typeof item.desc === "string" ? item.desc : item.desc?.en || "",
    preparationFi:
      typeof item.desc === "string" ? item.desc : item.desc?.fi || "",
    categoryEn:
      typeof category.name === "string"
        ? category.name
        : category.name?.en || "",
    categoryFi:
      typeof category.name === "string"
        ? category.name
        : category.name?.fi || "",
    price: item.price,
    imageUrl: item.imageUrl || "",
    storyEn: item.storyEn || null,
    storyFi: item.storyFi || null,
    servings: item.servings ?? null,
    portionLabelEn: item.portionLabelEn || null,
    portionLabelFi: item.portionLabelFi || null,
  };
}



export default function FeaturedMenuPanel({ category, lang, favouriteLabel }) {
  const reduce = useReducedMotion();
  const pick = (obj) =>
    typeof obj === "string" ? obj : obj?.[lang] || obj?.fi || obj?.en || "";

  const columnVariants = {
    hidden: { opacity: reduce ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.08,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const headingVariants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      variants={columnVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="rounded-3xl border border-[#F2A93B]/20 bg-[#1C0D0A]/60 p-4 backdrop-blur-sm sm:p-6"
    >
      <motion.h3
        variants={headingVariants}
        className="mb-5 border-b border-dashed border-[#F2A93B]/30 px-2 pb-4 font-serif text-2xl font-bold text-[#F2A93B] sm:text-3xl"
      >
        {pick(category.name)}
      </motion.h3>

      <ul className="space-y-3.5">
        {(category.items || []).map((item) => {
          const dish = mapFeaturedItemToDish(item, category);
          const favouriteBadge = item.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#F2A93B]/50 bg-[#3B1511]/80 px-2.5 py-0.5 font-sans text-xs font-semibold text-[#F2A93B]">
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
              {favouriteLabel}
            </span>
          ) : null;

          return (
            <DishCard
              key={item.id || dish.nameEn || dish.nameFi}
              dish={dish}
              badge={favouriteBadge}
            />
          );
        })}
      </ul>
    </motion.div>
  );
}
