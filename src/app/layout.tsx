import type { Metadata } from "next";
import { Inter } from "next/font/google"; 
import "./globals.css";
import Navbar from "../components/Navbar"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SobatWisuda - Solusi Skripsi & Jurnal",
  description: "Jasa bimbingan dan pembuatan website untuk mahasiswa akhir.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <Navbar /> 
        <main className="pt-16"> 
          {children}
        </main>
      </body>
    </html>
  );
}