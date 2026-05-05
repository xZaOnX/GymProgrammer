"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SelectedExerciseRow } from "@/components/SelectedExerciseRow";
import { SelectedExercise, WorkoutDay } from "@/types/workout";

interface WorkoutDayEditorProps {
  day: WorkoutDay;
  days: WorkoutDay[];
  onRenameDay: (name: string) => void;
  onAddExercise: () => void;
  onUpdateExercise: (exerciseId: string, updates: Partial<SelectedExercise>) => void;
  onDeleteExercise: (exerciseId: string) => void;
  onMoveExerciseToDay: (exerciseId: string, targetDayId: string) => void;
  onDragStart: (dayId: string, exerciseId: string) => void;
  onDropOnDay: () => void;
  onDropOnExercise: (targetExerciseId: string) => void;
}

export function WorkoutDayEditor({
  day,
  days,
  onRenameDay,
  onAddExercise,
  onUpdateExercise,
  onDeleteExercise,
  onMoveExerciseToDay,
  onDragStart,
  onDropOnDay,
  onDropOnExercise
}: WorkoutDayEditorProps) {
  return (
    <Card
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        onDropOnDay();
      }}
    >
      <CardHeader className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <label className="block flex-1 space-y-2">
            <span className="field-label">Antrenman adı</span>
            <Input
              value={day.name}
              onChange={(event) => onRenameDay(event.target.value)}
              placeholder="Push Day"
            />
          </label>
          <Button type="button" onClick={onAddExercise} className="w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            Egzersiz ekle
          </Button>
        </div>
        <CardTitle className="text-base text-slate-600">
          {day.exercises.length} hareket
        </CardTitle>
      </CardHeader>

      <CardContent>
        {day.exercises.length > 0 ? (
          <div className="space-y-3">
            {day.exercises.map((exercise) => (
              <SelectedExerciseRow
                key={exercise.id}
                dayId={day.id}
                exercise={exercise}
                days={days}
                onUpdate={onUpdateExercise}
                onDelete={onDeleteExercise}
                onMoveToDay={onMoveExerciseToDay}
                onDragStart={onDragStart}
                onDropOnExercise={onDropOnExercise}
              />
            ))}
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-sm text-slate-500">
              Hareketi buraya bırakarak günün sonuna taşı.
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={onAddExercise}
            className="min-h-36 w-full cursor-pointer rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            Bu gün boş. Egzersiz ekle veya başka günden hareket sürükle.
          </button>
        )}
      </CardContent>
    </Card>
  );
}
