import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Exercise } from "@/types/workout";

interface ExerciseCardProps {
  exercise: Exercise;
  onSelect?: (exercise: Exercise) => void;
}

export function ExerciseCard({ exercise, onSelect }: ExerciseCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="text-base">{exercise.name}</CardTitle>
            <p className="mt-1 text-sm leading-6 text-slate-600">{exercise.description}</p>
          </div>
          {onSelect ? (
            <Button
              type="button"
              size="icon"
              aria-label={`${exercise.name} ekle`}
              onClick={() => onSelect(exercise)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge className="border-blue-200 bg-blue-50 text-blue-700">
            {exercise.muscleGroup}
          </Badge>
          <Badge>{exercise.equipment}</Badge>
          <Badge>{exercise.difficulty}</Badge>
        </div>
        <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
            Teknik ipucu
          </p>
          <p className="mt-1 text-sm leading-6 text-slate-700">{exercise.tips}</p>
        </div>
        <p className="text-xs leading-5 text-slate-500">
          Alternatifler: {exercise.alternatives.join(", ")}
        </p>
      </CardContent>
    </Card>
  );
}
