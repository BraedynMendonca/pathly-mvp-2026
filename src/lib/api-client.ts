import { Roadmap } from "@/types/roadmap";

export interface GenerateRoadmapResponse {
  roadmap: Roadmap;
  source: "ai" | "mock";
  error?: string;
}

export async function generateRoadmapFromApi(
  goal: string,
  refinePrompt?: string,
): Promise<GenerateRoadmapResponse> {
  const response = await fetch("/api/roadmap", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      goal,
      refinePrompt,
    }),
  });

  if (!response.ok) {
    throw new Error(`Roadmap API failed with status ${response.status}`);
  }

  return (await response.json()) as GenerateRoadmapResponse;
}
