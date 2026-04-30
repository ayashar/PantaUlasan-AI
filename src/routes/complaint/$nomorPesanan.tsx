import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { complaintDetails } from "../../lib/dummy-data";
import { ArrowLeft, Upload } from "lucide-react";

export const Route = createFileRoute("/complaint/$nomorPesanan")({
  component: ComplaintDetailPage,
});

function ComplaintDetailPage() {
  const { nomorPesanan } = useParams({ from: "/complaint/$nomorPesanan" });
  const detail = complaintDetails[nomorPesanan];

  if (!detail) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <h1 className="text-2xl font-bold">Pesanan tidak ditemukan</h1>
        <p className="text-foreground/60">Nomor pesanan "{nomorPesanan}" tidak ada dalam sistem.</p>
        <Link to="/complaint" className="text-dark-blue underline">Kembali ke daftar komplain</Link>
      </div>
    );
  }

  const infoFields = [
    { label: "Nomor Pesanan", value: detail.nomorPesanan },
    { label: "Nama Pembeli", value: detail.namaPembeli },
    { label: "Tanggal Komplain", value: detail.tanggalKomplain },
    { label: "Nama Produk", value: detail.namaProduk },
    { label: "Spesifikasi Produk", value: detail.spesifikasiProduk },
    { label: "Bukti Pendukung", value: detail.buktiPendukung },
    { label: "Penilaian Pelanggan", value: String(detail.penilaianPelanggan) },
  ];

  const analysisCards = [
    { label: "Tingkat Kemiripan Bukti", value: `${detail.tingkatKemiripanBukti}%` },
    { label: "Sentiment", value: detail.sentiment },
    { label: "Emosi", value: detail.emosi },
    { label: "Tingkat Ketidakpuasan", value: `${detail.tingkatKetidakpuasan}%` },
  ];

  return (
    <div className="flex flex-col gap-8">
      <Link
        to="/complaint"
        className="flex items-center gap-2 bg-dark-blue text-white text-sm font-medium px-4 py-2.5 w-fit no-underline hover:opacity-90 transition-opacity"
      >
        <ArrowLeft className="size-4" />
        Kembali
      </Link>

      <section>
        <div className="flex items-start justify-between mb-6">
          <h1 className="text-[26px] font-bold">Informasi Pesanan</h1>
          <div className="flex items-center gap-2">
            <span className={`text-sm px-4 py-1.5 ${
              detail.status === "Belum diproses" ? "bg-dark-gray" : "bg-light-gray"
            }`}>
              {detail.status}
            </span>
            <span className="text-sm bg-light-red px-4 py-1.5">
              Prioritas {detail.prioritas}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_1fr] gap-8">
          <div className="flex flex-col gap-3">
            {infoFields.map((field) => (
              <div key={field.label} className="flex gap-4">
                <span className="text-sm font-bold w-[180px] shrink-0">{field.label}</span>
                <span className="text-sm">{field.value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-sm font-bold mb-2">Alasan Pengajuan Komplain</h3>
              <p className="text-sm leading-relaxed text-foreground/80">{detail.alasanKomplain}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold mb-2">Kata Kunci Komplain</h3>
              <div className="flex gap-2 flex-wrap">
                {detail.kataKunciKomplain.map((kw) => (
                  <span key={kw} className="text-sm border border-border px-3.5 py-1.5 bg-white">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[22px] font-bold">Bukti Pendukung</h2>
          <button
            type="button"
            className="flex items-center gap-2 bg-dark-blue text-white text-sm font-medium px-5 py-2.5 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Upload className="size-4" />
            Unduh Data
          </button>
        </div>

        <div className="p-4 bg-white border-border border">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="relative overflow-hidden bg-gray-100">
              <span className="absolute top-4 left-4 text-xs bg-white border border-border px-3 py-1.5 z-[1]">
                Foto Kerusakan
              </span>
              <img
                src={detail.fotoKerusakan}
                alt="Foto Kerusakan"
                className="w-full h-[360px] object-cover"
              />
            </div>
            <div className="relative overflow-hidden bg-gray-100">
              <span className="absolute top-4 left-4 text-xs bg-white border border-border px-3 py-1.5 z-[1]">
                Kondisi Sebelum Dikirim
              </span>
              <img
                src={detail.kondisiSebelumDikirim}
                alt="Kondisi Sebelum Dikirim"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-5 gap-4">
            {analysisCards.map((card) => (
              <div key={card.label} className="border border-border bg-lighter-gray p-5">
                <p className="text-xs text-foreground/70 mb-3">{card.label}</p>
                <p className="text-3xl font-bold">{card.value}</p>
              </div>
            ))}
            <div className="border border-border bg-lighter-gray p-5">
              <p className="text-xs text-foreground/70 mb-3">Rekomendasi Keputusan AI</p>
              <p className="text-sm font-bold leading-snug">{detail.rekomendasiAI}</p>
            </div>
          </div>
        </div>
      </section>
      <div className="h-20" />

      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-border px-12 py-6 flex items-center justify-end gap-4 z-10">
        <button
          type="button"
          className="bg-dark-blue text-white text-sm font-medium px-6 py-3 hover:opacity-90 transition-opacity cursor-pointer"
        >
          Setujui Refund 100%
        </button>
        <button
          type="button"
          className="bg-light-blue text-dark-blue text-sm font-medium px-6 py-3 hover:bg-dark-blue/5 transition-colors cursor-pointer"
        >
          Tawarkan Solusi Lain
        </button>
        <button
          type="button"
          className="bg-light-blue text-dark-blue text-sm font-medium px-6 py-3 hover:opacity-90 transition-opacity cursor-pointer"
        >
          Tolak Komplain
        </button>
      </div>
    </div>
  );
}
