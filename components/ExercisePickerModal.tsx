"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ExerciseCard } from "@/components/ExerciseCard";
import { MuscleGroupFilter } from "@/components/MuscleGroupFilter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { exercises } from "@/lib/exercises";
import { Exercise, MuscleGroup } from "@/types/workout";

interface ExercisePickerModalProps {
  open: boolean;
  dayName: string;
  onClose: () => void;
  onSelect: (exercise: Exercise) => void;
  onCreateCustom: (name: string, muscleGroup: MuscleGroup) => void;
}

export function ExercisePickerModal({
  open,
  dayName,
  onClose,
  onSelect,
  onCreateCustom
}: ExercisePickerModalProps) {
  const [activeGroup, setActiveGroup] = useState<MuscleGroup | "Tümü">("Tümü");
  const [query, setQuery] = useState("");
  const [customName, setCustomName] = useState("");
  const [customGroup, setCustomGroup] = useState<MuscleGroup>("Göğüs");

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

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Egzersiz seç"
    >
      <div className="mx-auto flex max-h-[92vh] w-full max-w-6xl flex-col rounded-t-lg border border-slate-200 bg-white shadow-xl sm:rounded-lg">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-4 sm:p-5">
          <div>
            <p className="text-sm font-semibold text-blue-700">{dayName}</p>
            <h2 className="mt-1 text-xl font-semibold text-slate-950">Egzersiz seç</h2>
          </div>
          <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Modalı kapat">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-4 border-b border-slate-200 bg-slate-50 p-4 sm:p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Hareket veya ekipman ara"
              className="pl-10"
            />
          </div>
          <MuscleGroupFilter value={activeGroup} onChange={setActiveGroup} />
        </div>

        <div className="grid gap-4 overflow-y-auto p-4 sm:grid-cols-[1fr_18rem] sm:p-5">
          <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                onSelect={(selected) => {
                  onSelect(selected);
                  onClose();
                }}
              />
            ))}
            {filteredExercises.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500">
                Bu filtrede hareket bulunamadı. Özel egzersiz ekleyebilirsin.
              </div>
            ) : null}
          </div>

          <aside className="h-fit rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-base font-semibold text-slate-950">Özel egzersiz</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Listede olmayan bir hareketi programa ekle.
            </p>
            <div className="mt-4 space-y-3">
              <label className="block space-y-2">
                <span className="field-label">Hareket adı</span>
                <Input
                  value={customName}
                  onChange={(event) => setCustomName(event.target.value)}
                  placeholder="Örn. Landmine Press"
                />
              </label>
              <label className="block space-y-2">
                <span className="field-label">Kas grubu</span>
                <select
                  value={customGroup}
                  onChange={(event) => setCustomGroup(event.target.value as MuscleGroup)}
                  className="field-control"
                >
                  {(["Göğüs", "Sırt", "Omuz", "Biceps", "Triceps", "Bacak", "Karın", "Kardiyo"] as MuscleGroup[]).map(
                    (group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    )
                  )}
                </select>
              </label>
              <Button
                type="button"
                className="w-full"
                disabled={customName.trim().length < 2}
                onClick={() => {
                  onCreateCustom(customName.trim(), customGroup);
                  setCustomName("");
                  onClose();
                }}
              >
                Özel hareketi ekle
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
