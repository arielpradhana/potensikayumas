import { Link } from "react-router";
import { MapPin, Clock, Users } from "lucide-react";
import { AGROWISATA_ITEMS } from "../data";

const HERO_BG =
  "https://6a6f5c9979cf0d03aee7aa19.imgix.net/KAYUMASSS.png?auto=compress";

const TIPS = [
  { Icon: Clock, label: "Waktu Terbaik", text: "Pagi hari pukul 05.30–09.00 untuk panorama terbaik" },
  { Icon: MapPin, label: "Lokasi", text: "Desa Kayumas, Kec. Arjasa, Situbondo — ±700 mdpl" },
  { Icon: Users, label: "Kapasitas", text: "Maks. 20 orang per sesi untuk Panen Bersama" },
];

export default function Agrowisata() {
  return (
    <div className="font-body text-foreground bg-background min-h-screen">

      {/* ── PAGE HERO ── */}
      <section className="relative h-[70vh] min-h-[480px] flex items-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={HERO_BG}
            alt="Kebun kopi heritage Kayumas"
            className="hero-img w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#F2EEE4]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <span className="text-[#C49A2F] text-xs font-bold tracking-[0.3em] uppercase block mb-3">
            WISATA ALAM · DESA KAYUMAS
          </span>
          <h1 className="font-display italic text-foreground font-black leading-none text-[clamp(3rem,8vw,6rem)]">
            Agrowisata
          </h1>
          <p className="text-foreground/70 max-w-lg text-sm leading-relaxed mt-3">
            Pengalaman alam dan pertanian otentik di Desa Kayumas — kebun kopi bersejarah,
            panorama sawah, dan panen bersama petani lokal.
          </p>
        </div>
      </section>

      {/* ── TIPS BAR ── */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TIPS.map(({ Icon, label, text }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-accent mb-0.5">{label}</p>
                  <p className="text-foreground text-sm">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DESTINATIONS ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="space-y-20">
          {AGROWISATA_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                idx % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-5 left-5">
                  <span className="bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1.5 rounded-full tracking-wider shadow">
                    {item.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div>
                <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase block mb-3">
                  DESTINASI {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display italic text-foreground font-black leading-tight mb-5 text-[clamp(2rem,4vw,3rem)]">
                  {item.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.longDescription}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section className="bg-primary py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display italic text-primary-foreground font-black text-4xl md:text-5xl mb-5">
            Siap berkunjung?
          </h2>
          <p className="text-primary-foreground/70 text-sm leading-relaxed mb-8">
            Hubungi kami untuk informasi lebih lanjut, reservasi, atau kunjungan rombongan.
            Kami dengan senang hati membantu merencanakan kunjungan terbaik Anda ke Kayumas.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C49A2F] text-[#1A0E08] font-bold px-8 py-3.5 rounded-full hover:bg-[#D4AA3F] transition-all text-sm shadow-lg"
            >
              Hubungi via WhatsApp
            </a>
            <Link
              to="/katalog"
              className="border-2 border-primary-foreground/40 text-primary-foreground font-medium px-8 py-3.5 rounded-full hover:bg-primary-foreground/10 transition-all text-sm"
            >
              Lihat Katalog UMKM
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
