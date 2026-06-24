import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Shell from "../components/layout/Shell";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fantasy Liga Promerica | Costa Rica",
  description: "La plataforma de fútbol fantasy más moderna e interactiva de Costa Rica",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0B1220] text-white font-sans">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
