import React from "react";

export const metadata = {
  title: "Galeri Dokumentasi Aksi",
  description: "Jelajahi album foto lengkap program Green PKK Desa Setiajaya. Menampilkan dokumentasi sosialisasi warga, workshop perakitan, dan galeri video pengabdian KKN.",
  keywords: [
    "Galeri foto ecobrick",
    "Dokumentasi KKN UBP Karawang",
    "Foto pembuatan ecobrick",
    "Galeri video daur ulang",
    "Kegiatan PKK Setiajaya"
  ],
  openGraph: {
    title: "Galeri Dokumentasi Aksi - Green PKK Setiajaya",
    description: "Dokumentasi visual rangkaian sosialisasi, pelatihan pembuatan ecobrick, dan video aksi bersama warga Desa Setiajaya.",
    locale: "id_ID",
    type: "website",
  },
};

export default function GaleriLayout({ children }) {
  return <>{children}</>;
}
