import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import {
  Stats, About, VisionMission, Programs, Academic, Extracurricular,
  News, Achievements, Gallery, Teachers, Facilities, Testimonials,
  PPDB, FAQ, Contact, Footer, AnnouncementBar, FloatingButtons,
} from "@/components/landing/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SMP Negeri 4 Banyuwangi — Sekolah Berkarakter & Berprestasi" },
      { name: "description", content: "Website resmi SMP Negeri 4 Banyuwangi. Pendidikan berkualitas, karakter unggul, prestasi akademik, dan PPDB Online tahun ajaran 2026/2027." },
      { property: "og:title", content: "SMP Negeri 4 Banyuwangi" },
      { property: "og:description", content: "Mewujudkan generasi berkarakter, berprestasi, dan berwawasan global." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-dvh bg-background">
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <VisionMission />
        <Programs />
        <Academic />
        <Extracurricular />
        <Achievements />
        <News />
        <Gallery />
        <Teachers />
        <Facilities />
        <Testimonials />
        <PPDB />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
