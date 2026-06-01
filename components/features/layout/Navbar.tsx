"use client";

import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const { logout } = useAuthStore();

  // Kullanıcı adının baş harflerini üret
  const initials = "AY"; // ilerleyen adımda store'dan gelecek

  return (
    <header className="flex h-12 items-center justify-between border-b border-gray-200 bg-white px-6">
      <span className="text-sm font-medium text-gray-900">Finans Takip</span>

      <div className="flex items-center gap-3">
        <button
          onClick={logout}
          className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
        >
          Çıkış
        </button>

        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-medium text-indigo-600">
          {initials}
        </div>
      </div>
    </header>
  );
}