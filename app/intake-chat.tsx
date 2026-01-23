import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { colors, spacing, typography } from "@/constants/theme";
import { intakeQuestions } from "@/logic/intakeSchema";
import { detectRedFlags } from "@/logic/scoring";
import { useIntake } from "@/state/IntakeContext";

const IntakeChatScreen = () => {
  const router = useRouter();
  const { answers, updateAnswer } = useIntake();
  const [stepIndex, setStepIndex] = useState(0);

  const question = intakeQuestions[stepIndex];
  const currentAnswer = answers.find((answer) => answer.questionId === question.id);

  const selectedOptions = currentAnswer?.optionIds ?? [];

  const toggleOption = (optionId: string) => {
    if (question.type === "single") {
      updateAnswer(question.id, [optionId]);
      return;
    }

    if (selectedOptions.includes(optionId)) {
      updateAnswer(
        question.id,
        selectedOptions.filter((id) => id !== optionId)
      );
    } else {
      updateAnswer(question.id, [...selectedOptions, optionId]);
    }
  };

  const progress = useMemo(() => ((stepIndex + 1) / intakeQuestions.length) * 100, [stepIndex]);

  const handleNext = () => {
    if (stepIndex < intakeQuestions.length - 1) {
      setStepIndex((prev) => prev + 1);
      return;
    }
    router.push("/results-preview");
  };

  const redFlags = useMemo(() => detectRedFlags(answers), [answers]);

  return (
    <ScreenLayout>
      <Text style={typography.title}>Intake questions</Text>
      <Text style={styles.progressLabel}>{`Step ${stepIndex + 1} of ${intakeQuestions.length}`}</Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>
      <SectionCard>
        <Text style={styles.prompt}>{question.prompt}</Text>
        <View style={styles.options}>
          {question.options.map((option) => {
            const isSelected = selectedOptions.includes(option.id);
            return (
              <PrimaryButton
                key={option.id}
                label={option.label}
                variant={isSelected ? "primary" : "secondary"}
                onPress={() => toggleOption(option.id)}
              />
            );
          })}
        </View>
      </SectionCard>
      {redFlags.length > 0 && stepIndex === intakeQuestions.length - 1 ? (
        <SectionCard>
          <Text style={styles.cardTitle}>We noticed a few red flags</Text>
          {redFlags.map((flag) => (
            <Text key={flag} style={styles.cardText}>
              • {flag}
            </Text>
          ))}
          <Text style={styles.cardText}>
            Consider professional care if these symptoms persist or worsen.
          </Text>
        </SectionCard>
      ) : null}
      <View style={styles.actions}>
        {stepIndex > 0 ? (
          <PrimaryButton label="Back" variant="ghost" onPress={() => setStepIndex((prev) => prev - 1)} />
        ) : null}
        <PrimaryButton label={stepIndex === intakeQuestions.length - 1 ? "See results" : "Next"} onPress={handleNext} />
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  progressLabel: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  progressBar: {
    height: 6,
    borderRadius: 4,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  progressFill: {
    height: 6,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  prompt: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "600",
  },
  options: {
    gap: spacing.sm,
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: "600",
  },
  cardText: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
});

export default IntakeChatScreen;
