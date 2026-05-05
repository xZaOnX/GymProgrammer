import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WorkoutDay } from "@/types/workout";

interface WorkoutCardProps {
  day: WorkoutDay;
  index: number;
}

export function WorkoutCard({ day, index }: WorkoutCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-700">{index + 1}. Gün</p>
            <CardTitle className="mt-1">{day.name}</CardTitle>
          </div>
          <Badge>{day.exercises.length} hareket</Badge>
        </div>
      </CardHeader>
      <CardContent>
        {day.exercises.length > 0 ? (
          <div className="space-y-3">
            {day.exercises.map((exercise) => (
              <div key={exercise.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-950">{exercise.name}</h3>
                    <p className="mt-1 text-sm font-medium text-blue-700">{exercise.muscleGroup}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <Badge>{exercise.sets} set</Badge>
                    <Badge>{exercise.reps}</Badge>
                    <Badge>{exercise.rest}</Badge>
                  </div>
                </div>
                {(exercise.weightNote || exercise.techniqueNote) ? (
                  <div className="mt-3 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
                    {exercise.weightNote ? (
                      <p>
                        <span className="font-semibold text-slate-950">Ağırlık:</span>{" "}
                        {exercise.weightNote}
                      </p>
                    ) : null}
                    {exercise.techniqueNote ? (
                      <p>
                        <span className="font-semibold text-slate-950">Teknik:</span>{" "}
                        {exercise.techniqueNote}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500">
            Bu güne henüz hareket eklenmedi.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
