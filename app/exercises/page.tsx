"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ExerciseCard } from "@/components/ExerciseCard";
import { MuscleGroupFilter } from "@/components/MuscleGroupFilter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { exercises } from "@/lib/exercises";
import { MuscleGroup } from "@/types/workout";

export default function ExercisesPage() {
  const [activeGroup, setActiveGroup] = useState<MuscleGroup | "Tümü">("Tümü");
  const [query, setQuery] = useState("");

  const filteredExercises = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");

    return exercises.filter((exercise) => {
      const matchesGroup = activeGroup === "Tümü" || exercise.muscleGroup === activeGroup;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        exercise.name.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
        exercise.equipment.toLocaleLowerCase("tr-TR").includes(normalizedQuery);

      return matchesGroup && matchesQuery;
    });
  }, [activeGroup, query]);

  return (
    <main className="page-shell">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Button asChild variant="ghost" className="-ml-3 mb-3">
            <Link href="/">Ana sayfaya dön</Link>
          </Button>
          <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            Egzersiz kütüphanesi
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Statik hareket verisi; kas grubu, ekipman, zorluk, açıklama, teknik ipucu
            ve alternatif hareketlerle birlikte listelenir.
          </p>
        </div>
        <Button asChild>
          <Link href="/builder/manual">Programına hareket ekle</Link>
        </Button>
      </div>

      <div className="mb-5 grid gap-4">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Hareket veya ekipman ara"
        />
        <MuscleGroupFilter value={activeGroup} onChange={setActiveGroup} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredExercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>
    </main>
  );
}
