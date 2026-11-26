import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export default function MasyarakatFooter() {
  return (
    <footer id="ulasan" className="mt-auto">
      <div className="bg-[#E06D65] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8 py-10 sm:py-12">
          {/* Informasi instansi & kontak */}
          <div>
            <h2 className="max-w-md text-lg sm:text-xl font-bold uppercase leading-snug tracking-wide">
              DINAS KEPENDUDUKAN DAN PENCATATAN SIPIL KABUPATEN TABANAN
            </h2>

            <ul className="mt-5 space-y-3 text-xs sm:text-sm text-white/95">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Jl. Nakula No.15, Delod Peken, Kec. Tabanan, Kabupaten
                  Tabanan, Bali 82121
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" />
                <span>Telp : (0361) 813542</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" />
                <span>disdukcapiltabanan@gmail.com</span>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider">
                FOLLOW US :
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {["Facebook", "Instagram", "YouTube", "Website"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    aria-label={item}
                    className="h-8 w-8 sm:h-9 sm:w-9 rounded-md bg-[#3B9AE1] hover:bg-[#2a86cb] transition shadow-xs"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Peta lokasi */}
          <div className="w-full overflow-hidden rounded-md border border-white/30 bg-white shadow-sm">
            <iframe
              title="Peta Lokasi Disdukcapil Kabupaten Tabanan"
              src="https://www.openstreetmap.org/export/embed.html?bbox=115.08%2C-8.57%2C115.17%2C-8.51&layer=mapnik&marker=-8.5406%2C115.1256"
              className="h-[220px] sm:h-[260px] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Garis aksen krem paling bawah */}
      <div className="h-5 bg-[#F3E5AB]" />
    </footer>
  );
}
