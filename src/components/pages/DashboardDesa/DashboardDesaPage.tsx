"use client";

import React from "react";
import DashboardDesaLayout from "@/components/layout/DashboardDesaLayout/DashboardDesaLayout";

export default function DashboardDesaPage() {
  return (
    <DashboardDesaLayout>
      <div className="w-full h-full min-h-[400px] border-2 border-zinc-300/80 rounded-xl flex items-center justify-center bg-white shadow-sm">
        <span className="text-zinc-400 text-lg sm:text-xl font-medium tracking-wide">
          konten disini
        </span>
      </div>
    </DashboardDesaLayout>
  );
}
