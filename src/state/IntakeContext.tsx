import { createContext, PropsWithChildren, useContext, useMemo, useState } from "react";
import { IntakeAnswer } from "@/logic/intakeSchema";
import { buildDefaultAnswers, scoreIntake } from "@/logic/scoring";

interface IntakeState {
  answers: IntakeAnswer[];
  updateAnswer: (questionId: string, optionIds: string[]) => void;
}

const IntakeContext = createContext<IntakeState | undefined>(undefined);

export const IntakeProvider = ({ children }: PropsWithChildren) => {
  const [answers, setAnswers] = useState<IntakeAnswer[]>(() => buildDefaultAnswers());

  const updateAnswer = (questionId: string, optionIds: string[]) => {
    setAnswers((prev) =>
      prev.map((answer) => (answer.questionId === questionId ? { ...answer, optionIds } : answer))
    );
  };

  const value = useMemo(() => ({ answers, updateAnswer }), [answers]);

  return <IntakeContext.Provider value={value}>{children}</IntakeContext.Provider>;
};

export const useIntake = () => {
  const context = useContext(IntakeContext);
  if (!context) {
    throw new Error("useIntake must be used within IntakeProvider");
  }
  return context;
};

export const useScoredResults = () => {
  const { answers } = useIntake();
  return useMemo(() => scoreIntake(answers), [answers]);
};
