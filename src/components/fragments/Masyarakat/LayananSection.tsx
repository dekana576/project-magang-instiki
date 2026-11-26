"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, FileText, HeartHandshake, IdCard, Users } from "lucide-react";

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

export default function LayananSection() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 4;
  const visibleServices = Array.from({ length: visibleCount }, (_, offset) => {
    const index = (startIndex + offset) % SERVICES.length;
    return SERVICES[index];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % SERVICES.length);
  };

  return (
    <section id="layanan" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8">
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

      {/* Baris kartu layanan + tombol panah */}
      <div className="mt-8 flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Layanan sebelumnya"
          className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-zinc-400 text-zinc-700 hover:bg-zinc-100 transition cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
          {visibleServices.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="flex min-h-[126px] flex-col items-center justify-center rounded-md border border-[#E5B869]/80 bg-[#C85A53] p-5 text-center text-white shadow-sm hover:bg-[#B84C45] transition cursor-pointer"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md bg-[#A61C1C] shadow-xs">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs sm:text-[13px] font-semibold leading-snug">
                  {service.title}
                </p>
              </div>
            );
          })}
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

      {/* Tombol lihat semua layanan */}
      <div className="mt-6 flex justify-center">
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
