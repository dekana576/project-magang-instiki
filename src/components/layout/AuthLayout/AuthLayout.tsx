import React from "react";
import TopBar from "@/components/fragments/TopBar/TopBar";

interface AuthLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export default function AuthLayout({
  children,
  className = "min-h-screen bg-[#F2F2F2] flex flex-col",
}: AuthLayoutProps) {
  return (
    <div className={className}>
      <TopBar />
      {children}
    </div>
  );
}
