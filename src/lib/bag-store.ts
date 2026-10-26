"use client";

import { create } from "zustand";

type BagState = {
  count: number;
  lastAdded: string | null;
  addToBag: (product: string) => void;
  clearLastAdded: () => void;
};

export const useBag = create<BagState>((set) => ({
  count: 0,
  lastAdded: null,
  addToBag: (product: string) =>
    set((state) => ({ count: state.count + 1, lastAdded: product })),
  clearLastAdded: () => set({ lastAdded: null }),
}));
