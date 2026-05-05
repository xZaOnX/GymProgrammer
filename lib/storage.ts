import { Program } from "@/types/workout";

export const PROGRAMS_STORAGE_KEY = "gym-programmer.programs";
export const ACTIVE_PROGRAM_KEY = "gym-programmer.activeProgramId";

function isBrowser() {
  return typeof window !== "undefined";
}

export function loadPrograms(): Program[] {
  if (!isBrowser()) {
    return [];
  }

  const raw = window.localStorage.getItem(PROGRAMS_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePrograms(programs: Program[]) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(PROGRAMS_STORAGE_KEY, JSON.stringify(programs));
}

export function saveProgram(program: Program) {
  const programs = loadPrograms();
  const existingIndex = programs.findIndex((item) => item.id === program.id);

  if (existingIndex >= 0) {
    programs[existingIndex] = program;
  } else {
    programs.unshift(program);
  }

  savePrograms(programs);
  setActiveProgramId(program.id);
}

export function getProgram(id: string) {
  return loadPrograms().find((program) => program.id === id) ?? null;
}

export function deleteProgram(id: string) {
  const programs = loadPrograms().filter((program) => program.id !== id);
  savePrograms(programs);

  if (getActiveProgramId() === id) {
    window.localStorage.removeItem(ACTIVE_PROGRAM_KEY);
  }
}

export function clearPrograms() {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.removeItem(PROGRAMS_STORAGE_KEY);
  window.localStorage.removeItem(ACTIVE_PROGRAM_KEY);
}

export function setActiveProgramId(id: string) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(ACTIVE_PROGRAM_KEY, id);
}

export function getActiveProgramId() {
  if (!isBrowser()) {
    return null;
  }

  return window.localStorage.getItem(ACTIVE_PROGRAM_KEY);
}
