"use client";

import { useContext } from "react";
import { useStore } from "zustand";
import { IXStoreContext } from "@/components/providers/ix-store-provider";
import type { IXStore } from "@/stores/ix-store";

export function useIxStore<T>(selector: (state: IXStore) => T): T {
  const store = useContext(IXStoreContext);
  if (!store) {
    throw new Error("useIxStore must be used within IXStoreProvider");
  }
  return useStore(store, selector);
}
