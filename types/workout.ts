export const muscleGroups = [
  "Göğüs",
  "Sırt",
  "Omuz",
  "Biceps",
  "Triceps",
  "Bacak",
  "Karın",
  "Kardiyo"
] as const;

export type MuscleGroup = (typeof muscleGroups)[number];

export type Difficulty = "Başlangıç" | "Orta" | "İleri";

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment: string;
  difficulty: Difficulty;
  description: string;
  tips: string;
  alternatives: string[];
}

export interface SelectedExercise {
  id: string;
  exerciseId: string;
  name: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: string;
  rest: string;
  weightNote: string;
  techniqueNote: string;
}

export interface WorkoutDay {
  id: string;
  name: string;
  exercises: SelectedExercise[];
}

export interface Program {
  id: string;
  name: string;
  mode: "manual" | "auto";
  days: WorkoutDay[];
  createdAt: string;
}

export type AutoGoal =
  | "Kas kazanımı"
  | "Güç"
  | "Yağ yakımı"
  | "Genel fitness";

export type ExperienceLevel = "Başlangıç" | "Orta" | "İleri";

export interface AutoProgramInput {
  goal: AutoGoal;
  level: ExperienceLevel;
  equipment: "Tam salon" | "Sadece dumbbell" | "Vücut ağırlığı";
  dayCount: 2 | 3 | 4 | 5 | 6;
}
