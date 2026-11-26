"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  HeartHandshake,
  IdCard,
  Users,
} from "lucide-react";

const SERVICES = [
  {
    id: "akta-kelahiran",
    title: "Penerbitan Kutipan Akta Kelahiran",
    icon: FileText,
  },
  {
    id: "kartu-keluarga",
    title: "Penerbitan Kartu Keluarga",
    icon: Users,
  },
  {
    id: "akta-perkawinan",
    title: "Penerbitan Akta Perkawinan & Perceraian",
    icon: HeartHandshake,
  },
  {
    id: "non-permanen",
    title: "Penduduk Non Permanen",
    icon: IdCard,
  },
  {
    id: "ktp-el",
    title: "Penerbitan KTP Elektronik",
    icon: IdCard,
  },
  {
    id: "akta-kematian",
    title: "Penerbitan Akta Kematian",
    icon: FileText,
  },
];

// Duplikasi 4 kartu awal di ujung agar slide kanan-ke-kiri looping mulus tanpa lompat balik
const SLIDE_ITEMS = [...SERVICES, ...SERVICES.slice(0, 4)];
const AUTO_SLIDE_MS = 3000;

function subscribeViewport(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getVisibleCountSnapshot() {
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function getServerVisibleCountSnapshot() {
  return 4;
}

export default function LayananSection() {
  const visibleCount = useSyncExternalStore(
    subscribeViewport,
    getVisibleCountSnapshot,
    getServerVisibleCountSnapshot
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  // Slide otomatis kanan ke kiri setiap 3 detik (berhenti sementara saat hover)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex((prev) => (prev >= SERVICES.length ? 0 : prev + 1));
    }, AUTO_SLIDE_MS);

    return () => clearInterval(timer);
  }, [isPaused, interactionTick]);

  const handleNext = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev >= SERVICES.length ? 1 : prev + 1));
    setInteractionTick((tick) => tick + 1);
  };

  const handlePrev = () => {
    if (currentIndex <= 0) {
      // Lompat tanpa animasi ke posisi duplikat lalu geser mundur dengan animasi
      setIsTransitioning(false);
      setCurrentIndex(SERVICES.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setCurrentIndex(SERVICES.length - 1);
        });
      });
    } else {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev - 1);
    }
    setInteractionTick((tick) => tick + 1);
  };

  const handleDotClick = (index: number) => {
    setIsTransitioning(true);
    setCurrentIndex(index);
    setInteractionTick((tick) => tick + 1);
  };

  const handleTransitionEnd = () => {
    if (currentIndex >= SERVICES.length) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  };

  const activeDot = currentIndex % SERVICES.length;
  const translatePercent = currentIndex * (100 / visibleCount);

  return (
    <section
      id="layanan"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8"
    >
      {/* Judul & deskripsi */}
      <div className="text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900">
          Daftar Layanan
        </h2>
        <div className="mx-auto mt-1.5 h-[2px] w-20 bg-[#E8D595]" />
        <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm leading-relaxed text-zinc-500">
          Dinas Kependudukan dan Pencatatan Sipil Kabupaten Tabanan terus akan
          berupaya memberikan kemudahan dalam masyarakat mengurus dan memperoleh
          dokumen Kependudukan
        </p>
      </div>

      {/* Baris kartu layanan + tombol panah (hover untuk jeda otomatis) */}
      <div
        className="mt-8 flex items-center gap-2 sm:gap-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Layanan sebelumnya"
          className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-zinc-400 text-zinc-700 hover:bg-zinc-100 transition cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Viewport slider */}
        <div className="flex-1 overflow-hidden">
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{ transform: `translateX(-${translatePercent}%)` }}
            className={`flex ${
              isTransitioning
                ? "transition-transform duration-500 ease-in-out"
                : "transition-none"
            }`}
          >
            {SLIDE_ITEMS.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={`${service.id}-${idx}`}
                  className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-1.5 sm:px-2"
                >
                  <div className="flex min-h-[126px] h-full flex-col items-center justify-center rounded-md border border-[#E5B869]/80 bg-[#C85A53] p-5 text-center text-white shadow-sm hover:bg-[#B84C45] transition cursor-pointer">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-[#A61C1C] shadow-xs">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-xs sm:text-[13px] font-semibold leading-snug">
                      {service.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Layanan berikutnya"
          className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-zinc-400 text-zinc-700 hover:bg-zinc-100 transition cursor-pointer"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      {/* Indikator titik slide manual */}
      <div className="mt-4 flex items-center justify-center gap-1.5">
        {SERVICES.map((service, index) => (
          <button
            key={service.id}
            type="button"
            onClick={() => handleDotClick(index)}
            aria-label={`Pilih slide ${service.title}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              activeDot === index
                ? "w-5 bg-[#C85A53]"
                : "w-2 bg-zinc-300 hover:bg-zinc-400"
            }`}
          />
        ))}
      </div>

      {/* Tombol lihat semua layanan */}
      <div className="mt-5 flex justify-center">
        <button
          type="button"
          className="rounded-full bg-[#F3E5AB] px-6 py-2 text-xs font-semibold text-zinc-800 shadow-xs hover:bg-[#ebd98d] transition cursor-pointer"
        >
          Lihat Semua Layanan
        </button>
      </div>
    </section>
  );
}
