export type BodySide = "front" | "back";

export type MuscleGroupId =
  | "upper_trap_left"
  | "upper_trap_right"
  | "glute_med_left"
  | "glute_med_right"
  | "hip_flexor_left"
  | "hip_flexor_right"
  | "hamstring_left"
  | "hamstring_right"
  | "core";

export type Involvement = "primary" | "secondary";

export interface MuscleHighlight {
  id: MuscleGroupId;
  side: BodySide;
  involvement: Involvement;
}

export interface BodyRegionShape {
  id: MuscleGroupId;
  side: BodySide;
  path: string;
}

export const bodyRegionShapes: BodyRegionShape[] = [
  {
    id: "upper_trap_left",
    side: "back",
    path: "M40 18 L55 18 L62 32 L35 32 Z",
  },
  {
    id: "upper_trap_right",
    side: "back",
    path: "M105 18 L120 18 L125 32 L98 32 Z",
  },
  {
    id: "glute_med_left",
    side: "back",
    path: "M48 92 L70 92 L76 110 L45 110 Z",
  },
  {
    id: "glute_med_right",
    side: "back",
    path: "M92 92 L114 92 L118 110 L86 110 Z",
  },
  {
    id: "hamstring_left",
    side: "back",
    path: "M52 112 L70 112 L72 150 L52 150 Z",
  },
  {
    id: "hamstring_right",
    side: "back",
    path: "M96 112 L114 112 L116 150 L96 150 Z",
  },
  {
    id: "hip_flexor_left",
    side: "front",
    path: "M52 92 L72 92 L72 112 L52 112 Z",
  },
  {
    id: "hip_flexor_right",
    side: "front",
    path: "M96 92 L116 92 L116 112 L96 112 Z",
  },
  {
    id: "core",
    side: "front",
    path: "M72 52 L96 52 L98 94 L70 94 Z",
  },
  {
    id: "upper_trap_left",
    side: "front",
    path: "M40 18 L55 18 L62 32 L35 32 Z",
  },
  {
    id: "upper_trap_right",
    side: "front",
    path: "M105 18 L120 18 L125 32 L98 32 Z",
  },
];

export const involvementColors = {
  primary: "#F4A261",
  secondary: "#4CC9F0",
};
