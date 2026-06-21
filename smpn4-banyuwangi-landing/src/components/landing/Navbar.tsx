import { useEffect, useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  ["Beranda", "#beranda"],
  ["Profil", "#profil"],
  ["Akademik", "#akademik"],
  ["Prestasi", "#prestasi"],
  ["Guru", "#guru"],
  ["Galeri", "#galeri"],
  ["PPDB", "#ppdb"],
  ["Berita", "#berita"],
  ["Kontak", "#kontak"],
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div className={cn(
        "mx-auto max-w-7xl px-4 sm:px-6 transition-all",
        scrolled ? "glass rounded-2xl shadow-soft mx-3 sm:mx-6" : "",
      )}>
        <div className="flex items-center justify-between h-14">
          <a href="#beranda" className="flex items-center gap-2.5 group">
            <span className="grid place-items-center size-10 rounded-xl gradient-hero text-primary-foreground shadow-soft group-hover:scale-105 transition-transform">
              <GraduationCap className="size-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-bold text-sm text-primary">SMPN 4</span>
              <span className="text-[10px] tracking-widest uppercase text-muted-foreground">Banyuwangi</span>
            </span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary rounded-lg hover:bg-primary/5 transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex gradient-hero text-primary-foreground shadow-soft hover:opacity-95 hover:shadow-elegant border-0 rounded-full px-5">
              <a href="#ppdb">Daftar PPDB</a>
            </Button>
            <button
              aria-label="Buka menu"
              onClick={() => setOpen(v => !v)}
              className="lg:hidden grid place-items-center size-10 rounded-xl border border-border bg-card"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden pb-4 pt-2 grid grid-cols-2 gap-1 animate-fade-up">
            {NAV.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="px-3 py-2 text-sm font-medium rounded-lg hover:bg-primary/5"
              >
                {label}
              </a>
            ))}
            <Button asChild className="col-span-2 mt-2 gradient-hero text-primary-foreground rounded-full">
              <a href="#ppdb" onClick={() => setOpen(false)}>Daftar PPDB</a>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
