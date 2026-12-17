import type { Metadata } from "next";
import "./globals.css";
import { sekolah } from "@/data/sekolah";

const deskripsi = "Website Resmi SD Negeri Tirtodranan, Kabupaten Purworejo, Jawa Tengah. Sekolah Ramah Anak, Berbasis Karakter & Teknologi Digital.";
export const metadata: Metadata = {
  metadataBase: new URL(sekolah.url),
  title: "SD Negeri Tirtodranan Purworejo - Sekolah Unggulan Berkarakter 2027",
  description: deskripsi,
  openGraph: { title: "SD Negeri Tirtodranan Purworejo - Sekolah Unggulan Berkarakter 2027", description: deskripsi, locale: "id_ID", type: "website", images: [sekolah.hero.foto] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Fredoka:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
      </head>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
