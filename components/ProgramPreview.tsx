"use client";

import { ArrowLeft, Copy, Download, Edit, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { WorkoutCard } from "@/components/WorkoutCard";
import { Button } from "@/components/ui/button";
import { getActiveProgramId, getProgram, saveProgram, deleteProgram } from "@/lib/storage";
import { Program, WorkoutDay } from "@/types/workout";

export function ProgramPreview() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [program, setProgram] = useState<Program | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const requestedId = searchParams.get("id");
    const activeId = requestedId ?? getActiveProgramId();
    if (!activeId) {
      return;
    }

    setProgram(getProgram(activeId));
  }, [searchParams]);

  async function copyProgram() {
    if (!program) {
      return;
    }

    await navigator.clipboard.writeText(formatProgramText(program));
    setStatus("Program panoya kopyalandı.");
  }

  async function downloadPdf() {
    if (!program) {
      return;
    }

    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();

    renderProgram(doc, program);

    doc.save(`${program.name.replace(/[^a-z0-9ğüşöçıİĞÜŞÖÇ-]+/gi, "-")}.pdf`);
    setStatus("PDF indirildi.");
  }

  if (!program) {
    return (
      <main className="page-shell">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold text-slate-950">Kayıtlı program bulunamadı</h1>
          <p className="mt-2 text-slate-600">Önce bir program oluşturup kaydetmelisin.</p>
          <Button asChild className="mt-5">
            <Link href="/builder">Program oluştur</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Button asChild variant="ghost" className="-ml-3 mb-2">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Ana sayfaya dön
            </Link>
          </Button>
          <p className="text-sm font-semibold text-blue-700">
            {program.mode === "auto" ? "Otomatikten düzenlenebilir program" : "Manuel program"}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            {program.name}
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            {program.days.length} günlük haftalık plan. Oluşturma:{" "}
            {new Intl.DateTimeFormat("tr-TR").format(new Date(program.createdAt))}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <Button asChild variant="secondary">
            <Link href={`/builder/manual?program=${program.id}`}>
              <Edit className="h-4 w-4" />
              Düzenle
            </Link>
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              saveProgram(program);
              setStatus("Program localStorage'a kaydedildi.");
            }}
          >
            <Save className="h-4 w-4" />
            Kaydet
          </Button>
          <Button type="button" variant="secondary" onClick={copyProgram}>
            <Copy className="h-4 w-4" />
            Kopyala
          </Button>
          <Button type="button" variant="accent" onClick={downloadPdf}>
            <Download className="h-4 w-4" />
            PDF İndir
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={() => {
              deleteProgram(program.id);
              setProgram(null);
              setStatus("");
              router.replace("/builder/result");
            }}
            className="col-span-2 sm:col-span-1"
          >
            <Trash2 className="h-4 w-4" />
            Programı Temizle
          </Button>
        </div>
      </div>

      {status ? (
        <p className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          {status}
        </p>
      ) : null}

      <div className="grid gap-5">
        {program.days.map((day, index) => (
          <WorkoutCard key={day.id} day={day} index={index} />
        ))}
      </div>
    </main>
  );
}

function formatProgramText(program: Program) {
  return [
    program.name,
    `${program.days.length} günlük haftalık gym programı`,
    "",
    ...program.days.flatMap((day, dayIndex) => [
      `${dayIndex + 1}. Gün - ${day.name}`,
      ...day.exercises.map(
        (exercise, exerciseIndex) =>
          `${exerciseIndex + 1}. ${exercise.name} | ${exercise.sets} set | ${exercise.reps} tekrar | dinlenme: ${exercise.rest}${
            exercise.weightNote ? ` | ağırlık: ${exercise.weightNote}` : ""
          }${exercise.techniqueNote ? ` | teknik: ${exercise.techniqueNote}` : ""}`
      ),
      ""
    ])
  ].join("\n");
}

/* ─── colour palette ─── */
const C = {
  white: [255, 255, 255] as const,
  black: [20, 20, 20] as const,
  grey80: [55, 55, 55] as const,
  grey60: [110, 110, 110] as const,
  grey40: [160, 160, 160] as const,
  grey20: [215, 215, 215] as const,
  grey08: [240, 240, 240] as const,
  green: [22, 163, 74] as const,
  greenDark: [16, 120, 54] as const,
};

type Doc = InstanceType<typeof import("jspdf").jsPDF>;

/* ─── shared helpers ─── */

function fill(doc: Doc, c: readonly [number, number, number]) {
  doc.setFillColor(c[0], c[1], c[2]);
}
function txt(doc: Doc, c: readonly [number, number, number]) {
  doc.setTextColor(c[0], c[1], c[2]);
}
function line(doc: Doc, x1: number, y1: number, x2: number, y2: number, c: readonly [number, number, number], w = 0.25) {
  doc.setDrawColor(c[0], c[1], c[2]);
  doc.setLineWidth(w);
  doc.line(x1, y1, x2, y2);
}

/** Transliterate Turkish special characters to ASCII for PDF (Helvetica lacks them) */
function tr(s: string): string {
  return s
    .replace(/ğ/g, "g").replace(/Ğ/g, "G")
    .replace(/ü/g, "u").replace(/Ü/g, "U")
    .replace(/ş/g, "s").replace(/Ş/g, "S")
    .replace(/ö/g, "o").replace(/Ö/g, "O")
    .replace(/ç/g, "c").replace(/Ç/g, "C")
    .replace(/ı/g, "i").replace(/İ/g, "I");
}

function pageSetup(doc: Doc) {
  const pw = doc.internal.pageSize.getWidth();
  const ph = doc.internal.pageSize.getHeight();
  fill(doc, C.white);
  doc.rect(0, 0, pw, ph, "F");
  fill(doc, C.green);
  doc.rect(0, 0, pw, 2, "F");
}

function pageFooter(doc: Doc, program: Program) {
  const pw = doc.internal.pageSize.getWidth();
  const ph = doc.internal.pageSize.getHeight();
  line(doc, 16, ph - 10, pw - 16, ph - 10, C.grey20);
  txt(doc, C.grey40);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6);
  doc.text(tr(program.name), 16, ph - 6);
}

/* ─── table column positions ─── */
const COL = { name: 16, set: 106, reps: 122, rest: 150 } as const;
const ROW_H = 8;

function renderProgram(doc: Doc, program: Program) {
  const pw = doc.internal.pageSize.getWidth();
  const ph = doc.internal.pageSize.getHeight();
  const margin = 16;
  const bottom = ph - 14;

  pageSetup(doc);

  /* ─── program header ─── */
  let y = 14;
  txt(doc, C.black);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(tr(program.name), margin, y);

  y += 5;
  txt(doc, C.grey60);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.text(
    `${program.days.length} gunluk program  •  ${new Intl.DateTimeFormat("tr-TR").format(new Date(program.createdAt))}`,
    margin,
    y
  );
  y += 6;
  line(doc, margin, y, pw - margin, y, C.grey20, 0.3);
  y += 5;

  /* ─── render each day ─── */
  program.days.forEach((day, dayIndex) => {
    /* estimate space needed for this day */
    const dayHeaderH = 12;
    const exerciseH = day.exercises.length * ROW_H;
    const dayTotalH = dayHeaderH + 6 + exerciseH + 6;

    /* if this day won't fit, start a new page */
    if (y + dayTotalH > bottom) {
      pageFooter(doc, program);
      doc.addPage();
      pageSetup(doc);
      y = 12;
    }

    /* day header */
    fill(doc, C.green);
    doc.rect(margin, y, 2, 8, "F");

    txt(doc, C.green);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.text(`${dayIndex + 1}. GUN`, margin + 5, y + 3);

    txt(doc, C.black);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(tr(day.name || `${dayIndex + 1}. Gun`), margin + 5, y + 8);

    txt(doc, C.grey40);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.text(`${day.exercises.length} hareket`, pw - margin, y + 8, { align: "right" });

    y += dayHeaderH;

    if (day.exercises.length === 0) {
      txt(doc, C.grey40);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(7);
      doc.text("Hareket eklenmedi.", margin + 5, y + 3);
      y += 10;
      return;
    }

    /* table header row */
    fill(doc, C.grey08);
    doc.rect(margin, y, pw - margin * 2, 5.5, "F");
    txt(doc, C.grey60);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(5.5);
    doc.text("HAREKET", COL.name + 2, y + 3.5);
    doc.text("SET", COL.set, y + 3.5);
    doc.text("TEKRAR", COL.reps, y + 3.5);
    doc.text("DINLENME", COL.rest, y + 3.5);
    y += 6;

    /* exercise rows */
    day.exercises.forEach((exercise, i) => {
      /* zebra */
      if (i % 2 === 1) {
        fill(doc, C.grey08);
        doc.rect(margin, y - 1.5, pw - margin * 2, ROW_H, "F");
      }

      /* name + muscle */
      txt(doc, C.black);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.text(tr(exercise.name), COL.name + 2, y + 2, { maxWidth: 82 });

      txt(doc, C.grey60);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(5.5);
      doc.text(tr(exercise.muscleGroup), COL.name + 2, y + 5);

      /* set / reps / rest */
      txt(doc, C.grey80);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.text(String(exercise.sets), COL.set, y + 2);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.text(tr(exercise.reps), COL.reps, y + 2, { maxWidth: 24 });
      doc.text(tr(exercise.rest), COL.rest, y + 2, { maxWidth: 30 });

      y += ROW_H;
    });

    /* spacing between days */
    y += 6;
  });

  pageFooter(doc, program);
}
