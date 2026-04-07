"use client";

import * as React from "react";
import {
  ChevronLeft,
  Settings,
  LogOut,
  Copy,
  HelpCircle,
  CreditCard,
  QrCode,
  AlertTriangle,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useProfileStore } from "@/stores/useProfileStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { MyProfileForm } from "./MyProfileForm";

export function AccountDashboard() {
  const { profile, activeProfileTab, setActiveProfileTab, closeProfile, showProfile } =
    useProfileStore();
  const { logout } = useAuthStore();

  const handleCopyId = () => {
    navigator.clipboard.writeText(profile.userId);
  };

  const handleLogout = () => {
    logout();
    closeProfile();
  };

  const formatBalance = (amount: number) => {
    return amount.toFixed(2).replace(".", ",");
  };

  if (!showProfile) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col min-h-full bg-slate-50">
      {/* Top Bar */}
      <header className="h-14 border-b border-slate-200 flex items-center justify-between px-6 bg-white">
        <button
          onClick={closeProfile}
          className="text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
          Профиль
          <ChevronLeft className="w-3.5 h-3.5 rotate-[-90deg] text-slate-400" />
        </div>

        <div className="flex items-center gap-3">
          <button className="text-slate-400 hover:text-slate-600 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <button
            onClick={handleLogout}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto py-8 px-4 md:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 flex-shrink-0 overflow-hidden">
              <svg
                className="w-12 h-12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-slate-900">
                {profile.firstName} {profile.lastName}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-slate-500">
                  ID: {profile.userId}
                </span>
                <button
                  onClick={handleCopyId}
                  className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Referral */}
            <button className="flex items-center gap-2 px-5 py-2.5 border-2 border-orange-400 text-orange-500 rounded-full text-sm font-medium hover:bg-orange-50 transition-colors">
              Реферралка
              <QrCode className="w-4 h-4" />
            </button>
          </div>

          {/* Account Type Toggle */}
          <div className="flex items-center gap-1">
            <button className="px-5 py-2 bg-slate-900 text-white text-sm font-medium rounded-full">
              Персональный счёт
            </button>
            <button className="px-5 py-2 text-slate-500 text-sm font-medium hover:text-slate-700 transition-colors">
              Бизнес-аккаунт +
            </button>
          </div>

          {/* Balance & Bonuses Card */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            {/* Balance */}
            <div className="p-6 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-slate-500 font-medium">Баланс</span>
                  <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                    RU
                  </span>
                </div>
                <p className="text-3xl font-bold text-slate-900">
                  {formatBalance(profile.balanceRub)} ₽
                </p>
              </div>
              <button className="flex items-center gap-2 px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-full transition-colors">
                Пополнить
                <CreditCard className="w-4 h-4" />
              </button>
            </div>

            <div className="border-t border-slate-100" />

            {/* Bonuses */}
            <div className="p-6 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-slate-500 font-medium">Бонусы</span>
                  <HelpCircle className="w-4 h-4 text-slate-400" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-orange-500">
                    {profile.bonuses}
                  </span>
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                </div>
              </div>
              <button className="px-6 py-2.5 border border-slate-200 text-slate-700 text-sm font-medium rounded-full hover:bg-slate-50 transition-colors">
                Ввести промокод
              </button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs
            value={activeProfileTab}
            onValueChange={(v) => setActiveProfileTab(v as typeof activeProfileTab)}
            className="w-full"
          >
            <TabsList className="bg-transparent border-b border-slate-200 rounded-none w-full justify-start p-0 h-auto gap-0">
              {[
                { value: "general", label: "Общее" },
                { value: "security", label: "Безопасность" },
                { value: "analytics", label: "Аналитика" },
                { value: "history", label: "История операций" },
                { value: "api", label: "API" },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-slate-900 data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-slate-900 text-slate-500 px-5 py-3 text-sm font-medium"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="general" className="mt-6">
              <MyProfileForm />
            </TabsContent>

            <TabsContent value="security" className="mt-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                <p className="text-slate-500 text-sm">
                  Настройки безопасности будут доступны в следующей версии
                </p>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="mt-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                <p className="text-slate-500 text-sm">
                  Аналитика использования будет доступна в следующей версии
                </p>
              </div>
            </TabsContent>

            <TabsContent value="history" className="mt-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                <p className="text-slate-500 text-sm">
                  История операций будет доступна в следующей версии
                </p>
              </div>
            </TabsContent>

            <TabsContent value="api" className="mt-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                <p className="text-slate-500 text-sm">
                  API ключи и документация будут доступны в следующей версии
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
