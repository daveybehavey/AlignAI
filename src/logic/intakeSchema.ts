export type IntakeQuestionType = "single" | "multi";

export interface IntakeOption {
  id: string;
  label: string;
}

export interface IntakeQuestion {
  id: string;
  type: IntakeQuestionType;
  prompt: string;
  options: IntakeOption[];
}

export interface IntakeAnswer {
  questionId: string;
  optionIds: string[];
}

export const intakeQuestions: IntakeQuestion[] = [
  {
    id: "activity_level",
    type: "single",
    prompt: "How would you describe your typical activity level?",
    options: [
      { id: "sedentary", label: "Mostly seated or low movement" },
      { id: "moderate", label: "Mix of sitting and movement" },
      { id: "active", label: "Active most days" },
    ],
  },
  {
    id: "pain_location",
    type: "multi",
    prompt: "Where do you notice recurring discomfort or tension?",
    options: [
      { id: "neck", label: "Neck / upper shoulders" },
      { id: "low_back", label: "Low back" },
      { id: "hips", label: "Hips or glutes" },
      { id: "knees", label: "Knees" },
    ],
  },
  {
    id: "standing_posture",
    type: "single",
    prompt: "When standing, where do you feel your weight bias?",
    options: [
      { id: "forward", label: "More on the front of my feet" },
      { id: "backward", label: "More on my heels" },
      { id: "even", label: "Evenly distributed" },
    ],
  },
  {
    id: "shoulder_position",
    type: "single",
    prompt: "How do your shoulders typically feel?",
    options: [
      { id: "rounded", label: "Rounded forward" },
      { id: "elevated", label: "Lifted / tense" },
      { id: "neutral", label: "Neutral" },
    ],
  },
  {
    id: "hip_mobility",
    type: "single",
    prompt: "How do your hips feel during daily movement?",
    options: [
      { id: "tight_front", label: "Tight in the front" },
      { id: "tight_back", label: "Tight in the back" },
      { id: "balanced", label: "Balanced" },
    ],
  },
  {
    id: "red_flags",
    type: "multi",
    prompt: "Select any that apply right now.",
    options: [
      { id: "numbness", label: "Numbness or tingling" },
      { id: "sharp_pain", label: "Sharp or sudden pain" },
      { id: "recent_injury", label: "Recent injury or trauma" },
      { id: "none", label: "None of these" },
    ],
  },
];
