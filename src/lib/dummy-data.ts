export type StatCard = {
  label: string;
  value: number;
  unit: string;
  trend?: {
    direction: "up" | "down";
    percentage: number;
    label: string;
  };
};

export type ComplaintKeyword = string;

export type FraudTrendPoint = {
  month: string;
  value: number;
};

export type ComplaintStatus = "Belum diproses" | "Sedang diproses";

export type ComplaintRow = {
  no: string;
  nomorPesanan: string;
  namaPembeli: string;
  namaProduct: string;
  kataKunciKomplain: string;
  tanggalKomplain: string;
  prioritas: string;
  status: ComplaintStatus;
};

export const summaryCards: StatCard[] = [
  {
    label: "Komplain Prioritas Tinggi",
    value: 54,
    unit: "Pesanan",
    trend: { direction: "up", percentage: 50, label: "dari bulan lalu" },
  },
  {
    label: "Terindikasi Palsu",
    value: 14,
    unit: "Pesanan",
    trend: { direction: "down", percentage: 10, label: "dari bulan lalu" },
  },
  {
    label: "Sedang Diproses",
    value: 0,
    unit: "Pesanan",
  },
  {
    label: "Total Komplain",
    value: 110,
    unit: "Pesanan",
    trend: { direction: "up", percentage: 50, label: "dari bulan lalu" },
  },
];

export const fraudTrendByYear: Record<number, FraudTrendPoint[]> = {
  2026: [
    { month: "Jan", value: 12 },
    { month: "Feb", value: 19 },
    { month: "Mar", value: 8 },
    { month: "Apr", value: 25 },
    { month: "Mei", value: 15 },
    { month: "Jun", value: 30 },
    { month: "Jul", value: 22 },
    { month: "Agu", value: 18 },
    { month: "Sep", value: 35 },
    { month: "Okt", value: 28 },
    { month: "Nov", value: 14 },
    { month: "Des", value: 20 },
  ],
  2025: [
    { month: "Jan", value: 8 },
    { month: "Feb", value: 14 },
    { month: "Mar", value: 22 },
    { month: "Apr", value: 18 },
    { month: "Mei", value: 26 },
    { month: "Jun", value: 20 },
    { month: "Jul", value: 32 },
    { month: "Agu", value: 28 },
    { month: "Sep", value: 16 },
    { month: "Okt", value: 24 },
    { month: "Nov", value: 30 },
    { month: "Des", value: 18 },
  ],
  2024: [
    { month: "Jan", value: 5 },
    { month: "Feb", value: 10 },
    { month: "Mar", value: 15 },
    { month: "Apr", value: 12 },
    { month: "Mei", value: 8 },
    { month: "Jun", value: 18 },
    { month: "Jul", value: 14 },
    { month: "Agu", value: 22 },
    { month: "Sep", value: 10 },
    { month: "Okt", value: 16 },
    { month: "Nov", value: 20 },
    { month: "Des", value: 12 },
  ],
};

export const availableYears = [2026, 2025, 2024] as const;

export const topComplaintKeywords: ComplaintKeyword[] = [
  "Kancing Kurang",
  "Kerah Robek",
  "Jahitan Tidak Rapih",
];

export const totalComplaints = 110;

const complaintTemplates: Omit<ComplaintRow, "no">[] = [
  {
    nomorPesanan: "N231B521",
    namaPembeli: "IShinyou?",
    namaProduct: "Baju Tidur Macan",
    kataKunciKomplain: "Salah Ukuran",
    tanggalKomplain: "08 Maret 2026",
    prioritas: "Tinggi",
    status: "Belum diproses",
  },
  {
    nomorPesanan: "K3FA9021",
    namaPembeli: "Dohunniey",
    namaProduct: "Baju Jalan-Jalan",
    kataKunciKomplain: "Barang Rusak",
    tanggalKomplain: "02 Maret 2026",
    prioritas: "Tinggi",
    status: "Sedang diproses",
  },
  {
    nomorPesanan: "A8BF2310",
    namaPembeli: "Rinachan",
    namaProduct: "Kemeja Formal",
    kataKunciKomplain: "Warna Pudar",
    tanggalKomplain: "15 April 2026",
    prioritas: "Sedang",
    status: "Belum diproses",
  },
  {
    nomorPesanan: "K3FA9021",
    namaPembeli: "Dohunniey",
    namaProduct: "Baju Jalan-Jalan",
    kataKunciKomplain: "Jahitan Tidak Rapih",
    tanggalKomplain: "02 Maret 2026",
    prioritas: "Tinggi",
    status: "Sedang diproses",
  },
  {
    nomorPesanan: "N231B521",
    namaPembeli: "IShinyou?",
    namaProduct: "Baju Tidur Macan",
    kataKunciKomplain: "Kancing Kurang",
    tanggalKomplain: "08 Maret 2026",
    prioritas: "Tinggi",
    status: "Belum diproses",
  },
  {
    nomorPesanan: "P90X1122",
    namaPembeli: "Yunalesca",
    namaProduct: "Celana Pendek",
    kataKunciKomplain: "Ukuran Tidak Sesuai",
    tanggalKomplain: "22 Januari 2026",
    prioritas: "Rendah",
    status: "Sedang diproses",
  },
  {
    nomorPesanan: "N231B521",
    namaPembeli: "IShinyou?",
    namaProduct: "Baju Tidur Macan",
    kataKunciKomplain: "Barang Rusak",
    tanggalKomplain: "08 Maret 2026",
    prioritas: "Tinggi",
    status: "Belum diproses",
  },
  {
    nomorPesanan: "D4FE8823",
    namaPembeli: "HaruSky",
    namaProduct: "Jaket Bomber",
    kataKunciKomplain: "Resleting Macet",
    tanggalKomplain: "28 Februari 2026",
    prioritas: "Sedang",
    status: "Sedang diproses",
  },
  {
    nomorPesanan: "B7KC5501",
    namaPembeli: "MizuTama",
    namaProduct: "Rok Mini",
    kataKunciKomplain: "Bahan Tipis",
    tanggalKomplain: "10 April 2026",
    prioritas: "Rendah",
    status: "Belum diproses",
  },
  {
    nomorPesanan: "K3FA9021",
    namaPembeli: "Dohunniey",
    namaProduct: "Baju Jalan-Jalan",
    kataKunciKomplain: "Barang Rusak",
    tanggalKomplain: "02 Maret 2026",
    prioritas: "Sedang",
    status: "Sedang diproses",
  },
];

export const allComplaints: ComplaintRow[] = Array.from(
  { length: totalComplaints },
  (_, i) => ({
    no: `${String(i + 1).padStart(2, "0")}.`,
    ...complaintTemplates[i % complaintTemplates.length],
  }),
);

export const complaintQueue: ComplaintRow[] = allComplaints.slice(0, 5);

export type ComplaintDetail = {
  nomorPesanan: string;
  namaPembeli: string;
  tanggalKomplain: string;
  namaProduk: string;
  spesifikasiProduk: string;
  buktiPendukung: string;
  penilaianPelanggan: number;
  prioritas: string;
  status: ComplaintStatus;
  alasanKomplain: string;
  kataKunciKomplain: string[];
  fotoKerusakan: string;
  kondisiSebelumDikirim: string;
  tingkatKemiripanBukti: number;
  sentiment: string;
  emosi: string;
  tingkatKetidakpuasan: number;
  rekomendasiAI: string;
};

export const complaintDetails: Record<string, ComplaintDetail> = {
  N231B521: {
    nomorPesanan: "N231B521",
    namaPembeli: "IShinyou?",
    tanggalKomplain: "08 Maret 2026",
    namaProduk: "Baju Tidur Macan",
    spesifikasiProduk: "All Size untuk Dewasa",
    buktiPendukung: "Foto Kerusakan",
    penilaianPelanggan: 5,
    prioritas: "Tinggi",
    status: "Belum diproses",
    alasanKomplain:
      "Halo admin, pesanan Baju Tidur Macan sudah sampai, tapi saat saya buka paketnya ternyata ada bagian kerah yang robek lumayan besar. Padahal plastiknya aman.",
    kataKunciKomplain: ["Kerah Robek", "Barang Cacat", "Jahitan Lepas"],
    fotoKerusakan: "/dummy-product.webp",
    kondisiSebelumDikirim: "/dummy-product.webp",
    tingkatKemiripanBukti: 90,
    sentiment: "Negatif",
    emosi: "Marah",
    tingkatKetidakpuasan: 80,
    rekomendasiAI:
      "Berdasarkan analisis visual, direkomendasikan untuk Menyetujui Pengembalian Dana (Refund) 100%.",
  },
  K3FA9021: {
    nomorPesanan: "K3FA9021",
    namaPembeli: "Dohunniey",
    tanggalKomplain: "02 Maret 2026",
    namaProduk: "Baju Jalan-Jalan",
    spesifikasiProduk: "Size M, Warna Navy",
    buktiPendukung: "Foto Kerusakan",
    penilaianPelanggan: 3,
    prioritas: "Tinggi",
    status: "Sedang diproses",
    alasanKomplain:
      "Barang yang diterima dalam kondisi rusak, jahitan pada bagian lengan tidak rapih dan ada benang yang lepas di beberapa tempat.",
    kataKunciKomplain: ["Jahitan Tidak Rapih", "Benang Lepas", "Barang Rusak"],
    fotoKerusakan: "/dummy-product.webp",
    kondisiSebelumDikirim: "/dummy-product.webp",
    tingkatKemiripanBukti: 75,
    sentiment: "Negatif",
    emosi: "Kecewa",
    tingkatKetidakpuasan: 65,
    rekomendasiAI:
      "Berdasarkan analisis visual, direkomendasikan untuk Menawarkan Solusi Penggantian Barang.",
  },
  A8BF2310: {
    nomorPesanan: "A8BF2310",
    namaPembeli: "Rinachan",
    tanggalKomplain: "15 April 2026",
    namaProduk: "Kemeja Formal",
    spesifikasiProduk: "Size L, Warna Putih",
    buktiPendukung: "Foto Kerusakan",
    penilaianPelanggan: 4,
    prioritas: "Sedang",
    status: "Belum diproses",
    alasanKomplain:
      "Warna kemeja yang diterima terlihat lebih pudar dibandingkan dengan foto produk yang ditampilkan. Bahan juga terasa lebih tipis dari yang diharapkan.",
    kataKunciKomplain: ["Warna Pudar", "Tidak Sesuai Foto", "Bahan Tipis"],
    fotoKerusakan: "/dummy-product.webp",
    kondisiSebelumDikirim: "/dummy-product.webp",
    tingkatKemiripanBukti: 60,
    sentiment: "Negatif",
    emosi: "Kecewa",
    tingkatKetidakpuasan: 50,
    rekomendasiAI:
      "Berdasarkan analisis visual, direkomendasikan untuk Menawarkan Diskon pada Pembelian Berikutnya.",
  },
  P90X1122: {
    nomorPesanan: "P90X1122",
    namaPembeli: "Yunalesca",
    tanggalKomplain: "22 Januari 2026",
    namaProduk: "Celana Pendek",
    spesifikasiProduk: "Size S, Warna Hitam",
    buktiPendukung: "Foto Kerusakan",
    penilaianPelanggan: 2,
    prioritas: "Rendah",
    status: "Sedang diproses",
    alasanKomplain:
      "Ukuran celana yang diterima tidak sesuai dengan panduan ukuran yang tertera. Size S terasa terlalu ketat di bagian pinggang.",
    kataKunciKomplain: ["Ukuran Tidak Sesuai", "Panduan Salah"],
    fotoKerusakan: "/dummy-product.webp",
    kondisiSebelumDikirim: "/dummy-product.webp",
    tingkatKemiripanBukti: 45,
    sentiment: "Netral",
    emosi: "Bingung",
    tingkatKetidakpuasan: 40,
    rekomendasiAI:
      "Berdasarkan analisis, direkomendasikan untuk Menawarkan Penukaran Ukuran.",
  },
  D4FE8823: {
    nomorPesanan: "D4FE8823",
    namaPembeli: "HaruSky",
    tanggalKomplain: "28 Februari 2026",
    namaProduk: "Jaket Bomber",
    spesifikasiProduk: "Size XL, Warna Olive",
    buktiPendukung: "Video Kerusakan",
    penilaianPelanggan: 1,
    prioritas: "Sedang",
    status: "Sedang diproses",
    alasanKomplain:
      "Resleting jaket macet dan tidak bisa ditutup sama sekali. Sudah dicoba dari awal tapi tetap tidak bisa. Sangat mengecewakan.",
    kataKunciKomplain: ["Resleting Macet", "Cacat Produk"],
    fotoKerusakan: "/dummy-product.webp",
    kondisiSebelumDikirim: "/dummy-product.webp",
    tingkatKemiripanBukti: 85,
    sentiment: "Negatif",
    emosi: "Marah",
    tingkatKetidakpuasan: 90,
    rekomendasiAI:
      "Berdasarkan analisis visual, direkomendasikan untuk Menyetujui Pengembalian Dana (Refund) 100%.",
  },
  B7KC5501: {
    nomorPesanan: "B7KC5501",
    namaPembeli: "MizuTama",
    tanggalKomplain: "10 April 2026",
    namaProduk: "Rok Mini",
    spesifikasiProduk: "Size M, Warna Pink",
    buktiPendukung: "Foto Kerusakan",
    penilaianPelanggan: 3,
    prioritas: "Rendah",
    status: "Belum diproses",
    alasanKomplain:
      "Bahan rok terasa sangat tipis dan transparan, tidak seperti yang diiklankan. Kualitas jahitan juga kurang rapih.",
    kataKunciKomplain: ["Bahan Tipis", "Transparan", "Jahitan Kurang Rapih"],
    fotoKerusakan: "/dummy-product.webp",
    kondisiSebelumDikirim: "/dummy-product.webp",
    tingkatKemiripanBukti: 55,
    sentiment: "Negatif",
    emosi: "Kecewa",
    tingkatKetidakpuasan: 45,
    rekomendasiAI:
      "Berdasarkan analisis, direkomendasikan untuk Menawarkan Diskon 30% pada Pembelian Berikutnya.",
  },
};
