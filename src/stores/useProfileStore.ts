"use client";

import { create } from "zustand";

export interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  language: string;
  balanceRub: number;
  bonuses: number;
  userId: string;
  avatarUrl: string | null;
}

export type ProfileTab = "general" | "security" | "analytics" | "history" | "api";

interface ProfileState {
  profile: ProfileData;
  activeProfileTab: ProfileTab;
  showProfile: boolean;
  updateProfile: (data: Partial<ProfileData>) => void;
  setActiveProfileTab: (tab: ProfileTab) => void;
  openProfile: () => void;
  closeProfile: () => void;
}

const defaultProfile: ProfileData = {
  firstName: "Дмитрий",
  lastName: "Лобарев",
  email: "dmitrylobarev@yandex.ru",
  phone: "+79232774074",
  country: "Russia",
  language: "Русский",
  balanceRub: 21.68,
  bonuses: 0,
  userId: "67a8b565630e120001be25e2",
  avatarUrl: null,
};

export const useProfileStore = create<ProfileState>((set) => ({
  profile: defaultProfile,
  activeProfileTab: "general",
  showProfile: false,

  updateProfile: (data) => {
    set((state) => ({
      profile: { ...state.profile, ...data },
    }));
  },

  setActiveProfileTab: (tab) => {
    set({ activeProfileTab: tab });
  },

  openProfile: () => {
    set({ showProfile: true });
  },

  closeProfile: () => {
    set({ showProfile: false });
  },
}));
