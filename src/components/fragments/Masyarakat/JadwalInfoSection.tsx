import React from "react";
import { ChevronRight } from "lucide-react";

const SCHEDULE_ROWS = [
  { day: "Senin - Kamis", hours: "07.30 - 15.30" },
  { day: "Jumat", hours: "07.30 - 13.00" },
  { day: "Sabtu - Minggu", hours: "Tutup" },
];

export default function JadwalInfoSection() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Bagian Jadwal */}
      <section id="dokumen" className="py-8 sm:py-10">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900">Jadwal</h2>
          <div className="mx-auto mt-1.5 h-[2px] w-14 bg-[#E8D595]" />
        </div>

        <div className="mx-auto mt-6 max-w-md rounded-xl border border-[#E5B869]/80 bg-[#C85A53] p-5 sm:p-7 text-white shadow-sm">
          <div className="divide-y divide-white/25">
            {SCHEDULE_ROWS.map((row) => (
              <div
                key={row.day}
                className="grid grid-cols-2 items-center py-2.5 text-xs sm:text-base font-bold"
              >
                <span className="pr-3 sm:border-r sm:border-white/25">
                  {row.day}
                </span>
                <span className="pl-3 sm:pl-5">{row.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bagian Info Terbaru */}
      <section id="info-terbaru" className="pt-6 pb-12 sm:pb-16">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900">
            Info Terbaru
          </h2>
          <div className="mx-auto mt-1.5 h-[2px] w-20 bg-[#E8D595]" />
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-900 transition cursor-pointer"
          >
            <span>Lihat Selengkapnya</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-2 rounded-xl bg-[#FADBD8] p-6 sm:p-8 md:p-10 shadow-xs">
          <p className="max-w-2xl text-sm sm:text-base font-semibold leading-relaxed text-zinc-800">
            Dinas Kependudukan dan Pencatatan Sipil Kabupaten Tabanan terus akan
            berupaya memberikan kemudahan dalam masyarakat mengurus dan memperoleh
            dokumen Kependudukan
          </p>
          <p className="mt-6 text-right text-sm sm:text-base font-bold text-[#B03A2E]">
            24/10/2026
          </p>
        </div>
      </section>
    </div>
  );
}
