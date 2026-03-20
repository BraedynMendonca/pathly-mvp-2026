import { Roadmap } from "@/types/roadmap";

export function getTotalSkillCount(roadmap: Roadmap): number {
  return roadmap.phases.reduce((total, phase) => total + phase.skills.length, 0);
}

export function getAllSkillIds(roadmap: Roadmap): string[] {
  return roadmap.phases.flatMap((phase) => phase.skills.map((skill) => skill.id));
}
