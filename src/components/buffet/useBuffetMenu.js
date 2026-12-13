"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useApi } from "@/hooks/useApi";

function isHelsinkiSunday(date = new Date()) {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Helsinki",
    weekday: "short",
  }).format(date);
  return weekday === "Sun";
}

function formatShortDate(isoString, lang = "fi") {
  if (!isoString) return "";
  const date = new Date(isoString);
  const locale = lang === "fi" ? "fi-FI" : "en-GB";
  return new Intl.DateTimeFormat(locale, {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
  }).format(date);
}

export default function useBuffetMenu() {
  const { request, isLoading: loading, error } = useApi();

  const [weekOffset, setWeekOffset] = useState(0);
  const [meta, setMeta] = useState(null);
  const [weekdaySet, setWeekdaySet] = useState(null);
  const [weekendSpecial, setWeekendSpecial] = useState(null);

  const isSundayToday = useMemo(() => isHelsinkiSunday(), []);

  const fetchCurrentBuffet = useCallback(async () => {
    try {
      const res = await request({
        method: "GET",
        url: "/menu/buffet-sets/current",
        params: { weekOffset },
      });

      setMeta(res?.meta || null);
      setWeekdaySet(res?.data?.weekdaySet || null);
      setWeekendSpecial(res?.data?.weekendSpecial || null);
    } catch {
      // Error state is populated automatically by useApi
    }
  }, [request, weekOffset]);

  useEffect(() => {
    fetchCurrentBuffet();
  }, [fetchCurrentBuffet]);

  const dateRanges = useMemo(() => {
    if (!meta)
      return { weekdayFi: "", weekdayEn: "", sundayFi: "", sundayEn: "" };

    const monFi = formatShortDate(meta.weekStartMonday, "fi");
    const satFi = formatShortDate(meta.weekEndSaturday, "fi");
    const sunFi = formatShortDate(meta.sundayDate, "fi");

    const monEn = formatShortDate(meta.weekStartMonday, "en");
    const satEn = formatShortDate(meta.weekEndSaturday, "en");
    const sunEn = formatShortDate(meta.sundayDate, "en");

    return {
      weekdayFi: `Ma ${monFi} – La ${satFi}`,
      weekdayEn: `Mon ${monEn} – Sat ${satEn}`,
      sundayFi: `Su ${sunFi}`,
      sundayEn: `Sun ${sunEn}`,
    };
  }, [meta]);

  return {
    meta,
    weekdaySet,
    weekendSpecial,
    dateRanges,
    weekOffset,
    setWeekOffset,
    isSundayToday,
    loading,
    error,
    refetch: fetchCurrentBuffet,
  };
}
