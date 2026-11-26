"use client";

import React from "react";
import { Check, ChevronRight, Clock, FileCheck2, Settings } from "lucide-react";

const STATUS_STEPS = [
  { label: "Permohonan Diajukan", state: "done" as const },
  { label: "Permohonan Diterima Desa", state: "done" as const },
  { label: "Kelengkapan Penting", state: "done" as const },
  { label: "Permohonan Diproses", state: "done" as const },
  { label: "Permohonan Diproses Dukcapil", state: "active" as const },
  { label: "Permohonan Selesai", state: "pending" as const },
];

export default function StatusSection() {
  return (
    <section id="status" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900">Status</h2>
        <div className="mx-auto mt-1.5 h-[2px] w-14 bg-[#E8D595]" />
      </div>

      <div className="mt-6 rounded-xl bg-[#B41919] p-5 sm:p-7 md:p-8 text-white shadow-md">
        {/* Header kartu status */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold leading-snug">
              Permohonan Penerbitan Akta Kelahiran
            </h3>
            <p className="mt-0.5 text-xs text-white/85">
              No. Resi: REG-KK-2026-091876
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start rounded-full bg-[#F5E6B8] px-3.5 py-1.5 text-xs font-semibold text-zinc-800 sm:self-auto">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Sedang Diproses Desa
          </span>
        </div>

        {/* 6 langkah progres */}
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 sm:gap-3">
          {STATUS_STEPS.map((step) => (
            <div
              key={step.label}
              className="flex flex-col items-center text-center"
            >
              {step.state === "done" && (
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0A5A38] shadow-xs">
                  <Check className="h-5 w-5 text-emerald-300" strokeWidth={2.5} />
                </div>
              )}

              {step.state === "active" && (
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0066CC] shadow-xs">
                  <Settings className="h-5 w-5 text-white" />
                </div>
              )}

              {step.state === "pending" && (
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white shadow-xs">
                  <FileCheck2 className="h-5 w-5 text-zinc-400" />
                </div>
              )}

              <span className="mt-2.5 max-w-[115px] text-[11px] font-medium leading-tight text-white/95">
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Bar perkiraan selesai */}
        <div className="mt-7 flex flex-col items-start justify-between gap-3 rounded-lg bg-[#F5E6B8] px-4 py-2.5 text-xs sm:flex-row sm:items-center text-zinc-800">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-zinc-700" />
            <span>
              Perkiraan selesai:{" "}
              <strong className="font-bold">
                26 Oktober 2026 (4-5 hari kerja)
              </strong>
            </span>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-xs hover:bg-zinc-50 transition cursor-pointer"
          >
            <span>Lihat Detail Progres</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
