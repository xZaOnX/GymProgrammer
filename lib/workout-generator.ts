import { exercises } from "@/lib/exercises";
import {
  AutoProgramInput,
  Exercise,
  MuscleGroup,
  Program,
  SelectedExercise,
  WorkoutDay
} from "@/types/workout";

function createId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function createSelectedExercise(exercise: Exercise): SelectedExercise {
  const isCardio = exercise.muscleGroup === "Kardiyo";
  const isCore = exercise.muscleGroup === "Karın";

  return {
    id: createId("selected"),
    exerciseId: exercise.id,
    name: exercise.name,
    muscleGroup: exercise.muscleGroup,
    sets: isCardio ? 1 : 3,
    reps: isCardio ? "15-25 dk" : isCore ? "30-45 sn" : "8-12",
    rest: isCardio ? "60 sn" : "90 sn",
    weightNote: "",
    techniqueNote: exercise.tips
  };
}

export function createCustomSelectedExercise(name: string, muscleGroup: MuscleGroup): SelectedExercise {
  return {
    id: createId("custom"),
    exerciseId: "custom",
    name,
    muscleGroup,
    sets: muscleGroup === "Kardiyo" ? 1 : 3,
    reps: muscleGroup === "Kardiyo" ? "15-20 dk" : "10-12",
    rest: "90 sn",
    weightNote: "",
    techniqueNote: ""
  };
}

export function createEmptyProgram(dayCount: 2 | 3 | 4 | 5 | 6): Program {
  return {
    id: createId("program"),
    name: "Benim Gym Programım",
    mode: "manual",
    createdAt: new Date().toISOString(),
    days: Array.from({ length: dayCount }, (_, index) => ({
      id: createId("day"),
      name: defaultDayNames(dayCount)[index] ?? `${index + 1}. Gün`,
      exercises: []
    }))
  };
}

export function resizeProgramDays(program: Program, dayCount: 2 | 3 | 4 | 5 | 6): Program {
  const names = defaultDayNames(dayCount);
  const days = Array.from({ length: dayCount }, (_, index) => {
    return (
      program.days[index] ?? {
        id: createId("day"),
        name: names[index] ?? `${index + 1}. Gün`,
        exercises: []
      }
    );
  });

  return { ...program, days };
}

export function generateAutoProgram(input: AutoProgramInput): Program {
  const templates = getTemplate(input.dayCount);
  const days: WorkoutDay[] = templates.map((template, dayIndex) => {
    const selected = template.groups.flatMap((group) =>
      pickExercises(group, input, template.perGroup).map(createSelectedExercise)
    );

    return {
      id: createId("day"),
      name: template.name,
      exercises: selected.slice(0, template.limit ?? 6).map((exercise) =>
        tuneExerciseForGoal(exercise, input)
      )
    };
  });

  return {
    id: createId("program"),
    name: `${input.goal} Programı`,
    mode: "auto",
    days,
    createdAt: new Date().toISOString()
  };
}

function tuneExerciseForGoal(exercise: SelectedExercise, input: AutoProgramInput): SelectedExercise {
  if (exercise.muscleGroup === "Kardiyo") {
    return {
      ...exercise,
      reps: input.goal === "Yağ yakımı" ? "25-35 dk" : "12-20 dk",
      rest: "60 sn"
    };
  }

  if (input.goal === "Güç") {
    return { ...exercise, sets: 4, reps: "4-6", rest: "2-3 dk" };
  }

  if (input.goal === "Yağ yakımı") {
    return { ...exercise, sets: 3, reps: "12-15", rest: "45-60 sn" };
  }

  if (input.level === "Başlangıç") {
    return { ...exercise, sets: 2, reps: "10-12", rest: "90 sn" };
  }

  return exercise;
}

function pickExercises(group: MuscleGroup, input: AutoProgramInput, count: number) {
  const equipmentFilter = (exercise: Exercise) => {
    if (input.equipment === "Tam salon") {
      return true;
    }

    if (input.equipment === "Sadece dumbbell") {
      return /dumbbell|vücut ağırlığı/i.test(exercise.equipment);
    }

    return /vücut ağırlığı|bar$/i.test(exercise.equipment) || exercise.name === "Push-up";
  };

  const difficultyFilter = (exercise: Exercise) => {
    if (input.level === "İleri") {
      return true;
    }

    if (input.level === "Orta") {
      return exercise.difficulty !== "İleri";
    }

    return exercise.difficulty === "Başlangıç";
  };

  const strictMatches = exercises.filter(
    (exercise) =>
      exercise.muscleGroup === group && equipmentFilter(exercise) && difficultyFilter(exercise)
  );

  const fallbackMatches = exercises.filter((exercise) => exercise.muscleGroup === group);
  const source = strictMatches.length > 0 ? strictMatches : fallbackMatches;

  return source.slice(0, count);
}

function defaultDayNames(dayCount: number) {
  if (dayCount === 2) {
    return ["Full Body A", "Full Body B"];
  }

  if (dayCount === 3) {
    return ["Push Day", "Pull Day", "Leg Day"];
  }

  if (dayCount === 4) {
    return ["Upper A", "Lower A", "Upper B", "Lower B"];
  }

  if (dayCount === 5) {
    return ["Göğüs & Triceps", "Sırt & Biceps", "Bacak", "Omuz & Karın", "Full Body"];
  }

  return ["Push A", "Pull A", "Leg A", "Push B", "Pull B", "Leg B"];
}

function getTemplate(dayCount: number) {
  if (dayCount === 2) {
    return [
      { name: "Full Body A", groups: ["Göğüs", "Sırt", "Bacak", "Karın"] as MuscleGroup[], perGroup: 1, limit: 5 },
      { name: "Full Body B", groups: ["Omuz", "Sırt", "Bacak", "Kardiyo"] as MuscleGroup[], perGroup: 1, limit: 5 }
    ];
  }

  if (dayCount === 3) {
    return [
      { name: "Push Day", groups: ["Göğüs", "Omuz", "Triceps"] as MuscleGroup[], perGroup: 2, limit: 6 },
      { name: "Pull Day", groups: ["Sırt", "Biceps"] as MuscleGroup[], perGroup: 2, limit: 5 },
      { name: "Leg Day", groups: ["Bacak", "Karın"] as MuscleGroup[], perGroup: 2, limit: 6 }
    ];
  }

  if (dayCount === 4) {
    return [
      { name: "Upper A", groups: ["Göğüs", "Sırt", "Omuz"] as MuscleGroup[], perGroup: 2, limit: 6 },
      { name: "Lower A", groups: ["Bacak", "Karın"] as MuscleGroup[], perGroup: 2, limit: 5 },
      { name: "Upper B", groups: ["Sırt", "Göğüs", "Biceps", "Triceps"] as MuscleGroup[], perGroup: 1, limit: 6 },
      { name: "Lower B", groups: ["Bacak", "Kardiyo"] as MuscleGroup[], perGroup: 2, limit: 5 }
    ];
  }

  if (dayCount === 5) {
    return [
      { name: "Göğüs & Triceps", groups: ["Göğüs", "Triceps"] as MuscleGroup[], perGroup: 2, limit: 6 },
      { name: "Sırt & Biceps", groups: ["Sırt", "Biceps"] as MuscleGroup[], perGroup: 2, limit: 6 },
      { name: "Bacak", groups: ["Bacak"] as MuscleGroup[], perGroup: 4, limit: 6 },
      { name: "Omuz & Karın", groups: ["Omuz", "Karın"] as MuscleGroup[], perGroup: 2, limit: 5 },
      { name: "Kardiyo & Full Body", groups: ["Kardiyo", "Göğüs", "Sırt", "Bacak"] as MuscleGroup[], perGroup: 1, limit: 5 }
    ];
  }

  return [
    { name: "Push A", groups: ["Göğüs", "Omuz", "Triceps"] as MuscleGroup[], perGroup: 2, limit: 6 },
    { name: "Pull A", groups: ["Sırt", "Biceps"] as MuscleGroup[], perGroup: 2, limit: 5 },
    { name: "Leg A", groups: ["Bacak", "Karın"] as MuscleGroup[], perGroup: 2, limit: 6 },
    { name: "Push B", groups: ["Göğüs", "Omuz", "Triceps"] as MuscleGroup[], perGroup: 1, limit: 5 },
    { name: "Pull B", groups: ["Sırt", "Biceps"] as MuscleGroup[], perGroup: 1, limit: 5 },
    { name: "Leg B", groups: ["Bacak", "Kardiyo"] as MuscleGroup[], perGroup: 2, limit: 6 }
  ];
}
