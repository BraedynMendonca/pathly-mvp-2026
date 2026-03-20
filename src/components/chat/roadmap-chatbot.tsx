"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Roadmap, RoadmapResource } from "@/types/roadmap";

interface RoadmapChatbotProps {
  roadmap: Roadmap;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  resourcesByPhase?: Array<{
    phaseId: string;
    phaseTitle: string;
    resources: RoadmapResource[];
  }>;
}

interface ChatApiResponse {
  answer: string;
  phaseIds: string[];
  showResources: boolean;
  source: "ai" | "mock";
  error?: string;
}

function createMessageId(): string {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function buildResourceGroups(roadmap: Roadmap, phaseIds: string[]) {
  const targetIds = phaseIds.length > 0 ? phaseIds : roadmap.phases.map((p) => p.id);

  return roadmap.phases
    .filter((phase) => targetIds.includes(phase.id))
    .map((phase) => ({
      phaseId: phase.id,
      phaseTitle: phase.title,
      resources: phase.resources,
    }))
    .filter((group) => group.resources.length > 0);
}

function buildLocalFallbackResponse(
  roadmap: Roadmap,
  question: string,
): Pick<ChatApiResponse, "answer" | "phaseIds" | "showResources"> {
  const lower = question.toLowerCase();
  const phaseNumberMatch = lower.match(/phase\s*(\d+)/i);
  const phaseIds = new Set<string>();

  if (phaseNumberMatch) {
    const phase = roadmap.phases[Number.parseInt(phaseNumberMatch[1], 10) - 1];
    if (phase) {
      phaseIds.add(phase.id);
    }
  }

  roadmap.phases.forEach((phase) => {
    if (lower.includes(phase.title.toLowerCase())) {
      phaseIds.add(phase.id);
    }
  });

  const showResources =
    /(resource|resources|links?|materials|videos?|courses?|articles?)/i.test(
      question,
    );

  const selectedPhases = roadmap.phases.filter((phase) => phaseIds.has(phase.id));
  const answer =
    selectedPhases.length > 0
      ? `Great question. For ${selectedPhases
          .map((phase) => phase.title)
          .join(", ")}, focus on one skill at a time and complete a practical exercise before moving forward.`
      : "Start with the current phase's first 1-2 skills, then check progress before advancing. I can also show resources for a specific phase if you ask.";

  return {
    answer,
    phaseIds: [...phaseIds],
    showResources,
  };
}

export function RoadmapChatbot({ roadmap }: RoadmapChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: createMessageId(),
      role: "assistant",
      content:
        "I am your Pathly coach. Ask me about any phase or step, like: Explain Phase 2, What should I do next, or Show resources for Advanced Topics.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = useMemo(
    () => [
      `Explain ${roadmap.phases[0]?.title ?? "Phase 1"}`,
      `Show resources for ${roadmap.phases[0]?.title ?? "Phase 1"}`,
      "What should I do first this week?",
    ],
    [roadmap.phases],
  );

  const scrollToBottom = () => {
    window.setTimeout(() => {
      scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 40);
  };

  const askQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: question,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);
    scrollToBottom();

    try {
      const response = await fetch("/api/roadmap-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roadmap,
          question,
          history: nextMessages.map((message) => ({
            role: message.role,
            content: message.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Chat route failed with ${response.status}`);
      }

      const data = (await response.json()) as ChatApiResponse;
      const groups = data.showResources
        ? buildResourceGroups(roadmap, data.phaseIds)
        : undefined;

      const assistantMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        content: data.answer,
        resourcesByPhase: groups && groups.length > 0 ? groups : undefined,
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch {
      const fallback = buildLocalFallbackResponse(roadmap, question);
      const groups = fallback.showResources
        ? buildResourceGroups(roadmap, fallback.phaseIds)
        : undefined;

      setMessages((current) => [
        ...current,
        {
          id: createMessageId(),
          role: "assistant",
          content: fallback.answer,
          resourcesByPhase: groups && groups.length > 0 ? groups : undefined,
        },
      ]);
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askQuestion(input);
  };

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[70]">
      {isOpen ? (
        <Card className="pointer-events-auto flex h-[78vh] w-[min(92vw,400px)] flex-col space-y-4 border-border/80 bg-gradient-to-b from-surface to-surface-strong/72 p-4 shadow-[0_35px_80px_-45px_rgba(7,16,34,0.8)]">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CardTitle className="text-base">Pathly Coach</CardTitle>
                <Badge tone="brand">Live</Badge>
              </div>
              <CardDescription className="text-xs">
                Ask about any phase and request relevant resources.
              </CardDescription>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg border border-border bg-surface px-2 py-1 text-xs font-semibold text-muted transition hover:border-brand/40 hover:text-text"
              aria-label="Close chatbot"
            >
              Close
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void askQuestion(prompt)}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-[11px] font-semibold text-muted transition hover:border-brand/40 hover:bg-brand-soft hover:text-text"
                disabled={isLoading}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto rounded-2xl border border-border/85 bg-surface/92 p-3">
            {messages.map((message) => (
              <div key={message.id} className="space-y-2">
                <div
                  className={
                    message.role === "assistant"
                      ? "mr-8 rounded-2xl border border-border bg-surface-strong px-3 py-2 text-sm text-text"
                      : "ml-8 rounded-2xl bg-gradient-to-r from-brand to-brand-strong px-3 py-2 text-sm text-brand-contrast"
                  }
                >
                  {message.content}
                </div>

                {message.resourcesByPhase?.map((group) => (
                  <div
                    key={group.phaseId}
                    className="mr-8 rounded-xl border border-border bg-surface px-3 py-2"
                  >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      {group.phaseTitle} resources
                    </p>
                    <ul className="space-y-1.5">
                      {group.resources.map((resource) => (
                        <li key={resource.id} className="text-sm text-text">
                          <span className="font-semibold">{resource.title}</span>{" "}
                          <span className="text-muted">({resource.type})</span>
                          {resource.link ? (
                            <>
                              {" "}
                              <a
                                href={resource.link}
                                target="_blank"
                                rel="noreferrer"
                                className="font-semibold text-brand hover:text-brand-strong"
                              >
                                Open
                              </a>
                            </>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}

            {isLoading ? (
              <div className="mr-8 rounded-2xl border border-border bg-surface-strong px-3 py-2 text-sm text-muted">
                Thinking through your roadmap question...
              </div>
            ) : null}

            <div ref={scrollRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about steps or resources..."
              disabled={isLoading}
              className="h-11"
            />
            <Button type="submit" disabled={isLoading} className="h-11 px-4">
              {isLoading ? "..." : "Send"}
            </Button>
          </form>
        </Card>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto group flex items-center gap-2 rounded-full border border-brand/35 bg-gradient-to-r from-brand to-brand-strong px-4 py-3 text-sm font-semibold text-brand-contrast shadow-[0_24px_45px_-22px_rgba(10,102,209,0.9)] transition hover:brightness-110"
          aria-label="Open chatbot"
        >
          <span className="grid h-7 w-7 place-content-center rounded-full bg-brand-contrast/15 text-xs">
            AI
          </span>
          Chat with Coach
        </button>
      )}
    </div>
  );
}
