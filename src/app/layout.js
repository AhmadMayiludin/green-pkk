import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollEffects from "@/components/layout/ScrollEffects";
import { SITE_INFO } from "@/constants/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://green-pkk-setiajaya.vercel.app"),
  title: {
    default: "Green PKK Setiajaya - Aksi Pengelolaan Sampah & Ecobrick Desa Setiajaya",
    template: `%s | ${SITE_INFO.name}`,
  },
  description: "Program pemberdayaan masyarakat dan kader PKK Desa Setiajaya dalam mengelola limbah sampah plastik menjadi produk ecobrick kreatif bernilai guna tinggi inisiasi KKN UBP Karawang 2026.",
  keywords: [
    "Green PKK Setiajaya",
    "KKN UBP Karawang 2026",
    "Ecobrick Desa Setiajaya",
    "Pengelolaan Sampah Plastik",
    "Kecamatan Cabangbungin Bekasi",
    "Pemberdayaan Aksi Lingkungan",
    "Universitas Buana Perjuangan Karawang"
  ],
  authors: [{ name: "Mahasiswa KKN UBP Karawang 2026" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Green PKK Setiajaya - Aksi Pengelolaan Sampah & Ecobrick",
    description: "Inisiatif KKN UBP Karawang 25+ anggota dan kader PKK mengolah plastik bekas menjadi produk fungsional ramah lingkungan.",
    locale: "id_ID",
    type: "website",
    url: "https://green-pkk-setiajaya.vercel.app",
    siteName: "Green PKK Setiajaya",
  },
  twitter: {
    card: "summary_large_image",
    title: "Green PKK Setiajaya - Aksi Pengelolaan Sampah & Ecobrick",
    description: "Inisiatif KKN UBP Karawang 25+ anggota dan kader PKK mengolah plastik bekas menjadi produk fungsional ramah lingkungan.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased text-text bg-white min-h-screen flex flex-col`}
      >
        <ScrollEffects />
        <Navbar />
        <main className="flex-grow pt-20 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
