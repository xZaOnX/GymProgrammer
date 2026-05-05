import { Suspense } from "react";
import { ManualProgramBuilder } from "@/components/ManualProgramBuilder";

export default function ManualBuilderPage() {
  return (
    <Suspense fallback={<div className="page-shell text-slate-600">Program yükleniyor...</div>}>
      <ManualProgramBuilder />
    </Suspense>
  );
}
