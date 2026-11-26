"use client";

import React, { useState } from "react";
import { Building2, ChevronDown, LogIn, LogOut, Menu, User, X } from "lucide-react";

interface MasyarakatNavbarProps {
  isLoggedIn: boolean;
  userName?: string;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

const NAV_ITEMS = [
  { label: "LAYANAN", href: "#layanan", requiresAuth: false },
  { label: "STATUS", href: "#status", requiresAuth: true },
  { label: "DOKUMEN", href: "#dokumen", requiresAuth: false },
  { label: "INFO TERBARU", href: "#info-terbaru", requiresAuth: false },
  { label: "ULASAN", href: "#ulasan", requiresAuth: false },
];

export default function MasyarakatNavbar({
  isLoggedIn,
  userName = "I Made Gunawan",
  onLoginClick,
  onLogoutClick,
}: MasyarakatNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Saat belum login, item menu STATUS disembunyikan mengikuti section status
  const visibleNavItems = NAV_ITEMS.filter(
    (item) => !item.requiresAuth || isLoggedIn
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#8E241C] text-white shadow-md">
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Logo kiri */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-md bg-white text-[#8E241C] shadow-xs">
            <Building2 className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs sm:text-sm font-bold tracking-wide uppercase">
              JAYADUTA
            </span>
            <span className="text-[9px] sm:text-[10px] font-medium tracking-wider text-white/90 uppercase">
              KABUPATEN TABANAN
            </span>
          </div>
        </a>

        {/* Menu navigasi desktop */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          {visibleNavItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs lg:text-[13px] font-semibold tracking-wide text-white/90 hover:text-white transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Aksi pojok kanan atas: Masuk (belum login) atau Nama User (sudah login) */}
        <div className="hidden md:flex items-center shrink-0">
          {isLoggedIn ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs lg:text-sm font-semibold text-white hover:bg-white/10 transition cursor-pointer"
              >
                <User className="h-4 w-4 text-white/90" />
                <span>{userName}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    userDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white py-1.5 text-zinc-700 shadow-lg ring-1 ring-black/5">
                  <div className="border-b border-zinc-100 px-4 py-2">
                    <p className="text-xs font-semibold text-zinc-900">
                      {userName}
                    </p>
                    <p className="text-[11px] text-zinc-500">Masyarakat</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserDropdownOpen(false);
                      onLogoutClick();
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Keluar</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onLoginClick}
              className="inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-1.5 text-xs lg:text-sm font-semibold text-[#8E241C] shadow-xs hover:bg-zinc-100 transition cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Masuk</span>
            </button>
          )}
        </div>

        {/* Tombol menu mobile */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Buka menu navigasi"
          className="md:hidden rounded-md p-2 text-white hover:bg-white/10 transition cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Drawer menu mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/15 bg-[#7A1E17] px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-2">
            {visibleNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-xs font-semibold tracking-wide text-white/95 hover:bg-white/10 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-white/15 pt-3">
            {isLoggedIn ? (
              <div className="flex items-center justify-between px-3">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <User className="h-4 w-4" />
                  <span>{userName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogoutClick();
                  }}
                  className="inline-flex items-center gap-1 rounded-md bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLoginClick();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#8E241C] hover:bg-zinc-100 cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                <span>Masuk</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
