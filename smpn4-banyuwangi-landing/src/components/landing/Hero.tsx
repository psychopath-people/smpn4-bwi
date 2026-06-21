import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-students.png";

export function Hero() {
  return (
    <section id="beranda" className="relative pt-32 pb-20 overflow-hidden">
      {/* Animated blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 size-[480px] rounded-full bg-secondary/25 blur-3xl animate-blob" />
        <div className="absolute top-40 -right-20 size-[420px] rounded-full bg-accent/30 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-0 left-1/3 size-[360px] rounded-full bg-primary/20 blur-3xl animate-blob" style={{ animationDelay: "6s" }} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-semibold text-primary border border-primary/15">
            <Sparkles className="size-3.5 text-accent" />
            Sekolah Adiwiyata · Akreditasi A
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-foreground">
            Mewujudkan Generasi{" "}
            <span className="bg-clip-text text-transparent gradient-hero">Berkarakter</span>,{" "}
            <span className="text-accent">Berprestasi</span>, & Berwawasan Global
          </h1>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            SMP Negeri 4 Banyuwangi berkomitmen memberikan pendidikan berkualitas dengan
            mengembangkan karakter, prestasi akademik, teknologi, dan budaya.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="gradient-hero text-primary-foreground rounded-full px-6 shadow-elegant border-0 hover:opacity-95">
              <a href="#profil">Profil Sekolah <ArrowRight className="size-4" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6 border-primary/20 hover:bg-primary/5">
              <a href="#ppdb"><PlayCircle className="size-4" /> PPDB Online</a>
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div><span className="text-2xl font-display font-bold text-primary">25+</span><br />Tahun Pengalaman</div>
            <div className="h-10 w-px bg-border" />
            <div><span className="text-2xl font-display font-bold text-primary">A</span><br />Akreditasi BAN-SM</div>
            <div className="h-10 w-px bg-border" />
            <div><span className="text-2xl font-display font-bold text-primary">98%</span><br />Lulusan Diterima</div>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-6 gradient-hero opacity-10 rounded-[3rem] blur-2xl" />
          <div className="relative animate-float">
            <img
              src={hero}
              alt="Ilustrasi siswa SMP Negeri 4 Banyuwangi sedang belajar"
              width={1024}
              height={1024}
              className="w-full h-auto max-w-lg mx-auto drop-shadow-2xl"
            />
          </div>
          {/* Floating badges */}
          <div className="absolute top-6 -left-2 glass rounded-2xl px-4 py-3 shadow-soft animate-float" style={{ animationDelay: "1s" }}>
            <div className="text-xs text-muted-foreground">Juara Nasional</div>
            <div className="text-sm font-bold text-primary">Olimpiade Sains 2024</div>
          </div>
          <div className="absolute bottom-10 -right-2 glass rounded-2xl px-4 py-3 shadow-soft animate-float" style={{ animationDelay: "2s" }}>
            <div className="text-xs text-muted-foreground">Kurikulum</div>
            <div className="text-sm font-bold text-primary">Merdeka Belajar</div>
          </div>
        </div>
      </div>
    </section>
  );
}
