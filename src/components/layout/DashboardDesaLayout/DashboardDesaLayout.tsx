"use client";

import React from "react";
import TopBarOperator from "@/components/fragments/TopBarOperator/TopBarOperator";
import Sidebar from "@/components/fragments/Sidebar/Sidebar";

interface DashboardDesaLayoutProps {
  children: React.ReactNode;
}

export default function DashboardDesaLayout({
  children,
}: DashboardDesaLayoutProps) {
  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col overflow-hidden font-sans">
      <TopBarOperator />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        <main className="flex-1 p-2.5 sm:p-3 flex flex-col overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
