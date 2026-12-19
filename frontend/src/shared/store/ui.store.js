import { create } from "zustand";

/**
 * Global UI drawer, sidebar, and modal visibility state store.
 */
export const useUiStore = create((set) => ({
  isMobileMenuOpen: false,
  isAdminSidebarCollapsed: false,
  isIssueModalOpen: false,

  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  setAdminSidebarCollapsed: (collapsed) => set({ isAdminSidebarCollapsed: Boolean(collapsed) }),
  toggleAdminSidebar: () =>
    set((state) => ({ isAdminSidebarCollapsed: !state.isAdminSidebarCollapsed })),

  openIssueModal: () => set({ isIssueModalOpen: true }),
  closeIssueModal: () => set({ isIssueModalOpen: false }),

  resetUi: () =>
    set({
      isMobileMenuOpen: false,
      isAdminSidebarCollapsed: false,
      isIssueModalOpen: false
    })
}));
