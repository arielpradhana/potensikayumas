export type UMKM = {
  id: number;
  slug: string;
  name: string;
  owner: string;
  category: string;
  description: string;
  longDescription: string;
  whatsapp: string;
  address: string;
  lat: number;
  lng: number;
  image: string;
  images: string[];
};

export type AgrowisataItem = {
  id: number;
  title: string;
  tag: string;
  description: string;
  longDescription: string;
  image: string;
};

export const UMKM_PRODUCTS: UMKM[] = [
  {
    id: 1,
    slug: "keripik-talas-siti-aminah",
    name: "Keripik Talas Siti Aminah",
    owner: "Siti Aminah",
    category: "Kuliner",
    description:
      "Aneka camilan renyah berbahan dasar talas dan pisang dengan cita rasa khas Kayumas.",
    longDescription:
      "Keripik Talas Siti Aminah merupakan UMKM Desa Kayumas yang memproduksi aneka camilan berbahan dasar talas dan pisang. Dibuat dengan cita rasa khas serta tekstur yang renyah, produk ini cocok dinikmati sebagai camilan sehari-hari maupun dijadikan oleh-oleh. Dengan kualitas rasa yang konsisten, keripik ini telah menjadi salah satu produk yang diminati oleh masyarakat sekitar.",
    whatsapp: "6281252189387",
    address:
      "Dusun Kerajan Selatan, RT3 RW1, Desa Kayumas, Kec. Arjasa, Kab. Situbondo",
    lat: -7.882679,
    lng: 114.150731,
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/keripik talas.png?auto=compress",
    images: [
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/keripik talas.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/IMG_0449.JPG?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/kripiktalas.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/keripiktalassa.png?auto=compress",
    ],
  },
  {
    id: 2,
    slug: "keripik-pisang-endang-kayumas",
    name: "Keripik Pisang Endang",
    owner: "Endang",
    category: "Kuliner",
    description:
      "Camilan khas berbahan dasar pisang dengan rasa gurih dan tekstur renyah.",
    longDescription:
      "Keripik Pisang Endang Kayumas menghadirkan camilan khas berbahan dasar pisang yang diolah menjadi keripik dengan rasa gurih dan tekstur renyah. Produk ini dibuat dengan mempertahankan cita rasa yang khas sehingga cocok dinikmati oleh semua kalangan. Selain menjadi camilan, keripik ini juga menjadi salah satu produk unggulan UMKM Desa Kayumas.",
    whatsapp: "6282247684336",
    address: "Desa Kayumas, Kec. Arjasa, Kab. Situbondo",
    lat: -7.896333,
    lng: 114.141389,
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/keripikbuendang.png?auto=compress",
    images: [
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/keripikbuendang.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/IMG_0399.JPG?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/IMG_0403.JPG?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/pak endang.png?auto=compress",
    ],
  },
  {
    id: 3,
    slug: "keripik-pisang-putra-putri",
    name: "Keripik Pisang Putra Putri",
    owner: "Putra Putri",
    category: "Kuliner",
    description:
      "Usaha rumahan keripik pisang dengan cita rasa khas dan kualitas terjaga.",
    longDescription:
      "Keripik Pisang Putra Putri merupakan usaha rumahan yang memproduksi keripik pisang dengan cita rasa yang khas dan kualitas yang terjaga. Proses pembuatannya dilakukan dengan penuh ketelitian sehingga menghasilkan keripik yang renyah dan nikmat. Produk ini cocok sebagai camilan keluarga maupun oleh-oleh khas Desa Kayumas.",
    whatsapp: "6282236350924",
    address: "RT1, Tunggul Gunung, Desa Kayumas, Kec. Arjasa, Kab. Situbondo",
    lat: -7.854360,
    lng: 114.140629,
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/putraputrikp.png?auto=compress",
    images: [
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/putraputrikp.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/kripikputraput.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/krpk.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/putraputrikeripik.jpg?auto=compress",
    ],
  },
  {
    id: 4,
    slug: "pandai-besi-pak-adi",
    name: "Kerajinan Pandai Besi Pak Adi",
    owner: "Pak Adi",
    category: "Kerajinan",
    description:
      "Pembuatan peralatan tradisional dan alat pertanian seperti parang, golok, dan pisau.",
    longDescription:
      "Kerajinan Pandai Besi Pak Adi merupakan UMKM yang bergerak di bidang pembuatan berbagai jenis peralatan tradisional dan alat pertanian, seperti parang, golok, pisau, serta peralatan lainnya. Setiap produk dibuat dengan mengutamakan ketelitian, kekuatan, dan fungsi sehingga dapat digunakan untuk berbagai kebutuhan. Keahlian yang dimiliki menjadi salah satu bentuk pelestarian keterampilan masyarakat Desa Kayumas yang telah diwariskan dari generasi ke generasi.",
    whatsapp: "6285259966127",
    address: "RT 2, Tanah Merah, Desa Kayumas, Kec. Arjasa, Kab. Situbondo",
    lat: -7.855865,
    lng: 114.137452,
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/pandai besi.png?auto=compress",
    images: [
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/pandai besi.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/pasat tembakau.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/arit.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/sandbox/bapak%20Adi.png?auto=compress",
    ],
  },
  {
    id: 5,
    slug: "jeruk-pak-sutiyono",
    name: "Jeruk Pak Sutiyono",
    owner: "Pak Sutiyono",
    category: "Pertanian",
    description:
      "Hasil pertanian lokal dengan rasa segar, perpaduan manis dan sedikit asam.",
    longDescription:
      "Jeruk Pak Sutiyono merupakan hasil pertanian lokal Desa Kayumas yang dikenal memiliki rasa segar dengan perpaduan manis dan sedikit asam yang menyegarkan. Dibudidayakan oleh petani setempat, jeruk ini menjadi salah satu komoditas yang memiliki potensi untuk terus dikembangkan. Kesegaran buah yang dipanen langsung dari kebun menjadikannya pilihan yang tepat untuk dikonsumsi maupun dijadikan buah tangan.",
    whatsapp: "6285257867992",
    address: "Desa Kayumas, Kec. Arjasa, Kab. Situbondo",
    lat: -7.905671,
    lng: 114.154723,
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/jerukkayumas.png?auto=compress",
    images: [
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/jerukkayumas.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/IMG_0794.JPG?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/jeruk.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/jerukpak.png?auto=compress",
    ],
  },
  {
    id: 6,
    slug: "kopi-leocel",
    name: "Kopi Leocel",
    owner: "Kopi Leocel",
    category: "Kopi",
    description:
      "Produk kopi lokal dari perkebunan kopi Desa Kayumas dengan aroma khas.",
    longDescription:
      "Kopi Leocel merupakan produk kopi lokal yang berasal dari perkebunan kopi di Desa Kayumas. Biji kopi diproses dengan baik untuk menghasilkan aroma yang khas serta cita rasa yang nikmat di setiap seduhan. Produk ini menjadi salah satu bentuk pemanfaatan potensi perkebunan kopi di Kayumas sekaligus mendukung perkembangan UMKM lokal agar semakin dikenal oleh masyarakat luas.",
    whatsapp: "6282124345368",
    address: "Jl. PTPN XII Kayumas, Kec. Arjasa, Kab. Situbondo",
    lat: -7.925019,
    lng: 114.146287,
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/leocel.png?auto=compress",
    images: [
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/leocel.png?auto=compresst",
      "https://images.unsplash.com/photo-1513530176992-0cf39c4cbed4?w=800&h=600&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1675306408031-a9aad9f23308?w=800&h=600&fit=crop&auto=format",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/bapakleocel.png?auto=compress",
    ],
  },
  {
    id: 7,
    slug: "keripik-pisang-pak-yuvi",
    name: "Keripik Pisang Pak Yuvi",
    owner: "Pak Yuvi",
    category: "Kuliner",
    description:
      "Camilan berbahan dasar pisang dengan cita rasa khas dan tekstur renyah.",
    longDescription:
      "Keripik Pisang Pak Yuvi merupakan salah satu UMKM Desa Kayumas yang memproduksi camilan berbahan dasar pisang dengan cita rasa khas dan tekstur renyah. Diproduksi secara rumahan dengan mengutamakan kualitas rasa, keripik ini cocok dinikmati sebagai camilan sehari-hari maupun dijadikan oleh-oleh. Dengan memanfaatkan hasil pertanian lokal, Keripik Pisang Pak Yuvi turut mendukung perkembangan UMKM serta memperkenalkan potensi Desa Kayumas kepada masyarakat yang lebih luas.",
    whatsapp: "6285259107094",
    address: "Krajan, Desa Kayumas, Kec. Arjasa, Kab. Situbondo",
    lat: -7.894358,
    lng: 114.145605,
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/keripikpakyuvi.png?auto=compress",
    images: [
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/keripikpakyuvi.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/d2a088237b8e5ec07439a4d92451861b.jpg?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/Desain tanpa judul - 2026-08-03T162737.720.png?auto=compress",
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/pakyuvi.png?auto=compress",
    ],
  },
];

export const AGROWISATA_ITEMS: AgrowisataItem[] = [
  {
    id: 1,
    title: "Perkebunan Kopi Kayumas",
    tag: "Ikon Desa",
    description:
      "Hamparan perkebunan kopi Arabika dan Robusta yang menjadi ikon Desa Kayumas.",
    longDescription:
      "Hamparan perkebunan kopi Arabika dan Robusta yang menjadi ikon Desa Kayumas. Pengunjung dapat menikmati pemandangan hijau, udara sejuk pegunungan, serta mengenal proses budidaya kopi yang menjadi komoditas unggulan desa.",
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/unnamed.jpg?auto=compress",
  },
  {
    id: 2,
    title: "Wisata Edukasi Kopi",
    tag: "Wisata Edukasi",
    description:
      "Belajar proses pengolahan kopi mulai dari pemetikan hingga penyeduhan.",
    longDescription:
      "Menawarkan pengalaman belajar mengenai proses pengolahan kopi, mulai dari pemetikan buah, pengolahan biji, hingga proses sangrai (roasting) dan penyeduhan. Wisata ini cocok bagi pecinta kopi maupun wisata edukasi.",
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/IMG_E4543.JPG?auto=compress",
  },
  {
    id: 3,
    title: "Air Terjun Bukit Emas",
    tag: "Wisata Alam",
    description:
      "Destinasi wisata alam dengan aliran air jernih dan suasana hutan asri.",
    longDescription:
      "Destinasi wisata alam dengan aliran air yang jernih dan suasana hutan yang masih asri. Lokasi ini menjadi tempat yang cocok untuk bersantai, menikmati kesejukan alam, dan berfoto.",
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/AIR TERJUN BUKITMAS.png?auto=compress",
  },
  {
    id: 4,
    title: "Bukit Tanah Merah",
    tag: "Wisata Alam",
    description:
      "Panorama pegunungan dan hamparan perkebunan, favorit untuk berburu foto.",
    longDescription:
      "Bukit dengan panorama pegunungan dan hamparan perkebunan yang indah. Tempat ini menjadi salah satu spot favorit untuk menikmati matahari terbit maupun matahari terbenam serta berburu foto.",
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/bukittanahmerah.png?auto=compress",
  },
  {
    id: 5,
    title: "Lembah Eksotis Kayumas",
    tag: "Wisata Alam",
    description:
      "Kawasan lembah hijau khas dataran tinggi Kayumas, cocok untuk trekking ringan.",
    longDescription:
      "Kawasan lembah hijau yang menawarkan pemandangan alam khas dataran tinggi Kayumas. Cocok untuk rekreasi, trekking ringan, menikmati udara segar, dan merasakan ketenangan suasana pedesaan.",
    image:
      "https://6a6f5c9979cf0d03aee7aa19.imgix.net/WISATATEBING.png?auto=compress",
  },
];
