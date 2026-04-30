import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  allComplaints,
  type ComplaintRow,
  type ComplaintStatus,
} from "../../lib/dummy-data";
import {
  ArrowRight,
  Search,
  Upload,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export const Route = createFileRoute("/complaint/")({
  component: ComplaintPage,
});

const ITEMS_PER_PAGE = 10;

type SortMode = "default" | "prioritas" | "tanggal";

const SORT_LABELS: Record<SortMode, string> = {
  default: "Default",
  prioritas: "Prioritas",
  tanggal: "Tanggal Terbaru",
};

const PRIORITY_ORDER: Record<string, number> = {
  Tinggi: 0,
  Sedang: 1,
  Rendah: 2,
};

const MONTH_MAP: Record<string, number> = {
  Januari: 0,
  Februari: 1,
  Maret: 2,
  April: 3,
  Mei: 4,
  Juni: 5,
  Juli: 6,
  Agustus: 7,
  September: 8,
  Oktober: 9,
  November: 10,
  Desember: 11,
};

function parseIndonesianDate(dateStr: string): number {
  const parts = dateStr.split(" ");
  if (parts.length !== 3) return 0;
  const day = Number.parseInt(parts[0], 10);
  const month = MONTH_MAP[parts[1]] ?? 0;
  const year = Number.parseInt(parts[2], 10);
  return new Date(year, month, day).getTime();
}

function StatusBadge({ status }: { status: ComplaintStatus }) {
  const isBelum = status === "Belum diproses";
  return (
    <span
      className={`inline-block text-xs px-4.5 py-1.5 ${
        isBelum ? "bg-dark-gray" : "bg-light-gray"
      }`}
    >
      {status}
    </span>
  );
}

function ComplaintPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortMode, setSortMode] = useState<SortMode>("default");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = useMemo(() => {
    let data = allComplaints;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      data = data.filter(
        (row) =>
          row.nomorPesanan.toLowerCase().includes(q) ||
          row.namaPembeli.toLowerCase().includes(q) ||
          row.namaProduct.toLowerCase().includes(q) ||
          row.kataKunciKomplain.toLowerCase().includes(q),
      );
    }

    if (sortMode === "prioritas") {
      data = [...data].sort(
        (a, b) => (PRIORITY_ORDER[a.prioritas] ?? 3) - (PRIORITY_ORDER[b.prioritas] ?? 3),
      );
    } else if (sortMode === "tanggal") {
      data = [...data].sort(
        (a, b) => parseIndonesianDate(b.tanggalKomplain) - parseIndonesianDate(a.tanggalKomplain),
      );
    }

    return data;
  }, [searchQuery, sortMode]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedRows = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const goToPrev = () => setCurrentPage((p) => Math.max(1, p - 1));
  const goToNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

  const handleExportPdf = useCallback(async () => {
    const { jsPDF } = await import("jspdf");
    const autoTable = (await import("jspdf-autotable")).default;

    const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

    doc.setFontSize(18);
    doc.text("Komplain Saat Ini", 14, 18);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Total: ${filtered.length} Pesanan  •  Diekspor: ${new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}`, 14, 25);

    const headers = [
      "No",
      "Nomor Pesanan",
      "Nama Pembeli",
      "Nama Product",
      "Kata Kunci Komplain",
      "Tanggal Komplain",
      "Prioritas",
      "Status",
    ];

    const rows = filtered.map((row) => [
      row.no,
      row.nomorPesanan,
      row.namaPembeli,
      row.namaProduct,
      row.kataKunciKomplain,
      row.tanggalKomplain,
      row.prioritas,
      row.status,
    ]);

    autoTable(doc, {
      head: [headers],
      body: rows,
      startY: 30,
      theme: "grid",
      headStyles: {
        fillColor: [25, 48, 105],
        textColor: 255,
        fontSize: 9,
        fontStyle: "bold",
      },
      bodyStyles: { fontSize: 8, textColor: [30, 30, 30] },
      alternateRowStyles: { fillColor: [245, 248, 255] },
      styles: { cellPadding: 3, lineWidth: 0.1, lineColor: [219, 220, 223] },
    });

    doc.save(`komplain-saat-ini-${Date.now()}.pdf`);
  }, [filtered]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[26px] font-bold">Komplain Saat Ini</h1>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 border border-border bg-white px-4 py-2.5 w-[240px]">
            <Search className="size-4 text-foreground/50" />
            <input
              type="text"
              placeholder="Cari Apapun..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="text-sm bg-transparent outline-none w-full placeholder:text-foreground/40"
            />
          </div>
          <span className="text-sm font-bold">
            {filtered.length} <span className="font-normal">Pesanan</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportPdf}
            className="flex items-center gap-2 bg-dark-blue text-white text-sm font-medium px-5 py-2.5 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Upload className="size-4" />
            Export Data
          </button>

          <div ref={sortRef} className="relative">
            <button
              type="button"
              onClick={() => setSortOpen((prev) => !prev)}
              className="flex items-center gap-2 bg-light-blue text-sm text-dark-blue px-4 py-2.5 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <LayoutGrid className="size-4" />
              Sort: {SORT_LABELS[sortMode]}
            </button>
            {sortOpen && (
              <div className="absolute right-0 mt-1 bg-white border border-border shadow-lg z-10 min-w-[180px] py-1">
                {(Object.keys(SORT_LABELS) as SortMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setSortMode(mode);
                      setSortOpen(false);
                      setCurrentPage(1);
                    }}
                    className={`w-full text-left text-xs px-4 py-2.5 hover:bg-background transition-colors cursor-pointer ${
                      mode === sortMode ? "font-bold text-dark-blue" : ""
                    }`}
                  >
                    {SORT_LABELS[mode]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 border-l py-2 border-black pl-3">
            <span className="text-sm text-foreground/70">
              <strong>{currentPage}</strong> of {totalPages}
            </span>
            <button
              type="button"
              onClick={goToPrev}
              disabled={currentPage === 1}
              className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              disabled={currentPage === totalPages}
              className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="border border-border overflow-hidden bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {[
                "No",
                "Nomor Pesanan",
                "Nama Pembeli",
                "Nama Product",
                "Kata Kunci Komplain",
                "Tanggal Komplain",
                "Prioritas",
                "Status",
                "",
              ].map((header) => (
                <th
                  key={header || "action"}
                  className="text-left font-semibold px-5 py-4 text-foreground"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedRows.map((row: ComplaintRow) => (
              <tr
                key={`${row.no}-${row.nomorPesanan}`}
                className={`last:border-b-0 transition-colors ${
                  row.status === "Belum diproses"
                    ? "bg-background"
                    : "bg-white"
                }`}
              >
                <td className="px-5 py-4">{row.no}</td>
                <td className="px-5 py-4">{row.nomorPesanan}</td>
                <td className="px-5 py-4">{row.namaPembeli}</td>
                <td className="px-5 py-4">{row.namaProduct}</td>
                <td className="px-5 py-4">{row.kataKunciKomplain}</td>
                <td className="px-5 py-4">{row.tanggalKomplain}</td>
                <td className="px-5 py-4">{row.prioritas}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={row.status} />
                </td>
                <td className="px-5 py-4">
                  <Link
                    to="/complaint/$nomorPesanan"
                    params={{ nomorPesanan: row.nomorPesanan }}
                    className="p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer inline-block"
                  >
                    <ArrowRight className="size-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
