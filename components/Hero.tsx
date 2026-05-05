import { Dumbbell, ListChecks, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="grid min-h-[64vh] items-center gap-8 py-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <div className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
          <Sparkles className="h-4 w-4" />
          Manuel odaklı haftalık antrenman planlayıcı
        </div>
        <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
          Gym Program Oluşturucu
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          Haftalık antrenmanını sade bir ekranda kur. Günleri, hareketleri, setleri,
          tekrarları ve notları düzenle; hazır olduğunda kopyala veya PDF olarak indir.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/builder">
              <Dumbbell className="h-5 w-5" />
              Program Oluştur
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/builder/manual">
              <ListChecks className="h-5 w-5" />
              Kendi Programını Yap
            </Link>
          </Button>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-500">Örnek plan</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-950">Push Pull Legs</h2>
          </div>
          <span className="rounded-md bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
            3 gün
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            ["9", "hareket"],
            ["3", "bölüm"],
            ["PDF", "çıktı"]
          ].map(([value, label]) => (
            <div key={label} className="rounded-md border border-slate-200 bg-slate-50 p-3">
              <p className="text-lg font-semibold text-slate-950">{value}</p>
              <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 divide-y divide-slate-200">
          {[
            ["Push Day", "Bench Press", "Shoulder Press", "Triceps Pushdown"],
            ["Pull Day", "Pull-up", "Barbell Row", "Hammer Curl"],
            ["Leg Day", "Squat", "Romanian Deadlift", "Plank"]
          ].map(([day, ...items]) => (
            <div key={day} className="py-4 first:pt-0 last:pb-0">
              <p className="font-semibold text-blue-700">{day}</p>
              <div className="mt-3 grid gap-2">
                {items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-3 rounded-md bg-slate-50 px-3 py-2 text-sm"
                  >
                    <span className="min-w-0 truncate font-medium text-slate-800">{item}</span>
                    <span className="shrink-0 text-slate-500">3 x 8-12</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
