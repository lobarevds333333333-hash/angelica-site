"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProfileStore } from "@/stores/useProfileStore";

export function MyProfileForm() {
  const { profile, updateProfile } = useProfileStore();
  const [form, setForm] = React.useState({
    firstName: profile.firstName,
    lastName: profile.lastName,
    email: profile.email,
    phone: profile.phone,
    country: profile.country,
    language: profile.language,
  });

  const handleSave = () => {
    updateProfile(form);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-8">Мой профиль</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
        {/* Имя */}
        <div>
          <label className="block text-sm text-slate-500 mb-1.5">Имя</label>
          <Input
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900 text-sm px-4"
          />
        </div>

        {/* Фамилия */}
        <div>
          <label className="block text-sm text-slate-500 mb-1.5">Фамилия</label>
          <Input
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900 text-sm px-4"
          />
        </div>

        {/* Эл.Почта */}
        <div>
          <label className="block text-sm text-slate-500 mb-1.5">Эл.Почта</label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900 text-sm px-4"
          />
        </div>

        {/* Телефон */}
        <div>
          <label className="block text-sm text-slate-500 mb-1.5">Телефон</label>
          <Input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900 text-sm px-4"
          />
        </div>

        {/* Страна */}
        <div>
          <label className="block text-sm text-slate-500 mb-1.5">Страна</label>
          <Select
            value={form.country}
            onValueChange={(v) => setForm({ ...form, country: v })}
          >
            <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900 text-sm px-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                  RU
                </span>
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Russia">Russia</SelectItem>
              <SelectItem value="Kazakhstan">Kazakhstan</SelectItem>
              <SelectItem value="Belarus">Belarus</SelectItem>
              <SelectItem value="Ukraine">Ukraine</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Язык интерфейса */}
        <div>
          <label className="block text-sm text-slate-500 mb-1.5">
            Язык интерфейса
          </label>
          <Select
            value={form.language}
            onValueChange={(v) => setForm({ ...form, language: v })}
          >
            <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-200 text-slate-900 text-sm px-4">
              <div className="flex items-center gap-2">
                <span className="text-base">🇷🇺</span>
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Русский">Русский</SelectItem>
              <SelectItem value="English">English</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-3 mt-8">
        <button
          onClick={handleSave}
          className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-full transition-colors"
        >
          Сохранить
        </button>
        <button className="px-8 py-3 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-full border border-slate-200 transition-colors">
          Сменить аватар
        </button>
      </div>
    </div>
  );
}
