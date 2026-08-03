import { useState } from "react";
import { Link } from "react-router";
import { Search, ArrowRight } from "lucide-react";
import { UMKM_PRODUCTS } from "../data";

const CATEGORIES = ["Semua", "Kuliner", "Kopi", "Kerajinan", "Pertanian"];

const HERO_BG =
  "https://images.unsplash.com/photo-1557703913-d2b0cbf82722?w=1600&h=500&fit=crop&auto=format";

export default function Katalog() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [search, setSearch] = useState("");

  const filtered = UMKM_PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "Semua" || p.category === activeCategory;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.owner.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="font-body text-foreground bg-background min-h-screen">
      {/* ── PAGE HERO ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_BG} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="blob-gold absolute right-0 top-0 w-[500px] h-[500px] translate-x-1/2 -translate-y-1/4 rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 z-10">
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase block mb-3 anim-in">
            DESA KAYUMAS
          </span>
          <h1 className="font-display italic text-foreground font-black leading-none mb-4 text-[clamp(3rem,7vw,5.5rem)] anim-in-delay-1">
            Katalog UMKM
          </h1>
          <p className="text-muted-foreground max-w-xl text-sm leading-relaxed anim-in-delay-2">
            Temukan produk-produk terbaik dari para pelaku usaha lokal Desa Kayumas. Dari kuliner
            khas, kopi arabika dan robusta, hingga kerajinan tangan bernilai tinggi.
          </p>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <section className="bg-card border-y border-border sticky top-[60px] z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Category filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-56">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Cari produk atau pemilik…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-4 py-2 rounded-full border border-border bg-background text-xs placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>
      </section>

      {/* ── PRODUCT GRID ── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-muted-foreground">
            <p className="text-lg font-semibold">Produk tidak ditemukan</p>
            <p className="text-sm mt-1">Coba kata kunci atau kategori lain</p>
          </div>
        ) : (
          <>
            <p className="text-muted-foreground text-xs mb-8 font-medium">
              Menampilkan {filtered.length} produk
              {activeCategory !== "Semua" ? ` — kategori ${activeCategory}` : ""}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
              {filtered.map((product) => (
                <Link
                  key={product.id}
                  to={`/umkm/${product.slug}`}
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-muted mb-3 shadow-sm">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/15 transition-colors duration-300" />
                    <div className="absolute top-3 left-3">
                      <span className="bg-primary/90 text-primary-foreground text-[9px] font-bold px-2.5 py-1 rounded-full tracking-wider">
                        {product.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-white/90 text-primary text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5">
                        Detail <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground text-sm leading-snug mb-0.5 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground text-xs">{product.owner}</p>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
