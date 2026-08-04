import { useState } from "react";
import { Link, useParams } from "react-router";
import { ChevronLeft, MessageCircle, MapPin, ArrowRight, Tag, User } from "lucide-react";
import { UMKM_PRODUCTS } from "../data";

export default function UMKMDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = UMKM_PRODUCTS.find((p) => p.slug === slug);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 bg-background">
        <div className="text-center px-6">
          <h1 className="font-display italic text-4xl font-black text-foreground mb-3">
            Produk tidak ditemukan
          </h1>
          <Link
            to="/katalog"
            className="inline-flex items-center gap-2 text-primary font-bold text-sm"
          >
            <ChevronLeft size={16} /> Kembali ke Katalog
          </Link>
        </div>
      </div>
    );
  }

  const related = UMKM_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);

  const allRelated =
    related.length > 0
      ? related
      : UMKM_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="font-body text-foreground bg-background min-h-screen">

      {/* ── BREADCRUMB ── */}
      <div className="pt-24 pb-0 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">Beranda</Link>
          <span>/</span>
          <Link to="/katalog" className="hover:text-primary transition-colors">Katalog UMKM</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </div>
      </div>

      {/* ── MAIN DETAIL ── */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 items-start">

          {/* Left: image gallery */}
          <div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-muted shadow-xl mb-4">
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute top-5 left-5">
                <span className="bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1.5 rounded-full tracking-wider">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Thumbnail strip */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`relative flex-1 aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      i === activeImg
                        ? "border-primary shadow-md"
                        : "border-transparent opacity-60 hover:opacity-80"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: info */}
          <div className="md:pt-4">
            <Link
              to="/katalog"
              className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary text-xs font-medium mb-6 transition-colors group"
            >
              <ChevronLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
              Kembali ke Katalog
            </Link>

            <h1 className="font-display italic text-foreground font-black leading-tight mb-2 text-[clamp(2rem,4vw,3rem)]">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                <User size={13} className="text-accent" />
                <span>{product.owner}</span>
              </div>
              <span className="text-border">·</span>
              <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                <Tag size={13} className="text-accent" />
                <span>{product.category}</span>
              </div>
            </div>

            <div className="bg-muted rounded-2xl p-5 mb-6">
              <p className="text-foreground text-sm leading-relaxed">{product.longDescription}</p>
            </div>

            <div className="flex items-start gap-2 text-muted-foreground text-sm mb-5">
              <MapPin size={15} className="text-accent mt-0.5 flex-shrink-0" />
              <span>{product.address}</span>
            </div>

            <div className="flex flex-col gap-3">
              {product.whatsapp && (
                <a
                  href={`https://wa.me/${product.whatsapp}?text=Halo%20${encodeURIComponent(product.owner)}%2C%20saya%20tertarik%20dengan%20produk%20${encodeURIComponent(product.name)}%20yang%20saya%20lihat%20di%20potensikayumas.web.id`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-4 rounded-full hover:bg-[#20BD5A] transition-colors shadow-md"
                >
                  <MessageCircle size={18} /> Hubungi {product.owner} via WhatsApp
                </a>
              )}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${product.lat},${product.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-2 border-primary text-primary font-bold py-4 rounded-full hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <MapPin size={18} /> Lihat Lokasi Usaha
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED PRODUCTS ── */}
      <section className="bg-card border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase block mb-1">
                PRODUK LAINNYA
              </span>
              <h2 className="font-display italic text-foreground font-black text-3xl">
                Mungkin Anda Suka
              </h2>
            </div>
            <Link
              to="/katalog"
              className="hidden md:flex items-center gap-2 text-primary font-bold text-sm border-b-2 border-accent pb-1 hover:text-accent transition-colors"
            >
              Semua Produk <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {allRelated.map((p) => (
              <Link key={p.id} to={`/umkm/${p.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-muted mb-3 shadow-sm">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="bg-primary/90 text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">
                      {p.category}
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-foreground text-sm leading-snug mb-0.5 group-hover:text-primary transition-colors">
                  {p.name}
                </h3>
                <p className="text-muted-foreground text-xs">{p.owner}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
