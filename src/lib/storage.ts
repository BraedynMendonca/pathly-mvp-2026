import { ProgressState, Roadmap, SavedPath } from "@/types/roadmap";

const STORAGE_KEYS = {
  savedPaths: "pathly.savedPaths.v1",
  progress: "pathly.progress.v1",
  theme: "pathly.theme.v1",
};

const LEGACY_KEYS = {
  savedPaths: "learnpath.savedPaths.v1",
  progress: "learnpath.progress.v1",
  theme: "learnpath.theme.v1",
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, data: unknown): void {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(data));
}

export function getSavedPaths(): SavedPath[] {
  if (!isBrowser()) {
    return [];
  }

  const currentValue = window.localStorage.getItem(STORAGE_KEYS.savedPaths);
  const legacyValue = window.localStorage.getItem(LEGACY_KEYS.savedPaths);

  return safeParse<SavedPath[]>(
    currentValue ?? legacyValue,
    [],
  );
}

export function getSavedPathById(id: string): SavedPath | undefined {
  return getSavedPaths().find((path) => path.id === id);
}

export function upsertSavedPath(roadmap: Roadmap): SavedPath[] {
  const existing = getSavedPaths();
  const nextPath: SavedPath = {
    id: roadmap.id,
    goal: roadmap.goal,
    difficulty: roadmap.difficulty,
    estimatedDuration: roadmap.estimatedDuration,
    createdAt: roadmap.createdAt,
    roadmap,
  };

  const filtered = existing.filter((path) => path.id !== roadmap.id);
  const next = [nextPath, ...filtered].slice(0, 20);

  saveJSON(STORAGE_KEYS.savedPaths, next);
  return next;
}

export function getProgressState(): ProgressState {
  if (!isBrowser()) {
    return {};
  }

  const currentValue = window.localStorage.getItem(STORAGE_KEYS.progress);
  const legacyValue = window.localStorage.getItem(LEGACY_KEYS.progress);

  return safeParse<ProgressState>(
    currentValue ?? legacyValue,
    {},
  );
}

export function getCompletedSkillIds(roadmapId: string): string[] {
  const progress = getProgressState();
  return progress[roadmapId] ?? [];
}

export function setCompletedSkillIds(
  roadmapId: string,
  completedSkillIds: string[],
): ProgressState {
  const progress = getProgressState();
  const deduped = Array.from(new Set(completedSkillIds));
  const next: ProgressState = {
    ...progress,
    [roadmapId]: deduped,
  };

  saveJSON(STORAGE_KEYS.progress, next);
  return next;
}

export function toggleSkillCompletion(
  roadmapId: string,
  skillId: string,
): string[] {
  const completed = getCompletedSkillIds(roadmapId);
  const isCompleted = completed.includes(skillId);
  const next = isCompleted
    ? completed.filter((id) => id !== skillId)
    : [...completed, skillId];

  setCompletedSkillIds(roadmapId, next);
  return next;
}

export function calculatePercentComplete(
  totalSkillCount: number,
  completedSkillCount: number,
): number {
  if (totalSkillCount === 0) {
    return 0;
  }

  return Math.round((completedSkillCount / totalSkillCount) * 100);
}

export function getThemePreference(): "light" | "dark" | null {
  if (!isBrowser()) {
    return null;
  }

  const value =
    window.localStorage.getItem(STORAGE_KEYS.theme) ??
    window.localStorage.getItem(LEGACY_KEYS.theme);
  if (value === "light" || value === "dark") {
    return value;
  }

  return null;
}

export function saveThemePreference(theme: "light" | "dark"): void {
  saveJSON(STORAGE_KEYS.theme, theme);
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEYS.theme, theme);
}

export function formatReadableDate(isoDate: string): string {
  const date = new Date(isoDate);

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
