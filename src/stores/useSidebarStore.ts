"use client";

import { create } from "zustand";

export interface ChatHistoryItem {
  id: string;
  title: string;
  date: string;
  collectionId?: string;
}

export type SidebarTab = "search" | "negotiation" | "documents" | "consultation";

interface SidebarState {
  activeTab: SidebarTab;
  setActiveTab: (tab: SidebarTab) => void;
  chatHistory: ChatHistoryItem[];
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
  contextMenuChatId: string | null;
  openContextMenu: (id: string) => void;
  closeContextMenu: () => void;
  renameChat: (id: string, newTitle: string) => void;
  deleteChat: (id: string) => void;
  moveToCollection: (id: string) => void;
  removeFromCollection: (id: string) => void;
}

const mockChatHistory: ChatHistoryItem[] = [];

export const useSidebarStore = create<SidebarState>((set) => ({
  activeTab: "search",
  chatHistory: mockChatHistory,
  activeChatId: null,
  contextMenuChatId: null,

  setActiveTab: (tab) => {
    set({ activeTab: tab });
  },

  setActiveChatId: (id) => {
    set({ activeChatId: id });
  },

  openContextMenu: (id) => {
    set({ contextMenuChatId: id });
  },

  closeContextMenu: () => {
    set({ contextMenuChatId: null });
  },

  renameChat: (id, newTitle) => {
    set((state) => ({
      chatHistory: state.chatHistory.map((chat) =>
        chat.id === id ? { ...chat, title: newTitle } : chat
      ),
      contextMenuChatId: null,
    }));
  },

  deleteChat: (id) => {
    set((state) => ({
      chatHistory: state.chatHistory.filter((chat) => chat.id !== id),
      contextMenuChatId: null,
      activeChatId: state.activeChatId === id ? null : state.activeChatId,
    }));
  },

  moveToCollection: (id) => {
    set((state) => ({
      chatHistory: state.chatHistory.map((chat) =>
        chat.id === id ? { ...chat, collectionId: "col-1" } : chat
      ),
      contextMenuChatId: null,
    }));
  },

  removeFromCollection: (id) => {
    set((state) => ({
      chatHistory: state.chatHistory.map((chat) =>
        chat.id === id ? { ...chat, collectionId: undefined } : chat
      ),
      contextMenuChatId: null,
    }));
  },
}));
