"use client";

import { Button } from "@/components/ui/button";
import { allMuscleGroups } from "@/lib/exercises";
import { cn } from "@/lib/utils";
import { MuscleGroup } from "@/types/workout";

interface MuscleGroupFilterProps {
  value: MuscleGroup | "Tümü";
  onChange: (value: MuscleGroup | "Tümü") => void;
  includeAll?: boolean;
  className?: string;
}

export function MuscleGroupFilter({
  value,
  onChange,
  includeAll = true,
  className
}: MuscleGroupFilterProps) {
  const groups = includeAll ? (["Tümü", ...allMuscleGroups] as const) : allMuscleGroups;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {groups.map((group) => (
        <Button
          key={group}
          type="button"
          size="sm"
          variant={value === group ? "default" : "secondary"}
          onClick={() => onChange(group)}
          className="h-9"
        >
          {group}
        </Button>
      ))}
    </div>
  );
}
