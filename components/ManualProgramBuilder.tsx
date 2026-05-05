"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ExercisePickerModal } from "@/components/ExercisePickerModal";
import { WorkoutDayEditor } from "@/components/WorkoutDayEditor";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getProgram, saveProgram } from "@/lib/storage";
import {
  createCustomSelectedExercise,
  createEmptyProgram,
  createSelectedExercise,
  resizeProgramDays
} from "@/lib/workout-generator";
import { Exercise, MuscleGroup, Program, SelectedExercise } from "@/types/workout";

const settingsSchema = z.object({
  name: z.string().min(2, "Program adı en az 2 karakter olmalı."),
  dayCount: z.enum(["2", "3", "4", "5", "6"])
});

type SettingsForm = z.infer<typeof settingsSchema>;

type DragState = {
  fromDayId: string;
  exerciseId: string;
} | null;

export function ManualProgramBuilder() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [program, setProgram] = useState<Program>(() => createEmptyProgram(3));
  const [pickerDayId, setPickerDayId] = useState<string | null>(null);
  const dragStateRef = useRef<DragState>(null);

  const form = useForm<SettingsForm>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: "Benim Gym Programım",
      dayCount: "3"
    }
  });

  useEffect(() => {
    const programId = searchParams.get("program");
    if (!programId) {
      return;
    }

    const stored = getProgram(programId);
    if (!stored) {
      return;
    }

    setProgram(stored);
    form.reset({
      name: stored.name,
      dayCount: String(stored.days.length) as SettingsForm["dayCount"]
    });
  }, [form, searchParams]);

  const watchedName = form.watch("name");
  const watchedDayCount = form.watch("dayCount");

  useEffect(() => {
    setProgram((current) => {
      if (current.name === watchedName) {
        return current;
      }

      return { ...current, name: watchedName };
    });
  }, [watchedName]);

  useEffect(() => {
    const nextCount = Number(watchedDayCount) as 2 | 3 | 4 | 5 | 6;
    setProgram((current) => {
      if (current.days.length === nextCount) {
        return current;
      }

      return resizeProgramDays(current, nextCount);
    });
  }, [watchedDayCount]);

  const pickerDay = program.days.find((day) => day.id === pickerDayId) ?? null;

  function updateDayName(dayId: string, name: string) {
    setProgram((current) => ({
      ...current,
      days: current.days.map((day) => (day.id === dayId ? { ...day, name } : day))
    }));
  }

  function addExerciseToDay(dayId: string, exercise: Exercise) {
    setProgram((current) => ({
      ...current,
      days: current.days.map((day) =>
        day.id === dayId
          ? { ...day, exercises: [...day.exercises, createSelectedExercise(exercise)] }
          : day
      )
    }));
  }

  function addCustomExerciseToDay(dayId: string, name: string, muscleGroup: MuscleGroup) {
    setProgram((current) => ({
      ...current,
      days: current.days.map((day) =>
        day.id === dayId
          ? { ...day, exercises: [...day.exercises, createCustomSelectedExercise(name, muscleGroup)] }
          : day
      )
    }));
  }

  function updateExercise(dayId: string, exerciseId: string, updates: Partial<SelectedExercise>) {
    setProgram((current) => ({
      ...current,
      days: current.days.map((day) =>
        day.id === dayId
          ? {
              ...day,
              exercises: day.exercises.map((exercise) =>
                exercise.id === exerciseId ? { ...exercise, ...updates } : exercise
              )
            }
          : day
      )
    }));
  }

  function deleteExercise(dayId: string, exerciseId: string) {
    setProgram((current) => ({
      ...current,
      days: current.days.map((day) =>
        day.id === dayId
          ? { ...day, exercises: day.exercises.filter((exercise) => exercise.id !== exerciseId) }
          : day
      )
    }));
  }

  function moveExercise(fromDayId: string, exerciseId: string, targetDayId: string, beforeExerciseId?: string) {
    if (fromDayId === targetDayId && exerciseId === beforeExerciseId) {
      return;
    }

    setProgram((current) => {
      let movingExercise: SelectedExercise | null = null;

      const daysWithoutExercise = current.days.map((day) => {
        if (day.id !== fromDayId) {
          return day;
        }

        return {
          ...day,
          exercises: day.exercises.filter((exercise) => {
            if (exercise.id === exerciseId) {
              movingExercise = exercise;
              return false;
            }

            return true;
          })
        };
      });

      if (!movingExercise) {
        return current;
      }

      return {
        ...current,
        days: daysWithoutExercise.map((day) => {
          if (day.id !== targetDayId) {
            return day;
          }

          const exercises = [...day.exercises];
          const targetIndex = beforeExerciseId
            ? exercises.findIndex((exercise) => exercise.id === beforeExerciseId)
            : -1;

          if (targetIndex >= 0) {
            exercises.splice(targetIndex, 0, movingExercise as SelectedExercise);
          } else {
            exercises.push(movingExercise as SelectedExercise);
          }

          return { ...day, exercises };
        })
      };
    });
  }

  function submitProgram() {
    form.handleSubmit(() => {
      const nextProgram = {
        ...program,
        name: form.getValues("name"),
        createdAt: program.createdAt || new Date().toISOString()
      };
      saveProgram(nextProgram);
      router.push(`/builder/result?id=${nextProgram.id}`);
    })();
  }

  return (
    <main className="page-shell">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Button asChild variant="ghost" className="-ml-3 mb-2">
            <Link href="/builder">
              <ArrowLeft className="h-4 w-4" />
              Mod seçimine dön
            </Link>
          </Button>
          <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
            Kendi programını yap
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Haftalık günlerini kur, her güne hareket ekle, set-tekrar-dinlenme ve notları düzenle.
            Hareketleri sürükleyerek aynı gün içinde sırala veya başka güne taşı.
          </p>
        </div>
        <Button type="button" size="lg" onClick={submitProgram} className="w-full sm:w-auto">
          <Save className="h-4 w-4" />
          Kaydet ve görüntüle
        </Button>
      </div>

      <Card className="mb-6">
        <CardContent className="grid gap-4 p-5 md:grid-cols-[1fr_14rem]">
          <label className="space-y-2">
            <span className="field-label">Program adı</span>
            <Input {...form.register("name")} placeholder="Örn. 12 Haftalık Push Pull Legs" />
            {form.formState.errors.name ? (
              <span className="text-xs font-medium text-red-600">{form.formState.errors.name.message}</span>
            ) : null}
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
        </CardContent>
      </Card>

      <div className="space-y-5">
        {program.days.map((day) => (
          <WorkoutDayEditor
            key={day.id}
            day={day}
            days={program.days}
            onRenameDay={(name) => updateDayName(day.id, name)}
            onAddExercise={() => setPickerDayId(day.id)}
            onUpdateExercise={(exerciseId, updates) => updateExercise(day.id, exerciseId, updates)}
            onDeleteExercise={(exerciseId) => deleteExercise(day.id, exerciseId)}
            onMoveExerciseToDay={(exerciseId, targetDayId) => moveExercise(day.id, exerciseId, targetDayId)}
            onDragStart={(fromDayId, exerciseId) => {
              dragStateRef.current = { fromDayId, exerciseId };
            }}
            onDropOnDay={() => {
              const dragState = dragStateRef.current;
              if (!dragState) {
                return;
              }
              moveExercise(dragState.fromDayId, dragState.exerciseId, day.id);
              dragStateRef.current = null;
            }}
            onDropOnExercise={(targetExerciseId) => {
              const dragState = dragStateRef.current;
              if (!dragState) {
                return;
              }
              moveExercise(dragState.fromDayId, dragState.exerciseId, day.id, targetExerciseId);
              dragStateRef.current = null;
            }}
          />
        ))}
      </div>

      <ExercisePickerModal
        open={Boolean(pickerDay)}
        dayName={pickerDay?.name ?? ""}
        onClose={() => setPickerDayId(null)}
        onSelect={(exercise) => {
          if (pickerDayId) {
            addExerciseToDay(pickerDayId, exercise);
          }
        }}
        onCreateCustom={(name, muscleGroup) => {
          if (pickerDayId) {
            addCustomExerciseToDay(pickerDayId, name, muscleGroup);
          }
        }}
      />
    </main>
  );
}
