"use client";

import { useEffect, useContext } from "react";
import { IXStoreContext } from "@/components/providers/ix-store-provider";
import { sessionInit } from "@/lib/api";

export function useSessionInit() {
  const store = useContext(IXStoreContext);

  useEffect(() => {
    if (!store) return;

    const state = store.getState();
    // Don't re-fetch if already loaded
    if (state.profile && state.elements) return;

    let cancelled = false;

    async function init() {
      store!.getState().setLoading(true);
      try {
        const response = await sessionInit(1);
        if (!cancelled) {
          store!.getState().setSession(response.data.profile, response.data.elements);
        }
      } catch (err) {
        if (!cancelled) {
          store!.getState().setError(err instanceof Error ? err.message : "Failed to initialize session");
        }
      }
    }

    init();
    return () => { cancelled = true; };
  }, [store]);
}
