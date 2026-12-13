"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { SHOWCASE_SECTIONS } from "./data/menuShowcase";

export default function useMenuShowcase({ shuffle = false } = {}) {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const applyOrder = useCallback(
    (list) => {
      if (!shuffle || list.length <= 1) return list;
      const copy = [...list];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },
    [shuffle],
  );

  const fetchShowcase = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);

      const baseUrl =
        process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";
      const response = await axios.get(`${baseUrl}/menu/showcase`);

      const items = Array.isArray(response.data?.data)
        ? response.data.data
        : Array.isArray(response.data)
          ? response.data
          : [];

      // Use DB sections if present; fallback to static data if DB is empty
      const resolved = items.length > 0 ? items : SHOWCASE_SECTIONS;
      setSections(applyOrder(resolved));
    } catch (err) {
      console.error(
        "Failed to fetch showcase sections:",
        err?.response?.data || err.message,
      );
      setError(true);
      // Keep storefront resilient on network errors
      setSections(applyOrder(SHOWCASE_SECTIONS));
    } finally {
      setLoading(false);
    }
  }, [applyOrder]);

  useEffect(() => {
    fetchShowcase();
  }, [fetchShowcase]);

  return { sections, loading, error, refetch: fetchShowcase };
}
