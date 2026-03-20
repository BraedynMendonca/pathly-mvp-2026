export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export type ResourceType =
  | "video"
  | "article"
  | "course"
  | "practice"
  | "project";

export interface RoadmapResource {
  id: string;
  title: string;
  type: ResourceType;
  description: string;
  link?: string;
}

export interface RoadmapSkill {
  id: string;
  title: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  description: string;
  duration: string;
  skills: RoadmapSkill[];
  resources: RoadmapResource[];
}

export interface Roadmap {
  id: string;
  goal: string;
  summary: string;
  difficulty: Difficulty;
  estimatedDuration: string;
  phases: RoadmapPhase[];
  createdAt: string;
  refinementNotes?: string[];
}

export interface SavedPath {
  id: string;
  goal: string;
  difficulty: Difficulty;
  estimatedDuration: string;
  createdAt: string;
  roadmap: Roadmap;
}

export type ProgressState = Record<string, string[]>;

export interface GenerateRoadmapOptions {
  refinePrompt?: string;
}

export interface RoadmapProvider {
  generateRoadmap(goal: string, options?: GenerateRoadmapOptions): Roadmap;
}
