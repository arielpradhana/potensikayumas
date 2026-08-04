import { useState } from "react";
import { Link } from "react-router";
import {
  MapPin,
  Coffee,
  ShoppingBag,
  Leaf,
  Map,
  ArrowRight,
  Phone,
  ExternalLink,
} from "lucide-react";
import { UMKM_PRODUCTS, AGROWISATA_ITEMS } from "../data";

const HERO_IMAGE =
  "https://6a6f5c9979cf0d03aee7aa19.imgix.net/WISATA TEBING.png?auto=compress";
const MAP_BG =
  "https://images.unsplash.com/photo-1557445796-184d83fc49b9?w=1600&h=600&fit=crop&auto=format";
const QUICK_LINKS = [
  { Icon: ShoppingBag, label: "Katalog UMKM", to: "/katalog" },
  { Icon: Coffee, label: "Kopi Kayumas", to: "/katalog" },
  { Icon: Leaf, label: "Agrowisata", to: "/agrowisata" },
  { Icon: Map, label: "Peta Lokasi", to: "/#lokasi" },
];

// Show first 8 products duplicated for the belt
const beltItems = [...UMKM_PRODUCTS, ...UMKM_PRODUCTS];

export default function Home() {
  const [beltPaused, setBeltPaused] = useState(false);

  return (
    <div className="font-body text-foreground bg-background overflow-x-hidden">

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[640px] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={HERO_IMAGE}
            alt="Hamparan sawah hijau Desa Kayumas, Situbondo"
            className="hero-img absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Top dark gradient for navbar readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-transparent" />

        {/* Bottom fade: image → page background */}
        <div
          className="absolute bottom-0 left-0 right-0 h-56 pointer-events-none"
          style={{
            background: "linear-gradient(to top, #F2EEE4 0%, #F2EEE4 5%, transparent 100%)",
          }}
        />

        <div className="relative z-10 text-center pb-36 px-6">
          <div className="mb-5 inline-flex items-center gap-2">
            <div className="w-8 h-px bg-[#C49A2F]" />
            <span className="text-[#C49A2F] text-xs font-bold tracking-[0.35em] uppercase">
              Desa Kayumas · Situbondo · Jawa Timur
            </span>
            <div className="w-8 h-px bg-[#C49A2F]" />
          </div>
          <h1 className="font-display italic text-white font-black leading-none mb-5 drop-shadow-2xl text-[clamp(4.5rem,13vw,10rem)]">
            Kayumas
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-md mx-auto mb-10 font-light tracking-wide">
            Sinergi Kayumas Menuju Sejahtera
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              to="/katalog"
              className="bg-[#C49A2F] text-[#1A0E08] font-bold px-8 py-3.5 rounded-full hover:bg-[#D4AA3F] transition-all hover:scale-105 shadow-xl text-sm"
            >
              Jelajahi Katalog UMKM
            </Link>
            <a
              href="#lokasi"
              className="border border-white/40 text-white font-medium px-8 py-3.5 rounded-full hover:bg-white/10 transition-all backdrop-blur-sm text-sm"
            >
              Temukan Lokasi
            </a>
          </div>
        </div>
      </section>

      {/* ── QUICK LINKS ────────────────────────────────────────────────────── */}
      <section className="bg-card shadow-lg relative z-10 border-b border-border -mt-2">
        <div className="max-w-5xl mx-auto px-6 py-9">
          <div className="grid grid-cols-4 gap-2 md:gap-6">
            {QUICK_LINKS.map(({ Icon, label, to }) => (
              <Link
                key={label}
                to={to}
                className="flex flex-col items-center gap-3 group cursor-pointer"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-muted border-2 border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-sm float-anim">
                  <Icon
                    size={22}
                    className="text-primary group-hover:text-primary-foreground transition-colors duration-300"
                  />
                </div>
                <span className="text-[10px] md:text-xs font-bold text-center text-secondary leading-tight">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── UMKM BELT ──────────────────────────────────────────────────────── */}
      <section id="umkm" className="bg-background py-20 relative overflow-hidden">
        <div className="blob-gold absolute -right-48 top-0 w-[500px] h-[500px] rounded-full pointer-events-none" />
        <div className="blob-green absolute -left-32 bottom-0 w-[400px] h-[400px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 mb-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase block mb-2">
                PRODUK LOKAL
              </span>
              <h2 className="font-display italic text-foreground font-black leading-none text-[clamp(2.5rem,6vw,4rem)]">
                Katalog UMKM
              </h2>
              <p className="text-muted-foreground mt-3 max-w-lg text-sm leading-relaxed">
                Produk unggulan dari pelaku usaha lokal Desa Kayumas. Arahkan kursor ke produk untuk
                melihat lebih jelas — klik untuk detail lengkap.
              </p>
            </div>
            <Link
              to="/katalog"
              className="hidden md:flex items-center gap-2 text-primary font-bold text-sm border-b-2 border-accent pb-1 hover:text-accent transition-colors whitespace-nowrap"
            >
              Semua Produk <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div
          className="overflow-hidden cursor-pointer relative z-10"
          onMouseEnter={() => setBeltPaused(true)}
          onMouseLeave={() => setBeltPaused(false)}
        >
          <div
            className={`flex gap-5 ${beltPaused ? "belt-paused" : "belt-animate"}`}
            style={{ width: "max-content", paddingLeft: "20px" }}
          >
            {beltItems.map((product, idx) => (
              <Link
                key={`${product.id}-${idx}`}
                to={`/umkm/${product.slug}`}
                className="umkm-card flex-shrink-0 w-64 md:w-72 group"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="umkm-img w-full h-full object-cover"
                  />
                  <div className="umkm-reveal absolute inset-0 bg-primary/25 flex items-center justify-center">
                    <span className="bg-white/95 text-primary text-xs font-bold px-4 py-2 rounded-full shadow">
                      Lihat Detail
                    </span>
                  </div>
                </div>
                <div className="mt-3 px-1">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-accent block mb-0.5">
                    {product.category}
                  </span>
                  <h3 className="font-semibold text-foreground text-sm leading-snug group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{product.owner}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="text-center mt-10 md:hidden">
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-7 py-3 rounded-full text-sm"
          >
            Lihat Semua Produk <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ── AGROWISATA TEASER ──────────────────────────────────────────────── */}
      <section id="agrowisata" className="py-24 bg-background relative overflow-hidden">
        <div className="blob-green absolute right-0 top-1/2 w-[700px] h-[700px] translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
            <div>
              <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase block mb-3">
                WISATA ALAM
              </span>
              <h2 className="font-display italic text-foreground font-black leading-tight mb-6 text-[clamp(2.5rem,5vw,3.5rem)]">
                Agro­wisata
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                Sepanjang tahun, Kayumas menyambut wisatawan dengan pengalaman alam dan pertanian
                yang otentik — kebun kopi bersejarah, hamparan sawah, dan kegiatan panen bersama
                petani lokal.
              </p>
              <Link
                to="/agrowisata"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-7 py-3.5 rounded-full hover:bg-[#254D33] transition-colors shadow-md text-sm"
              >
                Lihat Semua Destinasi
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {AGROWISATA_ITEMS.map((item, idx) => (
                <Link
                  key={item.id}
                  to="/agrowisata"
                  className={`rounded-2xl overflow-hidden group cursor-pointer shadow-md ${
                    idx === 0 ? "col-span-2 h-60" : "h-48"
                  }`}
                >
                  <div className="relative h-full">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <span className="text-[9px] font-bold tracking-widest uppercase text-[#C49A2F] block mb-1">
                        {item.tag}
                      </span>
                      <h3 className="text-white font-semibold text-sm leading-snug">{item.title}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PETA LOKASI ────────────────────────────────────────────────────── */}
      <section id="lokasi" className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={MAP_BG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#0A1F10]/85" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C49A2F] text-xs font-bold tracking-[0.3em] uppercase block mb-3">
                TEMUKAN KAMI
              </span>
              <h2 className="font-display italic text-white font-black leading-tight mb-6 text-[clamp(2.5rem,5vw,3.5rem)]">
                Lokasi Desa
              </h2>
              <p className="text-white/65 text-sm leading-relaxed mb-6">
                Desa Kayumas terletak di Kecamatan Arjasa, Kabupaten Situbondo, Jawa Timur. Berada
                di ketinggian 600–1000 mdpl dengan akses jalan yang baik dari pusat kota Situbondo
                (±45 menit).
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { Icon: MapPin, text: "Desa Kayumas, Kec. Arjasa, Kab. Situbondo, Jawa Timur" },
                  { Icon: Phone, text: "+62 822 4768 4336 (Contact Person Perangkat Desa)" },
                ].map(({ Icon, text }, i) => (
                  <div key={i} className="flex items-start gap-3 text-white/60 text-sm">
                    <Icon size={15} className="text-[#C49A2F] mt-0.5 flex-shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
              <a
                href="https://maps.google.com/search?q=Desa+Kayumas+Arjasa+Situbondo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C49A2F] text-[#1A0E08] font-bold px-7 py-3.5 rounded-full hover:bg-[#D4AA3F] transition-colors shadow-lg text-sm"
              >
                <ExternalLink size={15} /> Buka Google Maps
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl h-72 bg-[#1D4A2B]/50 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C49A2F]/20 flex items-center justify-center">
                <MapPin size={24} className="text-[#C49A2F]" />
              </div>
              <div className="text-center">
                <p className="text-white font-semibold">Desa Kayumas</p>
                <p className="text-white/50 text-xs mt-1">Kec. Arjasa · Kab. Situbondo · Jawa Timur</p>
                <p className="text-white/35 text-xs mt-0.5">7°54′26″S 114°08′60″E · ±700–1600 mdpl</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Desa+Kayumas+Situbondo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#C49A2F] border border-[#C49A2F]/40 px-5 py-2 rounded-full hover:bg-[#C49A2F]/10 transition-colors"
              >
                Lihat di Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
