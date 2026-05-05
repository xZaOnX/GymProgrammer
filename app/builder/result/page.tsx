import { Suspense } from "react";
import { ProgramPreview } from "@/components/ProgramPreview";

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="page-shell text-slate-600">Program hazırlanıyor...</div>}>
      <ProgramPreview />
    </Suspense>
  );
}
