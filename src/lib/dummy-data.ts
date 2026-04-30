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
    nomorPesanan: "N231B521",
    namaPembeli: "IShinyou?",
    namaProduct: "Baju Tidur Macan",
    kataKunciKomplain: "Barang Rusak",
    tanggalKomplain: "08 Maret 2026",
    prioritas: "Tinggi",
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
    kataKunciKomplain: "Barang Rusak",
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
];

export const allComplaints: ComplaintRow[] = Array.from(
  { length: totalComplaints },
  (_, i) => ({
    no: `${String(i + 1).padStart(2, "0")}.`,
    ...complaintTemplates[i % complaintTemplates.length],
  }),
);

export const complaintQueue: ComplaintRow[] = allComplaints.slice(0, 5);

