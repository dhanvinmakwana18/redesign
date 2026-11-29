import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product, RecentViewState } from '../types';

export const useRecentViewStore = create<RecentViewState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        set((state) => {
          const exists = state.items.some((item) => item.id === product.id);
          if (exists) {
            return {
              items: [product, ...state.items.filter((item) => item.id !== product.id)].slice(0, 10),
            };
          }
          return { items: [product, ...state.items].slice(0, 10) };
        });
      },

      clearItems: () => {
        set({ items: [] });
      },
    }),
    {
      name: 'ecosathi-recent-view-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);