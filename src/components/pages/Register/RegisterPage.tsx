"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/components/layout/AuthLayout/AuthLayout";

const REGISTER_FIELDS = [
  {
    id: "nik",
    label: "NIK",
    type: "text",
    placeholder: "Masukkan NIK anda...",
  },
  {
    id: "nama-lengkap",
    label: "Nama Lengkap",
    type: "text",
    placeholder: "Masukkan nama lengkap anda...",
  },
  {
    id: "nomor-kk",
    label: "Nomor KK",
    type: "text",
    placeholder: "Masukkan nomor kartu keluarga anda...",
  },
  {
    id: "nomor-hp",
    label: "Nomor HP/ Whatsapp",
    type: "text",
    placeholder: "Masukkan nomor hp/whatsapp anda...",
  },
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "Masukkan email anda...",
  },
  {
    id: "nama-pengguna",
    label: "Nama Pengguna",
    type: "text",
    placeholder: "Masukkan nama pengguna baru anda",
  },
  {
    id: "kata-sandi",
    label: "Kata sandi",
    type: "password",
    placeholder: "Kata sandi harus terdiri minimal 8 huruf",
  },
  {
    id: "konfirmasi-kata-sandi",
    label: "Konfirmasi Kata sandi",
    type: "password",
    placeholder: "Masukkan konfirmasi kata sandi",
  },
] as const;

type RegisterFieldId = (typeof REGISTER_FIELDS)[number]["id"];
type FormValues = Record<RegisterFieldId, string>;
type FormErrors = Partial<Record<RegisterFieldId, string>>;

const INITIAL_VALUES: FormValues = {
  nik: "",
  "nama-lengkap": "",
  "nomor-kk": "",
  "nomor-hp": "",
  email: "",
  "nama-pengguna": "",
  "kata-sandi": "",
  "konfirmasi-kata-sandi": "",
};

function validateRegisterForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const nik = values.nik.trim();
  if (!nik) {
    errors.nik = "NIK wajib diisi";
  } else if (!/^\d{16}$/.test(nik)) {
    errors.nik = "NIK harus terdiri dari 16 digit angka";
  }

  if (!values["nama-lengkap"].trim()) {
    errors["nama-lengkap"] = "Nama lengkap wajib diisi";
  }

  const kk = values["nomor-kk"].trim();
  if (!kk) {
    errors["nomor-kk"] = "Nomor KK wajib diisi";
  } else if (!/^\d{16}$/.test(kk)) {
    errors["nomor-kk"] = "Nomor KK harus terdiri dari 16 digit angka";
  }

  const phone = values["nomor-hp"].trim();
  if (!phone) {
    errors["nomor-hp"] = "Nomor HP/Whatsapp wajib diisi";
  } else if (!/^[0-9+]{10,15}$/.test(phone)) {
    errors["nomor-hp"] = "Format nomor HP/Whatsapp tidak valid";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Email wajib diisi";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Format email tidak valid";
  }

  if (!values["nama-pengguna"].trim()) {
    errors["nama-pengguna"] = "Nama pengguna wajib diisi";
  }

  const password = values["kata-sandi"];
  if (!password) {
    errors["kata-sandi"] = "Kata sandi wajib diisi";
  } else if (password.length < 8) {
    errors["kata-sandi"] = "Kata sandi harus minimal 8 karakter";
  }

  const confirmPassword = values["konfirmasi-kata-sandi"];
  if (!confirmPassword) {
    errors["konfirmasi-kata-sandi"] = "Konfirmasi kata sandi wajib diisi";
  } else if (confirmPassword !== password) {
    errors["konfirmasi-kata-sandi"] = "Konfirmasi kata sandi tidak cocok";
  }

  return errors;
}

export default function RegisterPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState<
    Partial<Record<RegisterFieldId, boolean>>
  >({});

  const togglePasswordVisibility = (id: RegisterFieldId) => {
    setVisiblePasswords((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleChange = (id: RegisterFieldId, value: string) => {
    const nextValues = { ...values, [id]: value };
    setValues(nextValues);

    if (hasSubmitted) {
      setErrors(validateRegisterForm(nextValues));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmitted(true);
    setErrors(validateRegisterForm(values));
  };

  return (
    // mengatur komponen paling dasar atau utama seperti bg paling belakang
    <AuthLayout className="min-h-dvh lg:h-dvh lg:overflow-hidden bg-[rgba(242,242,242,1)] text-gray-900 flex flex-col">
      {/* konten utama halaman register */}
      <main className="flex-1 flex items-stretch justify-center p-3 sm:p-4 lg:px-5 lg:py-3 min-h-0">
        {/* kotak pembungkus besar warna putih, tempat naruh berbagai objek atau elemen */}
        <div className="flex-1 min-h-0 bg-white border border-[rgba(112,112,112,1)] rounded-xl w-full p-5 sm:p-8 lg:px-12 lg:py-7 grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)] gap-6 lg:gap-12 items-stretch shadow-sm">
          {/* Kotak biru muda yang bakal diisi oleh gambar */}
          <div className="bg-[#D9E6F6] rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center h-full min-h-[220px] lg:min-h-0">
            {/* ini h3 nya nanti bakal dihapus pas pakai img */}
            <h3 className="text-gray-800 font-semibold text-lg sm:text-xl md:text-2xl leading-relaxed max-w-sm">
              Dinas Kependudukan dan Pencatatan <br />
              Sipil <br />
              Kabupaten Tabanan Provinsi Bali
            </h3>
          </div>

          {/* form input register yang ada di kanan (sejajar saat normal, scroll internal saat error muncul) */}
          <div className="flex flex-col h-full min-h-0 lg:overflow-y-auto lg:-mx-1.5 lg:px-1.5 lg:-my-1 lg:py-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-zinc-300 [&::-webkit-scrollbar-thumb]:rounded-full">
            <form
              noValidate
              className="min-h-full flex flex-col justify-between gap-1 [@media(min-height:760px)]:gap-1.5"
              onSubmit={handleSubmit}
            >
              {REGISTER_FIELDS.map((field) => {
                const error = errors[field.id];
                const isPasswordField = field.type === "password";
                const isVisible = Boolean(visiblePasswords[field.id]);
                return (
                  <div key={field.id} className="flex flex-col">
                    <label
                      htmlFor={field.id}
                      className="block text-xs [@media(min-height:760px)]:text-[13px] font-medium leading-tight text-gray-700 mb-0.5"
                    >
                      {field.label}
                      <span className="text-red-500 ml-0.5">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id={field.id}
                        type={
                          isPasswordField && isVisible ? "text" : field.type
                        }
                        autoComplete={isPasswordField ? "new-password" : "off"}
                        value={values[field.id]}
                        onChange={(e) =>
                          handleChange(field.id, e.target.value)
                        }
                        placeholder={field.placeholder}
                        aria-invalid={Boolean(error)}
                        className={`w-full h-[30px] [@media(min-height:760px)]:h-[34px] [@media(min-height:860px)]:h-[38px] py-1 pl-3 bg-white text-xs sm:text-[13px] text-gray-900 placeholder:text-gray-400 border rounded-md focus:outline-none focus:ring-1 ${
                          isPasswordField ? "pr-9" : "pr-3"
                        } ${
                          error
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-300 focus:ring-[#4696E0]"
                        }`}
                      />
                      {isPasswordField && (
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility(field.id)}
                          aria-label={
                            isVisible
                              ? `Sembunyikan ${field.label}`
                              : `Lihat ${field.label}`
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800 cursor-pointer"
                        >
                          {isVisible ? (
                            <Eye className="h-3.5 w-3.5" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                    {error && (
                      <p className="mt-0.5 text-[11px] leading-tight font-medium text-red-500">
                        {error}
                      </p>
                    )}
                  </div>
                );
              })}

              {/* tombol kembali dan daftar */}
              <div className="flex items-center justify-between pt-1.5">
                <button
                  type="button"
                  className="px-6 py-1.5 border border-gray-400 text-gray-700 font-semibold rounded-md text-xs sm:text-sm hover:bg-gray-50 transition cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  className="px-8 py-1.5 bg-[#0077B6] hover:bg-[#006096] text-white font-semibold rounded-md text-xs sm:text-sm transition shadow-sm cursor-pointer"
                >
                  Daftar
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </AuthLayout>
  );
}
