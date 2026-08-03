import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background pt-24 px-6">
      <div className="text-center max-w-md">
        <p className="font-display italic text-[8rem] font-black text-primary/10 leading-none select-none">
          404
        </p>
        <h1 className="font-display italic text-foreground font-black text-4xl mb-3 -mt-4">
          Halaman tidak ditemukan
        </h1>
        <p className="text-muted-foreground text-sm mb-8">
          Halaman yang Anda cari tidak ada atau sudah dipindahkan.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-8 py-3.5 rounded-full hover:bg-[#254D33] transition-colors shadow-md"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
