import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function useScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace("#", "");
    // Delay a tick so the target page/section has rendered first
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    setScrolled(window.scrollY > 60);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On sub-pages, always use solid navbar
  const solidNav = !isHome || scrolled;

  const navLinks = [
    { label: "Beranda", to: "/" },
    { label: "Katalog UMKM", to: "/katalog" },
    { label: "Agrowisata", to: "/agrowisata" },
    { label: "Lokasi", to: "/#lokasi" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        solidNav
          ? "bg-[#132B1A]/96 backdrop-blur-md shadow-xl py-3"
          : "bg-gradient-to-b from-black/50 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex flex-col leading-none group">
          <span className="font-display italic text-white text-2xl font-black tracking-tight group-hover:text-[#C49A2F] transition-colors">
            Kayumas
          </span>
          <span className="text-[9px] text-white/50 tracking-[0.22em] uppercase">
            potensikayumas.web.id
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className={`text-sm font-medium transition-colors tracking-wide ${
                location.pathname === to
                  ? "text-[#C49A2F]"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            to="/katalog"
            className="bg-[#C49A2F] text-[#1A0E08] text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#D4AA3F] transition-all hover:shadow-lg"
          >
            Lihat Produk
          </Link>
        </div>

        <button
          className="md:hidden text-white p-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#132B1A]/98 border-t border-white/10 px-6 py-5 flex flex-col gap-4">
          {navLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="text-white/80 hover:text-white text-base font-medium transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1A0E08] text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-[2fr_1fr_1fr] gap-10 mb-12">
          <div>
            <div className="font-display italic text-white text-4xl font-black mb-1">Kayumas</div>
            <div className="text-[9px] text-white/35 tracking-[0.28em] uppercase mb-5">
              Sinergi Kayumas Menuju Sejahtera
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              Website resmi promosi UMKM dan potensi Desa Kayumas, Kecamatan Arjasa, Kabupaten
              Situbondo. Dikembangkan melalui program KKN Universitas Jember 2026.
            </p>
            <div className="mt-6 inline-block bg-[#1D4A2B] text-[#C49A2F] text-xs font-bold px-4 py-1.5 rounded-full tracking-widest">
              potensikayumas.web.id
            </div>
          </div>

          <div>
            <h4 className="text-white/90 font-bold text-xs mb-5 tracking-[0.18em] uppercase">Navigasi</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Beranda", to: "/" },
                { label: "Katalog UMKM", to: "/katalog" },
                { label: "Agrowisata", to: "/agrowisata" },
                { label: "Peta Lokasi", to: "/#lokasi" },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="text-white/45 hover:text-[#C49A2F] text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/90 font-bold text-xs mb-5 tracking-[0.18em] uppercase">Info Desa</h4>
            <address className="not-italic space-y-2 text-white/45 text-sm">
              <p>Desa Kayumas</p>
              <p>Kec. Arjasa</p>
              <p>Kab. Situbondo</p>
              <p>Jawa Timur, 68374</p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-white/25 text-xs">
          <span>© 2026 Desa Kayumas · Program KKN Kolaboratif UNEJ x UDS 2026</span>
          <span>Dikembangkan oleh @arielpradhana</span>
        </div>
      </div>
    </footer>
  );
}

export default function Root() {
  useScrollToHash();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return; 
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <>
      <style>{`
        @keyframes belt-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .belt-animate { animation: belt-scroll 50s linear infinite; }
        .belt-paused { animation-play-state: paused; }
        .umkm-img {
          filter: grayscale(65%) brightness(82%) saturate(0.6);
          transition: filter 0.45s ease, transform 0.45s ease;
        }
        .umkm-card:hover .umkm-img {
          filter: grayscale(0%) brightness(100%) saturate(1);
          transform: scale(1.06);
        }
        .umkm-card:hover .umkm-reveal {
          opacity: 1;
        }
        .umkm-reveal {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes hero-drift {
          0%, 100% { transform: scale(1.05) translateY(0px); }
          50% { transform: scale(1.08) translateY(-8px); }
        }
        .hero-img { animation: hero-drift 20s ease-in-out infinite; }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .float-anim { animation: float-slow 6s ease-in-out infinite; }
        .blob-gold {
          background: radial-gradient(circle, #C49A2F1A 0%, transparent 70%);
        }
        .blob-green {
          background: radial-gradient(circle, #1D4A2B16 0%, transparent 70%);
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-in { animation: fade-in-up 0.6s ease forwards; }
        .anim-in-delay-1 { animation: fade-in-up 0.6s 0.1s ease both; }
        .anim-in-delay-2 { animation: fade-in-up 0.6s 0.2s ease both; }
        .anim-in-delay-3 { animation: fade-in-up 0.6s 0.3s ease both; }
      `}</style>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}