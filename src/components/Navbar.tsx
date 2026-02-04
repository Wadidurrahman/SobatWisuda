import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue text-white font-bold">
            S
          </div>
          <span className="text-xl font-bold text-brand-dark tracking-tight">
            Sobat<span className="text-brand-blue">Wisuda</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#" className="hover:text-brand-blue transition-colors">
            Layanan
          </Link>
          <Link href="#" className="hover:text-brand-blue transition-colors">
            Portofolio
          </Link>
          <Link href="#" className="hover:text-brand-blue transition-colors">
            Harga
          </Link>
          <Link href="#" className="hover:text-brand-blue transition-colors">
            Testimoni
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className="text-brand-blue hover:text-brand-blue/80 hidden sm:flex">
            Masuk
          </Button>
          <Button className="bg-brand-blue hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
            Daftar Sekarang
          </Button>
        </div>

      </div>
    </nav>
  );
}