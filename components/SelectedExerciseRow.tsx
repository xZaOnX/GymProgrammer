"use client";

import { GripVertical, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MuscleGroup, SelectedExercise, WorkoutDay } from "@/types/workout";

interface SelectedExerciseRowProps {
  dayId: string;
  exercise: SelectedExercise;
  days: WorkoutDay[];
  onUpdate: (exerciseId: string, updates: Partial<SelectedExercise>) => void;
  onDelete: (exerciseId: string) => void;
  onMoveToDay: (exerciseId: string, targetDayId: string) => void;
  onDragStart: (dayId: string, exerciseId: string) => void;
  onDropOnExercise: (targetExerciseId: string) => void;
}

export function SelectedExerciseRow({
  dayId,
  exercise,
  days,
  onUpdate,
  onDelete,
  onMoveToDay,
  onDragStart,
  onDropOnExercise
}: SelectedExerciseRowProps) {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(dayId, exercise.id)}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        onDropOnExercise(exercise.id);
      }}
      className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          className="mt-2 cursor-move rounded-md p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Sürükle"
        >
          <GripVertical className="h-5 w-5" />
        </button>

        <div className="grid min-w-0 flex-1 gap-3 lg:grid-cols-[1.5fr_0.7fr_0.8fr_0.8fr_1.2fr_auto]">
          <label className="space-y-1">
            <span className="field-hint">Hareket</span>
            <Input
              value={exercise.name}
              onChange={(event) => onUpdate(exercise.id, { name: event.target.value })}
            />
          </label>

          <label className="space-y-1">
            <span className="field-hint">Set</span>
            <Input
              type="number"
              min={1}
              value={exercise.sets}
              onChange={(event) =>
                onUpdate(exercise.id, { sets: Number(event.target.value) || 1 })
              }
            />
          </label>

          <label className="space-y-1">
            <span className="field-hint">Tekrar</span>
            <Input
              value={exercise.reps}
              onChange={(event) => onUpdate(exercise.id, { reps: event.target.value })}
              placeholder="8-12"
            />
          </label>

          <label className="space-y-1">
            <span className="field-hint">Dinlenme</span>
            <Input
              value={exercise.rest}
              onChange={(event) => onUpdate(exercise.id, { rest: event.target.value })}
              placeholder="90 sn"
            />
          </label>

          <label className="space-y-1">
            <span className="field-hint">Güne taşı</span>
            <select
              value={dayId}
              onChange={(event) => onMoveToDay(exercise.id, event.target.value)}
              className="field-control"
            >
              {days.map((day) => (
                <option key={day.id} value={day.id}>
                  {day.name}
                </option>
              ))}
            </select>
          </label>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onDelete(exercise.id)}
            className="mt-5 text-red-600 hover:bg-red-50 hover:text-red-700"
            aria-label={`${exercise.name} sil`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <label className="space-y-1">
          <span className="field-hint">Ağırlık notu</span>
          <Input
            value={exercise.weightNote}
            onChange={(event) => onUpdate(exercise.id, { weightNote: event.target.value })}
            placeholder="Örn. son sette RPE 8"
          />
        </label>
        <label className="space-y-1">
          <span className="field-hint">Teknik not</span>
          <Textarea
            value={exercise.techniqueNote}
            onChange={(event) => onUpdate(exercise.id, { techniqueNote: event.target.value })}
            placeholder="Tempo, form veya hareket aralığı notu"
          />
        </label>
      </div>

      <p className="mt-3 text-xs font-semibold text-blue-700">{exercise.muscleGroup as MuscleGroup}</p>
    </div>
  );
}
