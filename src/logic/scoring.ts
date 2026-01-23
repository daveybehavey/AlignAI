import { IntakeAnswer, intakeQuestions } from "@/logic/intakeSchema";
import { MuscleHighlight } from "@/logic/bodyDiagram";

export type ConfidenceLevel = "high" | "medium" | "low";

export interface PatternResult {
  id: string;
  label: string;
  summary: string;
  score: number;
  confidence: ConfidenceLevel;
  muscleHighlights: MuscleHighlight[];
}

interface PatternRule {
  questionId: string;
  optionId: string;
  score: number;
}

interface PatternDefinition {
  id: string;
  label: string;
  summary: string;
  rules: PatternRule[];
  muscleHighlights: MuscleHighlight[];
}

const patternDefinitions: PatternDefinition[] = [
  {
    id: "upper_crossed",
    label: "Upper Crossed Tendencies",
    summary: "Forward shoulders and neck tension often link to elevated upper traps and chest tightness.",
    rules: [
      { questionId: "shoulder_position", optionId: "rounded", score: 3 },
      { questionId: "shoulder_position", optionId: "elevated", score: 2 },
      { questionId: "pain_location", optionId: "neck", score: 2 },
      { questionId: "activity_level", optionId: "sedentary", score: 1 },
    ],
    muscleHighlights: [
      { id: "upper_trap_left", side: "back", involvement: "primary" },
      { id: "upper_trap_right", side: "back", involvement: "primary" },
      { id: "upper_trap_left", side: "front", involvement: "secondary" },
      { id: "upper_trap_right", side: "front", involvement: "secondary" },
    ],
  },
  {
    id: "anterior_pelvic_tilt",
    label: "Anterior Pelvic Tilt",
    summary: "Front hip tightness and low back tension can indicate a forward-tilting pelvis.",
    rules: [
      { questionId: "hip_mobility", optionId: "tight_front", score: 3 },
      { questionId: "pain_location", optionId: "low_back", score: 2 },
      { questionId: "standing_posture", optionId: "forward", score: 1 },
    ],
    muscleHighlights: [
      { id: "hip_flexor_left", side: "front", involvement: "primary" },
      { id: "hip_flexor_right", side: "front", involvement: "primary" },
      { id: "core", side: "front", involvement: "secondary" },
    ],
  },
  {
    id: "posterior_chain_dominance",
    label: "Posterior Chain Dominance",
    summary: "Back-of-hip tightness and heel-heavy stance can point to posterior chain overload.",
    rules: [
      { questionId: "hip_mobility", optionId: "tight_back", score: 3 },
      { questionId: "standing_posture", optionId: "backward", score: 2 },
      { questionId: "pain_location", optionId: "hips", score: 1 },
    ],
    muscleHighlights: [
      { id: "glute_med_left", side: "back", involvement: "primary" },
      { id: "glute_med_right", side: "back", involvement: "primary" },
      { id: "hamstring_left", side: "back", involvement: "secondary" },
      { id: "hamstring_right", side: "back", involvement: "secondary" },
    ],
  },
];

export const scoreIntake = (answers: IntakeAnswer[]): PatternResult[] => {
  const answerLookup = new Map<string, string[]>();
  answers.forEach((answer) => {
    answerLookup.set(answer.questionId, answer.optionIds);
  });

  return patternDefinitions
    .map((pattern) => {
      const score = pattern.rules.reduce((total, rule) => {
        const selected = answerLookup.get(rule.questionId) ?? [];
        return selected.includes(rule.optionId) ? total + rule.score : total;
      }, 0);

      return {
        id: pattern.id,
        label: pattern.label,
        summary: pattern.summary,
        score,
        confidence: toConfidence(score),
        muscleHighlights: pattern.muscleHighlights,
      };
    })
    .filter((pattern) => pattern.score > 0)
    .sort((a, b) => b.score - a.score);
};

export const detectRedFlags = (answers: IntakeAnswer[]): string[] => {
  const redFlagAnswer = answers.find((answer) => answer.questionId === "red_flags");
  const selected = redFlagAnswer?.optionIds ?? [];
  if (selected.includes("none") || selected.length === 0) {
    return [];
  }
  return selected.map((id) => {
    switch (id) {
      case "numbness":
        return "Numbness or tingling detected";
      case "sharp_pain":
        return "Sharp or sudden pain reported";
      case "recent_injury":
        return "Recent injury or trauma reported";
      default:
        return "Potential red flag noted";
    }
  });
};

export const buildDefaultAnswers = (): IntakeAnswer[] => {
  return intakeQuestions.map((question) => ({
    questionId: question.id,
    optionIds: [],
  }));
};

const toConfidence = (score: number): ConfidenceLevel => {
  if (score >= 6) {
    return "high";
  }
  if (score >= 3) {
    return "medium";
  }
  return "low";
};
