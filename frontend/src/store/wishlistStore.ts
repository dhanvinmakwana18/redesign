import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Product, ProductVariant, WishlistState } from '../types';

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, variant = null) => {
        set((state) => {
          const exists = state.items.some(
            (item) => item.product.id === product.id && item.variant?.id === variant?.id
          );
          if (exists) return state;
          return { items: [...state.items, { product, variant }] };
        });
      },

      removeItem: (productId, variantId) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.product.id === productId && item.variant?.id === variantId)
          ),
        }));
      },

      toggleItem: (product, variant = null) => {
        const exists = get().isInWishlist(product.id, variant?.id || null);
        if (exists) {
          get().removeItem(product.id, variant?.id || null);
        } else {
          get().addItem(product, variant);
        }
      },

      isInWishlist: (productId, variantId) => {
        return get().items.some(
          (item) => item.product.id === productId && item.variant?.id === variantId
        );
      },

      clearWishlist: () => {
        set({ items: [] });
      },
    }),
    {
      name: 'ecosathi-wishlist-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);