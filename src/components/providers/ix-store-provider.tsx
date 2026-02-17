"use client";

import { createContext, useRef, type ReactNode } from "react";
import { useStore } from "zustand";
import { createIXStore, type IXStore } from "@/stores/ix-store";

type IXStoreApi = ReturnType<typeof createIXStore>;

export const IXStoreContext = createContext<IXStoreApi | null>(null);

export function IXStoreProvider({ children }: { children: ReactNode }) {
  const storeRef = useRef<IXStoreApi>(undefined);
  if (!storeRef.current) {
    storeRef.current = createIXStore();
  }

  return (
    <IXStoreContext.Provider value={storeRef.current}>
      {children}
    </IXStoreContext.Provider>
  );
}

export function useIXStoreApi() {
  const store = useStore;
  return store;
}
