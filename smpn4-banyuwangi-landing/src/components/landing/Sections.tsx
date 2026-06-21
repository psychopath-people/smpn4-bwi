import {
  GraduationCap, Users, Trophy, BookOpen, Building2, ArrowRight, Check,
  Cpu, Library, Clapperboard, BookMarked, Leaf, Sparkles, Calendar, FileText,
  Megaphone, ListChecks, Download, Laptop, Tent, Shield, HeartPulse, Dumbbell,
  CircleDot, Volleyball, Music2, Bot, Languages, Newspaper, Medal, Palette,
  Award, Microscope, MonitorPlay, Building, BookOpenCheck, Stethoscope,
  MapPinned, Car, UtensilsCrossed, Star, Quote, Phone, Mail, MapPin, Clock,
  MessageCircle, Send, Facebook, Instagram, Youtube, ChevronRight, Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Counter } from "./Counter";
import schoolImg from "@/assets/school-building.jpg";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

function SectionHeader({ eyebrow, title, desc, center = true }: { eyebrow: string; title: string; desc?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl mb-12", center && "mx-auto text-center")}>
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
        <Sparkles className="size-3" /> {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-foreground">{title}</h2>
      {desc && <p className="mt-3 text-muted-foreground leading-relaxed">{desc}</p>}
    </div>
  );
}

/* ───────── Stats ───────── */
export function Stats() {
  const items = [
    { icon: GraduationCap, label: "Jumlah Siswa", value: 980, suffix: "+", color: "text-secondary" },
    { icon: Users, label: "Guru & Staff", value: 64, suffix: "", color: "text-primary" },
    { icon: Trophy, label: "Prestasi", value: 142, suffix: "+", color: "text-accent" },
    { icon: BookOpen, label: "Ekstrakurikuler", value: 18, suffix: "", color: "text-success" },
  ];
  return (
    <section className="py-16 -mt-10 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {items.map((it) => (
            <div key={it.label} className="glass rounded-3xl p-6 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
              <it.icon className={cn("size-8 mb-3", it.color)} />
              <div className="text-3xl font-display font-extrabold text-foreground">
                <Counter to={it.value} suffix={it.suffix} />
              </div>
              <div className="text-sm text-muted-foreground mt-1">{it.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── About ───────── */
export function About() {
  return (
    <section id="profil" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="absolute -inset-4 gradient-hero rounded-3xl opacity-15 blur-2xl" />
          <img
            src={schoolImg}
            alt="Gedung SMP Negeri 4 Banyuwangi"
            loading="lazy"
            width={1280} height={896}
            className="relative w-full h-[420px] object-cover rounded-3xl shadow-elegant"
          />
          <div className="absolute -bottom-6 -right-4 glass rounded-2xl p-4 shadow-soft hidden sm:block">
            <div className="flex items-center gap-3">
              <Award className="size-8 text-accent" />
              <div>
                <div className="text-xs text-muted-foreground">Akreditasi</div>
                <div className="font-bold text-primary">A — Unggul</div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-secondary">Tentang Kami</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">Tentang SMP Negeri 4 Banyuwangi</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            SMP Negeri 4 Banyuwangi adalah sekolah menengah pertama negeri yang berkomitmen
            menyelenggarakan pendidikan bermutu. Dengan lingkungan belajar yang nyaman, fasilitas
            lengkap, dan tenaga pendidik profesional, kami membangun karakter peserta didik
            yang siap menghadapi tantangan global.
          </p>
          <ul className="mt-6 space-y-3">
            {["Guru bersertifikasi & profesional", "Fasilitas modern & ramah lingkungan", "Pembelajaran berbasis teknologi", "Pembinaan karakter & spiritual"].map(t => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 grid place-items-center size-6 rounded-full bg-success/15 text-success"><Check className="size-3.5" /></span>
                <span className="text-foreground/85">{t}</span>
              </li>
            ))}
          </ul>
          <Button className="mt-8 gradient-hero text-primary-foreground rounded-full px-6 border-0 shadow-soft hover:shadow-elegant">
            Selengkapnya <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ───────── Vision Mission ───────── */
export function VisionMission() {
  const misi = [
    "Meningkatkan kualitas pembelajaran.",
    "Mengembangkan karakter peserta didik.",
    "Menumbuhkan budaya disiplin.",
    "Mengembangkan potensi akademik.",
    "Mengembangkan bakat non akademik.",
    "Pemanfaatan teknologi digital.",
    "Meningkatkan kepedulian lingkungan.",
  ];
  return (
    <section className="py-20 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Visi & Misi" title="Arah & Komitmen Sekolah" />
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="relative rounded-3xl p-8 gradient-hero text-primary-foreground shadow-elegant overflow-hidden">
            <div className="absolute -top-12 -right-12 size-48 rounded-full bg-accent/30 blur-2xl" />
            <Sparkles className="size-8 text-accent" />
            <h3 className="mt-4 text-2xl font-bold">VISI</h3>
            <p className="mt-4 text-primary-foreground/90 leading-relaxed text-lg">
              "Mewujudkan peserta didik yang beriman, berkarakter, unggul dalam prestasi, berbudaya,
              peduli lingkungan, serta mampu bersaing di era digital."
            </p>
          </div>
          <div className="rounded-3xl p-8 bg-card shadow-soft border border-border">
            <Award className="size-8 text-accent" />
            <h3 className="mt-4 text-2xl font-bold text-primary">MISI</h3>
            <ol className="mt-4 space-y-3">
              {misi.map((m, i) => (
                <li key={m} className="flex gap-3">
                  <span className="grid place-items-center size-7 shrink-0 rounded-lg bg-primary/10 text-primary text-sm font-bold">{i + 1}</span>
                  <span className="text-foreground/85 pt-0.5">{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Programs ───────── */
export function Programs() {
  const items = [
    { icon: BookMarked, title: "Kurikulum Merdeka", desc: "Pembelajaran berdiferensiasi yang berpusat pada peserta didik." },
    { icon: Cpu, title: "Laboratorium Komputer", desc: "Lab modern lengkap untuk literasi digital & coding." },
    { icon: Library, title: "Perpustakaan Digital", desc: "Akses ribuan buku digital kapan saja, di mana saja." },
    { icon: Clapperboard, title: "Kelas Multimedia", desc: "Pembelajaran interaktif dengan teknologi audio-visual." },
    { icon: BookOpenCheck, title: "Tahfidz", desc: "Pembinaan hafalan Al-Qur'an untuk siswa muslim." },
    { icon: Leaf, title: "Adiwiyata", desc: "Sekolah berbudaya lingkungan & berkelanjutan." },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Program Unggulan" title="Program Unggulan Sekolah" desc="Beragam program untuk mengembangkan potensi akademik, karakter, dan keterampilan abad 21." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(it => (
            <div key={it.title} className="group relative rounded-3xl p-7 bg-card border border-border hover:border-primary/20 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
              <div className="size-14 rounded-2xl grid place-items-center gradient-hero text-primary-foreground shadow-soft group-hover:scale-110 transition-transform">
                <it.icon className="size-7" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
              <ChevronRight className="absolute top-7 right-7 size-5 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Academic ───────── */
export function Academic() {
  const items = [
    { icon: Calendar, title: "Kalender Akademik", desc: "Jadwal kegiatan & libur sekolah tahun ajaran." },
    { icon: ListChecks, title: "Jadwal Pelajaran", desc: "Jadwal mingguan setiap kelas & rombel." },
    { icon: Megaphone, title: "Pengumuman", desc: "Informasi terkini dari pihak sekolah." },
    { icon: FileText, title: "Agenda Sekolah", desc: "Agenda kegiatan & program sekolah." },
    { icon: Download, title: "Download Modul", desc: "Materi pembelajaran & modul ajar." },
    { icon: Laptop, title: "E-Learning", desc: "Platform pembelajaran daring terpadu." },
  ];
  return (
    <section id="akademik" className="py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Akademik" title="Informasi Akademik" desc="Akses cepat ke seluruh kebutuhan akademik siswa, guru, dan orang tua." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(it => (
            <div key={it.title} className="rounded-2xl p-6 bg-card border border-border shadow-soft hover:shadow-elegant transition-all">
              <div className="flex items-start gap-4">
                <span className="grid place-items-center size-12 rounded-xl bg-secondary/10 text-secondary"><it.icon className="size-6" /></span>
                <div className="min-w-0">
                  <h3 className="font-bold text-foreground">{it.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{it.desc}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="mt-4 rounded-full border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground">
                Buka <ArrowRight className="size-3.5" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Extracurricular ───────── */
export function Extracurricular() {
  const items = [
    { icon: Tent, name: "Pramuka" },
    { icon: Shield, name: "Paskibra" },
    { icon: HeartPulse, name: "PMR" },
    { icon: CircleDot, name: "Basket" },
    { icon: Volleyball, name: "Voli" },
    { icon: Dumbbell, name: "Futsal" },
    { icon: Palette, name: "Tari" },
    { icon: Music2, name: "Musik" },
    { icon: Bot, name: "Robotik" },
    { icon: Languages, name: "English Club" },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Ekstrakurikuler" title="Wadah Pengembangan Bakat" desc="Pilih ekstrakurikuler favoritmu dan kembangkan minat serta bakat di luar kelas." />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {items.map(it => (
            <div key={it.name} className="group rounded-2xl p-5 bg-card border border-border text-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all hover:-translate-y-1 shadow-soft">
              <div className="size-14 mx-auto rounded-2xl grid place-items-center bg-primary/10 text-primary group-hover:bg-white/15 group-hover:text-primary-foreground transition-colors">
                <it.icon className="size-7" />
              </div>
              <div className="mt-3 font-semibold">{it.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── News ───────── */
export function News() {
  const items = [
    { cat: "Prestasi", date: "12 Jun 2026", title: "Siswa SMPN 4 Raih Juara 1 Olimpiade Sains Nasional", desc: "Tim olimpiade sains kembali mengharumkan nama sekolah di tingkat nasional.", grad: "from-primary to-secondary" },
    { cat: "Kegiatan", date: "05 Jun 2026", title: "Peringatan Hari Lingkungan Hidup di Sekolah Adiwiyata", desc: "Aksi tanam pohon serentak oleh seluruh warga sekolah.", grad: "from-success to-secondary" },
    { cat: "Akademik", date: "28 Mei 2026", title: "Workshop Kurikulum Merdeka untuk Guru", desc: "Peningkatan kompetensi guru dalam implementasi Kurikulum Merdeka.", grad: "from-accent to-primary" },
  ];
  return (
    <section id="berita" className="py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Berita" title="Berita Terbaru" desc="Ikuti kegiatan, prestasi, dan informasi terkini dari SMP Negeri 4 Banyuwangi." />
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(it => (
            <article key={it.title} className="group rounded-3xl bg-card overflow-hidden shadow-soft hover:shadow-elegant transition-all border border-border">
              <div className={cn("h-48 bg-gradient-to-br relative overflow-hidden", it.grad)}>
                <Newspaper className="absolute right-4 bottom-4 size-24 text-white/15 group-hover:scale-110 transition-transform" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-primary">{it.cat}</span>
              </div>
              <div className="p-6">
                <div className="text-xs text-muted-foreground flex items-center gap-2"><Calendar className="size-3.5" /> {it.date}</div>
                <h3 className="mt-2 text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors">{it.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
                <a href="#" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Baca selengkapnya <ArrowRight className="size-3.5" /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Achievements ───────── */
export function Achievements() {
  const items = [
    { icon: Microscope, title: "Akademik", count: "48 Prestasi", desc: "Olimpiade Sains, Matematika, IPA, IPS tingkat kota hingga nasional.", color: "from-primary to-secondary" },
    { icon: Dumbbell, title: "Olahraga", count: "36 Prestasi", desc: "Atletik, voli, basket, futsal, dan beladiri tingkat regional.", color: "from-success to-accent" },
    { icon: Palette, title: "Seni", count: "28 Prestasi", desc: "Tari tradisional, musik, melukis, dan paduan suara.", color: "from-accent to-secondary" },
    { icon: Medal, title: "Lomba", count: "30 Prestasi", desc: "Lomba pidato, esai, debat, dan robotik antar sekolah.", color: "from-secondary to-primary" },
  ];
  return (
    <section id="prestasi" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Prestasi" title="Capaian Membanggakan" desc="Rangkuman prestasi siswa SMPN 4 Banyuwangi dalam berbagai bidang." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(it => (
            <div key={it.title} className="group relative rounded-3xl p-6 bg-card border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all overflow-hidden">
              <div className={cn("absolute -top-10 -right-10 size-32 rounded-full bg-gradient-to-br opacity-15 blur-2xl group-hover:opacity-30 transition", it.color)} />
              <Trophy className="size-10 text-accent" />
              <h3 className="mt-4 text-lg font-bold">{it.title}</h3>
              <div className="text-sm text-primary font-semibold mt-1">{it.count}</div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Gallery ───────── */
export function Gallery() {
  const items = [
    { h: "h-72", g: "from-primary to-secondary", label: "Upacara Bendera" },
    { h: "h-56", g: "from-success to-secondary", label: "Lab IPA" },
    { h: "h-64", g: "from-accent to-primary", label: "Pentas Seni" },
    { h: "h-72", g: "from-secondary to-success", label: "Olahraga" },
    { h: "h-56", g: "from-primary to-accent", label: "Wisuda" },
    { h: "h-64", g: "from-success to-primary", label: "Adiwiyata" },
    { h: "h-72", g: "from-accent to-secondary", label: "Kelas Multimedia" },
    { h: "h-56", g: "from-secondary to-primary", label: "Pramuka" },
  ];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="galeri" className="py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Galeri" title="Galeri Kegiatan" desc="Momen-momen berharga di SMP Negeri 4 Banyuwangi." />
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {items.map((it, i) => (
            <button
              key={i}
              onClick={() => setOpen(i)}
              className={cn("group block w-full rounded-2xl overflow-hidden relative bg-gradient-to-br shadow-soft hover:shadow-elegant transition-all", it.h, it.g)}
            >
              <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-semibold text-sm">{it.label}</span>
              </div>
              <div className="absolute inset-0 group-hover:scale-110 transition-transform duration-500" />
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div role="dialog" onClick={() => setOpen(null)} className="fixed inset-0 z-[60] bg-black/80 backdrop-blur grid place-items-center p-4 animate-fade-up">
          <div className={cn("w-full max-w-3xl aspect-video rounded-3xl bg-gradient-to-br shadow-elegant", items[open].g)}>
            <div className="h-full grid place-items-center text-white text-2xl font-bold">{items[open].label}</div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ───────── Teachers ───────── */
export function Teachers() {
  const list = [
    { name: "Drs. Ahmad Hidayat, M.Pd", subject: "Kepala Sekolah", initials: "AH" },
    { name: "Siti Nurhaliza, S.Pd", subject: "Matematika", initials: "SN" },
    { name: "Budi Santoso, M.Pd", subject: "Bahasa Inggris", initials: "BS" },
    { name: "Dewi Lestari, S.Pd", subject: "IPA Terpadu", initials: "DL" },
    { name: "Rizal Pratama, S.Kom", subject: "Informatika", initials: "RP" },
    { name: "Maya Anggraini, S.Pd", subject: "Bahasa Indonesia", initials: "MA" },
    { name: "Hendra Wijaya, S.Or", subject: "Penjasorkes", initials: "HW" },
    { name: "Indah Permatasari, S.Pd", subject: "IPS Terpadu", initials: "IP" },
  ];
  return (
    <section id="guru" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Tenaga Pendidik" title="Guru & Staff Profesional" desc="Dipimpin oleh tenaga pendidik berpengalaman dan berdedikasi tinggi." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {list.map(t => (
            <div key={t.name} className="group rounded-3xl p-6 bg-card border border-border shadow-soft hover:shadow-elegant text-center hover:-translate-y-1 transition-all">
              <div className="size-24 mx-auto rounded-2xl grid place-items-center gradient-hero text-primary-foreground text-2xl font-bold shadow-soft group-hover:scale-105 transition-transform">
                {t.initials}
              </div>
              <h3 className="mt-4 font-bold text-foreground leading-tight">{t.name}</h3>
              <div className="text-sm text-secondary font-semibold mt-1">{t.subject}</div>
              <div className="mt-4 flex justify-center gap-2 text-muted-foreground">
                <a href="#" aria-label="Email" className="size-8 grid place-items-center rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"><Mail className="size-4" /></a>
                <a href="#" aria-label="Instagram" className="size-8 grid place-items-center rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"><Instagram className="size-4" /></a>
                <a href="#" aria-label="Twitter" className="size-8 grid place-items-center rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"><Twitter className="size-4" /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Facilities ───────── */
export function Facilities() {
  const items = [
    { icon: MonitorPlay, name: "Smart Classroom" },
    { icon: Microscope, name: "Lab IPA" },
    { icon: Cpu, name: "Lab Komputer" },
    { icon: Building, name: "Masjid" },
    { icon: Library, name: "Perpustakaan" },
    { icon: Stethoscope, name: "UKS" },
    { icon: MapPinned, name: "Lapangan Olahraga" },
    { icon: Car, name: "Area Parkir" },
    { icon: UtensilsCrossed, name: "Kantin Sekolah" },
  ];
  return (
    <section className="py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Fasilitas" title="Fasilitas Sekolah" desc="Lingkungan belajar nyaman dengan fasilitas modern yang mendukung kegiatan akademik & non-akademik." />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
          {items.map(it => (
            <div key={it.name} className="rounded-3xl p-6 bg-card border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all flex items-center gap-4">
              <span className="size-14 grid place-items-center rounded-2xl gradient-accent text-accent-foreground shrink-0">
                <it.icon className="size-7" />
              </span>
              <div className="min-w-0">
                <h3 className="font-bold text-foreground">{it.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Tersedia & terawat</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Testimonials ───────── */
export function Testimonials() {
  const items = [
    { name: "Ananda Putri", role: "Siswa Kelas IX", quote: "Belajar di SMPN 4 sangat menyenangkan. Guru-gurunya inspiratif dan fasilitasnya lengkap.", initials: "AP" },
    { name: "Bapak Sutrisno", role: "Orang Tua Siswa", quote: "Komunikasi sekolah dengan orang tua sangat baik. Anak saya berkembang pesat di sini.", initials: "BS" },
    { name: "Galih Ramadhan", role: "Alumni 2018", quote: "Pondasi karakter dan akademik dari SMPN 4 sangat membantu saya hingga ke jenjang berikutnya.", initials: "GR" },
  ];
  const [idx, setIdx] = useState(0);
  const it = items[idx];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Testimoni" title="Apa Kata Mereka" />
        <div className="max-w-3xl mx-auto rounded-3xl p-8 sm:p-12 bg-card border border-border shadow-soft relative">
          <Quote className="absolute top-6 right-6 size-16 text-primary/10" />
          <p className="text-xl sm:text-2xl leading-relaxed font-display font-medium text-foreground">"{it.quote}"</p>
          <div className="mt-6 flex items-center gap-4">
            <div className="size-14 rounded-2xl grid place-items-center gradient-hero text-primary-foreground font-bold">{it.initials}</div>
            <div className="min-w-0">
              <div className="font-bold text-foreground">{it.name}</div>
              <div className="text-sm text-muted-foreground">{it.role}</div>
            </div>
            <div className="ml-auto flex gap-1 text-accent">
              {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                aria-label={`Testimoni ${i + 1}`}
                onClick={() => setIdx(i)}
                className={cn("h-2 rounded-full transition-all", i === idx ? "w-8 bg-primary" : "w-2 bg-border")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── PPDB ───────── */
export function PPDB() {
  return (
    <section id="ppdb" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] p-8 sm:p-14 gradient-hero text-primary-foreground shadow-elegant">
          <div className="absolute -top-20 -right-20 size-80 rounded-full bg-accent/30 blur-3xl animate-blob" />
          <div className="absolute -bottom-32 -left-20 size-80 rounded-full bg-white/10 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                <Sparkles className="size-3.5 text-accent" /> Tahun Ajaran 2026/2027
              </span>
              <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight">
                Penerimaan Peserta Didik Baru
              </h2>
              <p className="mt-4 text-primary-foreground/85 text-lg max-w-lg">
                Bergabunglah bersama keluarga besar SMP Negeri 4 Banyuwangi. Daftar online, mudah,
                cepat, dan gratis.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-6 shadow-elegant">
                  Daftar Online <ArrowRight className="size-4" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-6 bg-white/10 border-white/30 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground">
                  <Download className="size-4" /> Download Brosur
                </Button>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: ListChecks, title: "Persyaratan", desc: "Ijazah SD/MI, Akta Lahir, KK, Pas Foto." },
                { icon: Calendar, title: "Jadwal", desc: "Pendaftaran: 1 — 30 Juni 2026" },
                { icon: Award, title: "Seleksi", desc: "Berdasarkan zonasi, prestasi & afirmasi." },
                { icon: FileText, title: "Pengumuman", desc: "10 Juli 2026 via website resmi." },
              ].map(c => (
                <div key={c.title} className="rounded-2xl p-5 glass-dark border-white/15">
                  <c.icon className="size-6 text-accent" />
                  <h3 className="mt-2 font-bold">{c.title}</h3>
                  <p className="text-sm text-primary-foreground/80 mt-1">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function FAQ() {
  const items = [
    { q: "Bagaimana alur pendaftaran PPDB?", a: "Pendaftaran dilakukan secara online melalui website resmi sekolah. Pelajari panduan lengkap di halaman PPDB, lengkapi berkas, dan ikuti seleksi sesuai jadwal." },
    { q: "Apakah sekolah menyediakan seragam?", a: "Ya, sekolah memfasilitasi pengadaan seragam dengan harga terjangkau. Detail jenis seragam akan diinformasikan pasca pendaftaran." },
    { q: "Apa saja fasilitas yang tersedia?", a: "Smart classroom, lab komputer, lab IPA, perpustakaan digital, masjid, UKS, lapangan olahraga, kantin, dan area parkir luas." },
    { q: "Kurikulum apa yang digunakan?", a: "SMPN 4 Banyuwangi menerapkan Kurikulum Merdeka dengan pembelajaran berdiferensiasi yang berpusat pada peserta didik." },
    { q: "Ekstrakurikuler apa saja yang tersedia?", a: "Tersedia 18+ ekstrakurikuler: Pramuka, Paskibra, PMR, Basket, Voli, Futsal, Tari, Musik, Robotik, English Club, dan lainnya." },
  ];
  return (
    <section className="py-24 bg-muted/40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader eyebrow="FAQ" title="Pertanyaan Yang Sering Diajukan" />
        <Accordion type="single" collapsible className="space-y-3">
          {items.map((it, i) => (
            <AccordionItem key={i} value={`q${i}`} className="rounded-2xl border border-border bg-card px-5 shadow-soft">
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">{it.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{it.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ───────── Contact ───────── */
export function Contact() {
  return (
    <section id="kontak" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader eyebrow="Kontak" title="Hubungi Kami" desc="Kami siap menjawab pertanyaan Anda seputar sekolah dan PPDB." />
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl overflow-hidden shadow-soft border border-border h-[420px]">
            <iframe
              title="Lokasi SMP Negeri 4 Banyuwangi"
              src="https://www.google.com/maps?q=SMP+Negeri+4+Banyuwangi&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="space-y-4">
            {[
              { icon: MapPin, title: "Alamat", desc: "Jl. Letkol Istiqlah No.42, Banyuwangi, Jawa Timur 68422" },
              { icon: Phone, title: "Telepon", desc: "(0333) 421234" },
              { icon: Mail, title: "Email", desc: "info@smpn4-banyuwangi.sch.id" },
              { icon: Clock, title: "Jam Operasional", desc: "Senin — Jumat · 07:00 — 15:30 WIB" },
            ].map(c => (
              <div key={c.title} className="rounded-2xl p-5 bg-card border border-border shadow-soft flex items-start gap-4">
                <span className="size-12 grid place-items-center rounded-xl bg-primary/10 text-primary shrink-0"><c.icon className="size-6" /></span>
                <div className="min-w-0">
                  <h3 className="font-bold text-foreground">{c.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{c.desc}</p>
                </div>
              </div>
            ))}
            <Button asChild size="lg" className="w-full bg-success text-success-foreground hover:bg-success/90 rounded-2xl shadow-soft">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
                <MessageCircle className="size-5" /> Chat via WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Newsletter + Footer ───────── */
export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-8 mt-12 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 size-96 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Newsletter */}
        <div className="rounded-3xl p-8 sm:p-10 glass-dark border border-white/15 mb-16 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-2xl font-bold">Berlangganan Buletin Sekolah</h3>
            <p className="text-primary-foreground/75 mt-2">Dapatkan info terbaru tentang berita, prestasi, dan pengumuman.</p>
          </div>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="Alamat email kamu"
              className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-white/95 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl px-5">
              <Send className="size-4" /> Kirim
            </Button>
          </form>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center size-11 rounded-xl bg-white/15"><GraduationCap className="size-6" /></span>
              <div>
                <div className="font-display font-bold">SMPN 4 Banyuwangi</div>
                <div className="text-xs text-primary-foreground/70 uppercase tracking-widest">Sekolah Berkarakter</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/75 leading-relaxed">
              Mewujudkan generasi berkarakter, berprestasi, dan berwawasan global melalui pendidikan berkualitas.
            </p>
            <div className="mt-5 flex gap-2">
              {[Facebook, Instagram, Youtube, Twitter].map((I, i) => (
                <a key={i} href="#" aria-label="Sosial media" className="size-10 grid place-items-center rounded-xl bg-white/10 hover:bg-accent hover:text-accent-foreground transition-colors">
                  <I className="size-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {["Beranda", "Profil", "PPDB", "Berita", "Kontak"].map(l => (
                <li key={l}><a href="#" className="hover:text-accent transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Akademik</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {["Kalender", "Jadwal", "E-Learning", "Modul", "Pengumuman"].map(l => (
                <li key={l}><a href="#" className="hover:text-accent transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Kontak</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex gap-2"><MapPin className="size-4 shrink-0 mt-0.5" /> Jl. Letkol Istiqlah No.42, Banyuwangi</li>
              <li className="flex gap-2"><Phone className="size-4 shrink-0 mt-0.5" /> (0333) 421234</li>
              <li className="flex gap-2"><Mail className="size-4 shrink-0 mt-0.5" /> info@smpn4-banyuwangi.sch.id</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row gap-3 justify-between items-center text-sm text-primary-foreground/70">
          <div>© {new Date().getFullYear()} SMP Negeri 4 Banyuwangi. All rights reserved.</div>
          <div>Didukung oleh komitmen pendidikan berkualitas.</div>
        </div>
      </div>
    </footer>
  );
}

/* ───────── Announcement Bar (running text) ───────── */
export function AnnouncementBar() {
  const text = "📢 PPDB Tahun Ajaran 2026/2027 telah dibuka — Daftar sekarang!  •  🏆 Siswa SMPN 4 Juara 1 Olimpiade Sains Nasional  •  🌱 Sekolah Adiwiyata Tingkat Nasional  •  📚 Kurikulum Merdeka diterapkan penuh  •  ";
  return (
    <div className="bg-primary text-primary-foreground py-2 text-sm overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        <span className="px-4">{text.repeat(2)}</span>
        <span className="px-4">{text.repeat(2)}</span>
      </div>
    </div>
  );
}

/* ───────── Floating Buttons ───────── */
export function FloatingButtons() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
        className="size-14 grid place-items-center rounded-full bg-success text-success-foreground shadow-elegant hover:scale-110 transition-transform animate-float"
      >
        <MessageCircle className="size-6" />
      </a>
      {show && (
        <button
          aria-label="Kembali ke atas"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="size-12 grid place-items-center rounded-full bg-primary text-primary-foreground shadow-elegant hover:scale-110 transition-transform"
        >
          <ArrowRight className="size-5 -rotate-90" />
        </button>
      )}
    </div>
  );
}
