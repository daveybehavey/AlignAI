export interface PlanWeek {
  week: number;
  focus: string;
  sessions: string[];
}

export const correctivePlan: PlanWeek[] = [
  {
    week: 1,
    focus: "Awareness & gentle mobility",
    sessions: ["Daily posture reset (5 min)", "Hip flexor mobility", "Breathing + core activation"],
  },
  {
    week: 2,
    focus: "Foundational strength",
    sessions: ["Glute activation circuit", "Thoracic extension", "Core stability holds"],
  },
  {
    week: 3,
    focus: "Integrated movement",
    sessions: ["Split-stance balance", "Upper back endurance", "Dynamic hip control"],
  },
  {
    week: 4,
    focus: "Progress & reload",
    sessions: ["Full-body patterning", "Strength endurance", "Re-check posture baseline"],
  },
];
