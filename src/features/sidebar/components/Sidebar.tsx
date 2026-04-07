"use client";

import * as React from "react";
import {
  Search,
  Handshake,
  FileText,
  MessageSquare,
  Plus,
  User,
  Settings,
  X,
} from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/stores/useAuthStore";
import { useProfileStore } from "@/stores/useProfileStore";
import { useSidebarStore, type SidebarTab } from "@/stores/useSidebarStore";
import { ChatHistoryItem } from "./ChatHistoryItem";

/* ─── Functional Tab Config ─── */
const FUNCTIONAL_TABS: { id: SidebarTab; label: string; icon: React.ElementType }[] = [
  {
    id: "search",
    label: "Поиск и анализ судебной практики",
    icon: Search,
  },
  {
    id: "negotiation",
    label: "Подготовка к переговорам",
    icon: Handshake,
  },
  {
    id: "documents",
    label: "Анализ документов",
    icon: FileText,
  },
  {
    id: "consultation",
    label: "Консультация",
    icon: MessageSquare,
  },
];

export function Sidebar() {
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);

  const { isAuthenticated, openAuthModal } = useAuthStore();
  const { profile, openProfile } = useProfileStore();
  const {
    activeTab,
    setActiveTab,
    chatHistory,
    activeChatId,
    setActiveChatId,
  } = useSidebarStore();

  const handleProfileClick = () => {
    console.log("Button Clicked: Profile");
    const isAuth = useAuthStore.getState().isAuthenticated;
    if (isAuth) {
      useProfileStore.getState().openProfile();
    } else {
      useAuthStore.getState().openAuthModal();
    }
  };

  const handleSettingsClick = () => {
    console.log("Button Clicked: Settings");
    const isAuth = useAuthStore.getState().isAuthenticated;
    if (isAuth) {
      setIsSettingsOpen(!isSettingsOpen);
    } else {
      useAuthStore.getState().openAuthModal();
    }
  };

  const handleNewChat = () => {
    useSidebarStore.getState().setActiveChatId(null);
  };

  return (
    <aside className="w-64 h-full bg-slate-50 text-slate-900 flex flex-col border-r border-slate-200 flex-shrink-0">
      {/* Logo */}
      <div className="p-4 border-b border-slate-200">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-slate-900 tracking-wide uppercase text-lg"
        >
          <div className="w-8 h-8 rounded bg-emerald-600 flex items-center justify-center text-white text-sm font-bold">
            A
          </div>
          <span className="hidden sm:inline-block">Angelica AI</span>
        </Link>
      </div>

      {/* Functional Tabs */}
      <div className="p-3 space-y-0.5">
        {FUNCTIONAL_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors text-left ${
                isActive
                  ? "bg-emerald-50 text-emerald-700 font-medium"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon
                className={`w-4 h-4 flex-shrink-0 ${
                  isActive ? "text-emerald-600" : "text-slate-400"
                }`}
              />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200 mx-3" />

      {/* Chat History Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Чаты
        </span>
        <button
          onClick={handleNewChat}
          className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-emerald-600 rounded-md px-2 py-1 hover:bg-emerald-50 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Новый чат
        </button>
      </div>

      {/* Chat History List */}
      <nav className="flex-1 overflow-y-auto px-2 pb-2">
        <div className="space-y-0.5">
          <p className="px-3 py-1.5 text-[11px] text-slate-400 font-medium">
            Больше месяца назад
          </p>
          {chatHistory.map((item) => (
            <ChatHistoryItem key={item.id} item={item} />
          ))}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-slate-200">
        {/* User Info (shown when authenticated) */}
        {isAuthenticated && (
          <div
            className="px-4 py-3 flex items-center gap-3 cursor-pointer hover:bg-slate-100 transition-colors"
            onClick={handleProfileClick}
          >
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 flex-shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">
                {profile.firstName} {profile.lastName.charAt(0) + "обар..."}
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              {profile.balanceRub.toFixed(2).replace(".", ",")} ₽
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="px-3 py-2 space-y-0.5">
          {!isAuthenticated && (
            <button
              onClick={handleProfileClick}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md hover:bg-slate-200 transition-colors"
            >
              <User className="w-4 h-4 text-slate-500" />
              <span>Профиль</span>
            </button>
          )}

          <div className="relative">
            <button
              onClick={handleSettingsClick}
              className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md hover:bg-slate-200 transition-colors"
            >
              <Settings className="w-4 h-4 text-slate-500" />
              <span>Настройки</span>
            </button>

            {isSettingsOpen && (
              <div className="absolute bottom-full left-0 w-full mb-1 bg-white border border-slate-200 rounded-md shadow-lg overflow-hidden py-1 z-50">
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors">
                  Основные
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors">
                  Уведомления
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors">
                  Безопасность
                </button>
                <div className="border-t border-slate-100 my-1" />
                <button
                  onClick={() => {
                    useAuthStore.getState().logout();
                    setIsSettingsOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-slate-100 transition-colors"
                >
                  Выйти
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Legal Links */}
        <div className="px-4 py-3 border-t border-slate-200 flex flex-col gap-1.5 text-center">
          <a
            href="#"
            className="text-[11px] text-slate-400 hover:text-slate-600 transition-colors"
          >
            Правила обработки персональных данных
          </a>
          <a
            href="#"
            className="text-[11px] text-slate-400 hover:text-slate-600 transition-colors"
          >
            Политика конфиденциальности
          </a>
        </div>
      </div>
    </aside>
  );
}
