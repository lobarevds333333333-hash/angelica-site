"use client";

import * as React from "react";
import { ChevronLeft } from "lucide-react";
import { useProfileStore } from "@/stores/useProfileStore";
import { useSidebarStore, type SidebarTab } from "@/stores/useSidebarStore";

const TAB_TITLES: Record<SidebarTab, string> = {
  search: "Поиск и анализ судебной практики",
  negotiation: "Подготовка к переговорам",
  documents: "Анализ документов",
  consultation: "Консультация",
};

export function Topbar() {
  const { showProfile, closeProfile } = useProfileStore();
  const { activeTab, activeChatId } = useSidebarStore();

  if (showProfile) {
    return null; // AccountDashboard has its own header
  }

  const title = activeChatId
    ? "Иск о взыскании долга"
    : TAB_TITLES[activeTab];

  return (
    <header className="h-14 border-b border-slate-200 flex items-center justify-between px-6 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="flex items-center gap-4">
        <h2 className="text-base font-medium text-slate-800">{title}</h2>
      </div>

      <div className="flex items-center gap-4" />
    </header>
  );
}
