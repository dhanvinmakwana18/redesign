import { create } from 'zustand';
import type { UIState } from '../types';

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: false,
  cartDrawerOpen: false,
  searchOpen: false,
  mobileMenuOpen: false,

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleCartDrawer: () => set((state) => ({ cartDrawerOpen: !state.cartDrawerOpen })),
  toggleSearch: () => set((state) => ({ searchOpen: !state.searchOpen })),
  toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
}));