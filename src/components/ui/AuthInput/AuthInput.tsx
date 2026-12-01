"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type AuthInputProps = {
  id: string;
  label: string;
  type: "email" | "password";
  placeholder: string;
};

export default function AuthInput({
  id,
  label,
  type,
  placeholder,
}: AuthInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm text-[#303030]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={type}
          type={isPassword && showPassword ? "text" : type}
          autoComplete={type === "email" ? "email" : "current-password"}
          placeholder={placeholder}
          className={`h-[32px] w-full rounded-[4px] border border-[#989898] bg-white pl-3 text-sm text-[#303030] outline-none placeholder:text-[#808080] focus:border-[#4696E0] focus:ring-1 focus:ring-[#4696E0] ${
            isPassword ? "pr-9" : "pr-3"
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={
              showPassword ? "Sembunyikan kata sandi" : "Lihat kata sandi"
            }
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800 cursor-pointer"
          >
            {showPassword ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
