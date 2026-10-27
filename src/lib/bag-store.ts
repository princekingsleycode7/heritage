"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type BagItem = {
  id: string;
  name: string;
  lineage: string;
  price: number;
  img: string;
};

type BagState = {
  items: BagItem[];
  /** Add a crown to the bag. Returns false when the piece is already in it. */
  addToBag: (item: BagItem) => boolean;
  removeFromBag: (id: string) => void;
  clearBag: () => void;
};

/**
 * The house bag. Each crown is one-of-one, so a piece can only sit in the bag
 * once. Persisted to localStorage (rehydrated manually on mount to avoid SSR
 * hydration mismatches).
 */
export const useBag = create<BagState>()(
  persist(
    (set) => ({
      items: [],
      addToBag: (item) => {
        let added = false;
        set((state) => {
          if (state.items.some((i) => i.id === item.id)) return state;
          added = true;
          return { items: [...state.items, item] };
        });
        return added;
      },
      removeFromBag: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      clearBag: () => set({ items: [] }),
    }),
    {
      name: "imperial-bag",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);

/** Derived count — total crowns in the bag. */
export const useBagCount = () => useBag((s) => s.items.length);

export const bagSubtotal = (items: BagItem[]) =>
  items.reduce((sum, i) => sum + i.price, 0);
