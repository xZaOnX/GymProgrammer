"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Bot, Dumbbell, ListPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { saveProgram } from "@/lib/storage";
import { generateAutoProgram } from "@/lib/workout-generator";
import { AutoGoal, ExperienceLevel } from "@/types/workout";

const autoSchema = z.object({
  goal: z.enum(["Kas kazanımı", "Güç", "Yağ yakımı", "Genel fitness"]),
  level: z.enum(["Başlangıç", "Orta", "İleri"]),
  equipment: z.enum(["Tam salon", "Sadece dumbbell", "Vücut ağırlığı"]),
  dayCount: z.enum(["2", "3", "4", "5", "6"])
});

type AutoForm = z.infer<typeof autoSchema>;

export function ProgramModeSelector() {
  const router = useRouter();
  const form = useForm<AutoForm>({
    resolver: zodResolver(autoSchema),
    defaultValues: {
      goal: "Kas kazanımı",
      level: "Orta",
      equipment: "Tam salon",
      dayCount: "3"
    }
  });

  const createAutoProgram = form.handleSubmit((values) => {
    const program = generateAutoProgram({
      goal: values.goal as AutoGoal,
      level: values.level as ExperienceLevel,
      equipment: values.equipment,
      dayCount: Number(values.dayCount) as 2 | 3 | 4 | 5 | 6
    });
    saveProgram(program);
    router.push(`/builder/manual?program=${program.id}`);
  });

  return (
    <main className="page-shell">
      <div className="mb-8 max-w-3xl">
        <Button asChild variant="ghost" className="-ml-3 mb-3">
          <Link href="/">Ana sayfaya dön</Link>
        </Button>
        <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
          Program oluşturucu
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          İstersen doğrudan boş bir haftalık planla başla. İstersen hedeflerine göre
          oluşturulan programı açıp hareketleri tek tek düzenle.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        <Card className="border-blue-200 bg-blue-50/70">
          <CardHeader>
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-md bg-blue-600 text-white">
              <ListPlus className="h-5 w-5" />
            </div>
            <CardTitle>Manuel Program Oluştur</CardTitle>
            <CardDescription>
              Günleri, hareketleri, setleri, tekrarları ve notları tamamen sen belirle.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild size="lg" className="w-full">
              <Link href="/builder/manual">
                Kendi Programını Yap
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-md bg-orange-500 text-white">
              <Bot className="h-5 w-5" />
            </div>
            <CardTitle>Otomatik Program Oluştur</CardTitle>
            <CardDescription>
              Hedef, seviye, ekipman ve gün sayısına göre başlangıç programı üret.
              Sonraki ekranda hareketleri silebilir, değiştirebilir ve ekleyebilirsin.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={createAutoProgram} className="grid gap-4">
              <label className="space-y-2">
                <span className="field-label">Hedef</span>
                <select {...form.register("goal")} className="field-control">
                  {(["Kas kazanımı", "Güç", "Yağ yakımı", "Genel fitness"] as AutoGoal[]).map(
                    (goal) => (
                      <option key={goal} value={goal}>
                        {goal}
                      </option>
                    )
                  )}
                </select>
              </label>
              <label className="space-y-2">
                <span className="field-label">Seviye</span>
                <select {...form.register("level")} className="field-control">
                  {(["Başlangıç", "Orta", "İleri"] as ExperienceLevel[]).map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-2">
                <span className="field-label">Ekipman</span>
                <select {...form.register("equipment")} className="field-control">
                  {["Tam salon", "Sadece dumbbell", "Vücut ağırlığı"].map((equipment) => (
                    <option key={equipment} value={equipment}>
                      {equipment}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-2">
                <span className="field-label">Haftalık gün</span>
                <select {...form.register("dayCount")} className="field-control">
                  {[2, 3, 4, 5, 6].map((count) => (
                    <option key={count} value={String(count)}>
                      {count} gün
                    </option>
                  ))}
                </select>
              </label>
              <Button type="submit" size="lg" variant="accent" className="mt-2 w-full">
                <Dumbbell className="h-5 w-5" />
                Otomatik oluştur ve düzenle
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
