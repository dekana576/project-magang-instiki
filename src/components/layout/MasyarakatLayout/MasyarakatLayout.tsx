"use client";

import React from "react";
import MasyarakatNavbar from "@/components/fragments/Navbar/MasyarakatNavbar";
import MasyarakatFooter from "@/components/fragments/Footer/MasyarakatFooter";

interface MasyarakatLayoutProps {
  children: React.ReactNode;
  isLoggedIn: boolean;
  userName?: string;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

export default function MasyarakatLayout({
  children,
  isLoggedIn,
  userName = "I Made Gunawan",
  onLoginClick,
  onLogoutClick,
}: MasyarakatLayoutProps) {
  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col">
      <MasyarakatNavbar
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLoginClick={onLoginClick}
        onLogoutClick={onLogoutClick}
      />

      <main className="flex-1 bg-white">{children}</main>

      <MasyarakatFooter />
    </div>
  );
}
