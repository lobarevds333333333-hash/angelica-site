"use client";

import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  showAuthModal: boolean;
  login: () => void;
  logout: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  showAuthModal: false,

  login: () => {
    set({ isAuthenticated: true, showAuthModal: false });
  },

  logout: () => {
    set({ isAuthenticated: false });
  },

  openAuthModal: () => {
    set({ showAuthModal: true });
  },

  closeAuthModal: () => {
    set({ showAuthModal: false });
  },
}));
