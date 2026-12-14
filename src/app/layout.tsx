import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "LoqopedPRO — Loqopedik qiymətləndirmədə yeni rəqəmsal yanaşma",
  description:
    "Uşaqlar üzrə nitq inkişafı, dislaliya, disleksiya, disqrafiya, diskalkuliya və fonematik qavrama üzrə rəqəmsal qiymətləndirmə, nəticələrin təhlili və fərdi inkişaf istiqamətlərinin müəyyənləşdirilməsi.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="az">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="paper-grain min-h-screen">{children}</body>
    </html>
  );
}
