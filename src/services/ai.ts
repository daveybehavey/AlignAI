import { IntakeAnswer } from "@/logic/intakeSchema";
import { PatternResult } from "@/logic/scoring";

export interface FollowupPrompt {
  id: string;
  question: string;
}

export const generateIntakeFollowups = async (_answers: IntakeAnswer[]): Promise<FollowupPrompt[]> => {
  return [
    {
      id: "breathing",
      question: "Do you notice shallow breathing or rib flare when relaxing?",
    },
  ];
};

export const explainResults = async (_patterns: PatternResult[]): Promise<string> => {
  return "These insights reflect the highest-scoring posture patterns based on your answers. AlignAI does not provide medical diagnoses.";
};

export const analyzePosturePhoto = async (_imageUri: string): Promise<{ summary: string; confidenceAdjustment: number }> => {
  return {
    summary: "Photo analysis is currently a placeholder. In production, a vision model will add confidence adjustments.",
    confidenceAdjustment: 0,
  };
};
