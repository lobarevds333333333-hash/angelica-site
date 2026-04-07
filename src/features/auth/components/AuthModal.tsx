"use client";

import * as React from "react";
import { X, ChevronDown, Phone, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useAuthStore } from "@/stores/useAuthStore";

/* ─── Brand SVG Icons (inline for independence) ─── */

function YandexIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="12" fill="#FC3F1D" />
      <path
        d="M13.63 18H15.63V6H12.83C10.03 6 8.53 7.5 8.53 9.6C8.53 11.3 9.43 12.3 10.93 13.3L8.33 18H10.53L13.33 13L12.03 12.1C10.83 11.3 10.23 10.6 10.23 9.4C10.23 8.2 11.03 7.5 12.63 7.5H13.63V18Z"
        fill="white"
      />
    </svg>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="12" fill="#26A5E4" />
      <path
        d="M9.42 16.46l.35-3.39 5.54-5c.24-.22-.05-.34-.38-.13L8.3 12.5l-3.27-1s-.5-.18-.55-.57c-.05-.4.57-.62.57-.62L17.5 6.5s1.16-.52 1.16.33c0 0 0 .2-.08.72-.08.52-2.67 11.16-2.67 11.16s-.16.72-.72.74c-.56.02-.93-.33-.93-.33l-4-2.95-.84 1.28z"
        fill="white"
      />
    </svg>
  );
}

function VKIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="12" fill="#0077FF" />
      <path
        d="M12.77 16.5h.83s.25-.03.38-.17c.12-.13.12-.37.12-.37s-.02-1.14.51-1.31c.52-.16 1.2 1.09 1.91 1.57.54.37.95.28.95.28l1.9-.03s1-.06.52-.84c-.04-.06-.27-.58-1.4-1.64-1.19-1.11-1.03-.93.4-2.85.87-1.17 1.22-1.88 1.11-2.19-.1-.29-.74-.22-.74-.22l-2.13.01s-.16-.02-.28.05c-.11.07-.19.24-.19.24s-.34.9-.79 1.66c-.95 1.62-1.33 1.7-1.48 1.6-.36-.24-.27-1-.27-1.53 0-1.66.25-2.36-.5-2.54-.25-.06-.43-.1-1.07-.11-.82-.01-1.51 0-1.9.19-.26.13-.46.42-.34.44.15.02.5.09.68.34.24.32.23 1.04.23 1.04s.14 1.96-.32 2.2c-.31.18-.74-.18-1.66-1.64-.47-.75-.83-1.58-.83-1.58s-.07-.17-.19-.25c-.15-.11-.36-.14-.36-.14l-2.03.01s-.3.01-.41.14c-.1.12-.01.36-.01.36s1.58 3.7 3.37 5.57c1.64 1.71 3.5 1.6 3.5 1.6z"
        fill="white"
      />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
        fill="#1B1F23"
      />
    </svg>
  );
}

/* ─── Auth Modal Component ─── */

export function AuthModal() {
  const { showAuthModal, closeAuthModal, login } = useAuthStore();

  const handleLogin = () => {
    login();
  };

  return (
    <Dialog open={showAuthModal} onOpenChange={(open) => !open && closeAuthModal()}>
      <DialogContent className="sm:max-w-[420px] p-0 gap-0 rounded-2xl border-0 shadow-2xl bg-white overflow-hidden">
        <DialogTitle className="sr-only">Войти или зарегистрироваться</DialogTitle>

        {/* Close button */}
        <button
          onClick={closeAuthModal}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="px-8 py-10 flex flex-col items-center">
          {/* Title */}
          <h2 className="text-2xl font-bold text-slate-900 text-center leading-tight">
            Войти или
            <br />
            зарегистрироваться
          </h2>
          <p className="text-slate-400 text-sm mt-2">используя социальную сеть</p>

          {/* Arrow */}
          <ChevronDown className="w-5 h-5 text-slate-400 mt-3 mb-5" />

          {/* Yandex Button */}
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 bg-slate-100 hover:bg-slate-200 rounded-full py-3.5 px-6 text-sm font-medium text-slate-800 transition-colors mb-5"
          >
            <YandexIcon className="w-6 h-6 flex-shrink-0" />
            Войти через Яндекс
          </button>

          {/* Social Row */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={handleLogin}
              className="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            >
              <GoogleIcon className="w-5 h-5" />
            </button>
            <button
              onClick={handleLogin}
              className="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            >
              <TelegramIcon className="w-5 h-5" />
            </button>
            <button
              onClick={handleLogin}
              className="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            >
              <VKIcon className="w-5 h-5" />
            </button>
            <button
              onClick={handleLogin}
              className="w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            >
              <GitHubIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Divider */}
          <p className="text-slate-400 text-sm mb-5">- или -</p>

          {/* SMS Button */}
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 bg-slate-100 hover:bg-slate-200 rounded-full py-3.5 px-6 text-sm font-medium text-slate-800 transition-colors mb-3"
          >
            <Phone className="w-5 h-5 text-emerald-600" />
            По СМС коду
          </button>

          {/* Email Button */}
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 bg-slate-100 hover:bg-slate-200 rounded-full py-3.5 px-6 text-sm font-medium text-slate-800 transition-colors mb-4"
          >
            <Mail className="w-5 h-5 text-slate-500" />
            Через эл.почту
          </button>

          {/* Login/Password Link */}
          <button
            onClick={handleLogin}
            className="text-sm text-slate-500 hover:text-slate-700 transition-colors mb-6"
          >
            У меня есть логин/пароль
          </button>

          {/* Legal Footer */}
          <p className="text-xs text-slate-400 text-center leading-relaxed">
            Нажимая на одну из кнопок, я принимаю{" "}
            <a href="#" className="text-slate-600 underline hover:text-slate-800">
              Пользовательское соглашение
            </a>
            ,{" "}
            <a href="#" className="text-slate-600 underline hover:text-slate-800">
              Политику обработки персональных данных
            </a>{" "}
            и даю{" "}
            <a href="#" className="text-slate-600 underline hover:text-slate-800">
              Согласие
            </a>{" "}
            на их обработку
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
