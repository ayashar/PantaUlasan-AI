import { useState, useRef, useEffect, useCallback } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  summaryCards,
  fraudTrendByYear,
  availableYears,
  topComplaintKeywords,
  complaintQueue,
  type StatCard,
  type ComplaintRow,
  type ComplaintStatus,
  type FraudTrendPoint,
} from "../lib/dummy-data";
import {
  ArrowUp,
  ArrowDown,
  ArrowRight,
  Share2,
  Download,
  ListFilter,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function TrendBadge({
  trend,
}: {
  trend: NonNullable<StatCard["trend"]>;
}) {
  const isUp = trend.direction === "up";
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs px-1.5 py-1 ${isUp ? "bg-light-blue" : "bg-light-red"}`}
    >
      {isUp ? (
        <ArrowUp className="size-3.5" />
      ) : (
        <ArrowDown className="size-3.5" />
      )}
      {trend.percentage}%{" "}
      <span className="text-[10px] font-normal">{trend.label}</span>
    </span>
  );
}

function StatusBadge({ status }: { status: ComplaintStatus }) {
  const isBelum = status === "Belum diproses";
  return (
    <span
      className={`inline-block text-xs px-4.5 py-1.5 ${
        isBelum
          ? "bg-dark-gray"
          : "bg-light-gray"
      }`}
    >
      {status}
    </span>
  );
}

function FraudTrendChart({ data, svgRef }: { data: FraudTrendPoint[]; svgRef?: React.RefObject<SVGSVGElement | null> }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxVal = Math.max(...data.map((d) => d.value));

  const niceMax = Math.ceil(maxVal / 10) * 10;
  const yTicks = [0, niceMax * 0.25, niceMax * 0.5, niceMax * 0.75, niceMax];

  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 30;
  const chartHeight = 160;
  const labelHeight = 30;
  const totalHeight = paddingTop + chartHeight + labelHeight;
  const totalWidth = 480;
  const innerWidth = totalWidth - paddingLeft - paddingRight;
  const stepX = innerWidth / (data.length - 1);

  const points = data.map((d, i) => ({
    x: paddingLeft + i * stepX,
    y: paddingTop + chartHeight - (d.value / niceMax) * chartHeight,
    ...d,
  }));

  const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints = [
    `${points[0].x},${paddingTop + chartHeight}`,
    ...points.map((p) => `${p.x},${p.y}`),
    `${points[points.length - 1].x},${paddingTop + chartHeight}`,
  ].join(" ");

  const hovered = hoveredIndex !== null ? points[hoveredIndex] : null;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${totalWidth} ${totalHeight}`}
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#193069" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#193069" stopOpacity={0.02} />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => {
          const y = paddingTop + chartHeight - (tick / niceMax) * chartHeight;
          return (
            <g key={tick}>
              <line
                x1={paddingLeft}
                y1={y}
                x2={totalWidth - paddingRight}
                y2={y}
                stroke="#DEE3F0"
                strokeWidth={1}
              />
              <text
                x={paddingLeft - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-foreground/50 text-[9px]"
              >
                {Math.round(tick)}
              </text>
            </g>
          );
        })}

        <polygon points={areaPoints} fill="url(#areaGrad)" />

        <polyline
          points={linePoints}
          fill="none"
          stroke="#193069"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {hovered && (
          <line
            x1={hovered.x}
            y1={paddingTop}
            x2={hovered.x}
            y2={paddingTop + chartHeight}
            stroke="#193069"
            strokeWidth={1}
            strokeDasharray="4 3"
            opacity={0.4}
          />
        )}

        {points.map((p, i) => (
          <circle
            key={p.month}
            cx={p.x}
            cy={p.y}
            r={hoveredIndex === i ? 6 : 4}
            className="fill-white stroke-dark-blue transition-all"
            strokeWidth={2.5}
          />
        ))}

        {points.map((p, i) => (
          <circle
            key={`hit-${p.month}`}
            cx={p.x}
            cy={p.y}
            r={14}
            fill="transparent"
            className="cursor-pointer"
            onMouseEnter={() => setHoveredIndex(i)}
          />
        ))}

        {hovered && (
          <g>
            <rect
              x={hovered.x - 36}
              y={hovered.y - 38}
              width={72}
              height={26}
              rx={6}
              fill="#193069"
            />
            <polygon
              points={`${hovered.x - 5},${hovered.y - 12} ${hovered.x + 5},${hovered.y - 12} ${hovered.x},${hovered.y - 6}`}
              fill="#193069"
            />
            <text
              x={hovered.x}
              y={hovered.y - 21}
              textAnchor="middle"
              fill="white"
              className="text-[10px] font-medium"
            >
              {hovered.month}: {hovered.value}
            </text>
          </g>
        )}

        {points.map((p) => (
          <text
            key={`label-${p.month}`}
            x={p.x}
            y={paddingTop + chartHeight + 20}
            textAnchor="middle"
            className="fill-foreground/60 text-[10px]"
          >
            {p.month}
          </text>
        ))}
      </svg>
    </div>
  );
}

function YearDropdown({
  selected,
  onChange,
}: {
  selected: number;
  onChange: (year: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-light-blue hover:bg-light-blue/80 transition-colors cursor-pointer"
      >
        <ListFilter className="size-3.5" />
        Tahun {selected}
      </button>
      {open && (
        <div className="absolute right-0 mt-1 bg-white border border-border shadow-lg z-10 min-w-[130px] py-1">
          {availableYears.map((year) => (
            <button
              key={year}
              type="button"
              onClick={() => {
                onChange(year);
                setOpen(false);
              }}
              className={`w-full text-left text-xs px-4 py-2 hover:bg-background transition-colors cursor-pointer ${
                year === selected ? "font-bold text-dark-blue" : ""
              }`}
            >
              Tahun {year}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


function Home() {
  const [selectedYear, setSelectedYear] = useState<number>(availableYears[0]);
  const chartData = fraudTrendByYear[selectedYear] ?? [];
  const chartSvgRef = useRef<SVGSVGElement | null>(null);

  const handleDownloadChart = useCallback(() => {
    const svg = chartSvgRef.current;
    if (!svg) return;

    // Clone SVG and set explicit dimensions so the Image renders at full size
    const clone = svg.cloneNode(true) as SVGSVGElement;
    const viewBox = svg.viewBox.baseVal;
    const svgWidth = viewBox.width || 480;
    const svgHeight = viewBox.height || 220;
    clone.setAttribute("width", String(svgWidth));
    clone.setAttribute("height", String(svgHeight));

    const svgData = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const scale = 3;
      const canvas = document.createElement("canvas");
      canvas.width = svgWidth * scale;
      canvas.height = svgHeight * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0, svgWidth, svgHeight);

      const link = document.createElement("a");
      link.download = `tren-indikasi-fraud-${selectedYear}.jpg`;
      link.href = canvas.toDataURL("image/jpeg", 0.95);
      link.click();

      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [selectedYear]);

  return (
    <div className="flex flex-col gap-10">
      <section>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[26px] font-bold">Ringkasan</h1>
          <button
            type="button"
            className="flex items-center gap-2 bg-dark-blue text-white text-sm font-medium pl-4 pr-6 py-2.5 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Share2 className="size-4" />
            Share
          </button>
        </div>

        <div className="grid grid-cols-[1fr_1fr] gap-6">
          <div className="grid grid-cols-2 gap-4">
            {summaryCards.map((card) => (
              <div
                key={card.label}
                className="border border-border p-5 bg-white flex flex-col justify-between h-full"
              >
                <p className="text-sm text-foreground mb-3">{card.label}</p>
                <div className="flex flex-row items-end justify-between">
                  <div className="flex items-end gap-2">
                    <span className="text-[46px] font-bold leading-none">
                      {card.value}
                    </span>
                    <span className="text-sm text-foreground/70 pb-0.5">
                      {card.unit}
                    </span>
                  </div>
                  {card.trend && <TrendBadge trend={card.trend} />}
                </div>
              </div>
            ))}
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold whitespace-nowrap">
                Kata Kunci Komplain Terbanyak
              </span>
              <div className="flex gap-2">
                {topComplaintKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-sm border whitespace-nowrap border-border px-3.5 py-1.5 bg-white"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

        <div className="border border-border p-5 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm">Tren Indikasi Fraud</h3>
              <div className="flex items-center gap-2">
                <YearDropdown selected={selectedYear} onChange={setSelectedYear} />
                <button
                  type="button"
                  onClick={handleDownloadChart}
                  className="cursor-pointer"
                >
                  <Download className="size-4" />
                </button>
              </div>
            </div>
            <FraudTrendChart data={chartData} svgRef={chartSvgRef} />
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[22px] font-bold">Antrean Komplain</h2>
          <Link to="/complaint">
          <button
            type="button"
            className="flex items-center gap-2 bg-dark-blue text-white text-sm font-medium px-5 py-2.5 hover:opacity-90 transition-opacity cursor-pointer"
          >
            Lihat Semua
          </button>
          </Link>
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
              {complaintQueue.map((row: ComplaintRow) => (
                <tr
                  key={`${row.no}-${row.nomorPesanan}`}
                  className={` last:border-b-0 transition-colors ${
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
      </section>
    </div>
  );
}
