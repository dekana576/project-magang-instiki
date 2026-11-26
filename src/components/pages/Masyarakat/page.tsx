"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import MasyarakatNavbar from "@/components/fragments/Masyarakat/MasyarakatNavbar";
import LayananSection from "@/components/fragments/Masyarakat/LayananSection";
import StatusSection from "@/components/fragments/Masyarakat/StatusSection";
import JadwalInfoSection from "@/components/fragments/Masyarakat/JadwalInfoSection";
import MasyarakatFooter from "@/components/fragments/Masyarakat/MasyarakatFooter";

interface MasyarakatPageProps {
  initialLoggedIn?: boolean;
}

function QueryAuthSync({
  onSync,
}: {
  onSync: (loggedIn: boolean) => void;
}) {
  const searchParams = useSearchParams();
  const loginParam = searchParams.get("login");

  useEffect(() => {
    if (loginParam === "1" || loginParam === "true") {
      onSync(true);
    } else if (loginParam === "0" || loginParam === "false") {
      onSync(false);
    }
  }, [loginParam, onSync]);

  return null;
}

export default function MasyarakatPage({
  initialLoggedIn = false,
}: MasyarakatPageProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(initialLoggedIn);

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      {/* Sinkronisasi opsional via ?login=1 atau ?login=0 untuk preview slicing */}
      <Suspense fallback={null}>
        <QueryAuthSync onSync={setIsLoggedIn} />
      </Suspense>

      {/* Navbar */}
      <MasyarakatNavbar
        isLoggedIn={isLoggedIn}
        userName="I Made Gunawan"
        onLoginClick={() => setIsLoggedIn(true)}
        onLogoutClick={() => setIsLoggedIn(false)}
      />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#D9534F] via-[#E46B57] to-[#EA8C6B] py-16 sm:py-24 lg:py-28 px-4 text-center text-white">
        {/* Aksen lingkaran lembut di kiri dan kanan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-10 h-40 w-40 rounded-full bg-white/10"
        />

        <div className="relative mx-auto max-w-3xl">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-bold uppercase leading-snug tracking-wide">
            DINAS KEPENDUDUKAN DAN PENCATATAN SIPIL
            <br />
            KABUPATEN TABANAN
          </h1>
        </div>
      </section>

      {/* Konten utama */}
      <main className="flex-1 bg-white">
        <LayananSection />

        {/* Bagian Status hanya tampil saat user sudah login */}
        {isLoggedIn && <StatusSection />}

        <JadwalInfoSection />
      </main>

      {/* Footer */}
      <MasyarakatFooter />
    </div>
  );
}
