import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { BodyDiagram } from "@/components/BodyDiagram";
import { colors, spacing, typography } from "@/constants/theme";
import { explainResults } from "@/services/ai";
import { useScoredResults } from "@/state/IntakeContext";

const FullReportScreen = () => {
  const router = useRouter();
  const results = useScoredResults();
  const [explanation, setExplanation] = useState<string>("Loading explanation...");

  useEffect(() => {
    let isActive = true;
    explainResults(results).then((text) => {
      if (isActive) {
        setExplanation(text);
      }
    });
    return () => {
      isActive = false;
    };
  }, [results]);

  const highlights = results.flatMap((pattern) => pattern.muscleHighlights);

  return (
    <ScreenLayout>
      <Text style={typography.title}>Full report</Text>
      <Text style={styles.subhead}>Detailed, confidence-based insights for your posture patterns.</Text>
      <SectionCard>
        <Text style={styles.cardTitle}>AI-guided explanation</Text>
        <Text style={styles.cardText}>{explanation}</Text>
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>Muscle involvement (front)</Text>
        <BodyDiagram side="front" highlights={highlights} />
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>Muscle involvement (back)</Text>
        <BodyDiagram side="back" highlights={highlights} />
      </SectionCard>
      {results.map((pattern) => (
        <SectionCard key={pattern.id}>
          <Text style={styles.cardTitle}>{pattern.label}</Text>
          <Text style={styles.cardText}>{pattern.summary}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{pattern.confidence.toUpperCase()} confidence</Text>
          </View>
        </SectionCard>
      ))}
      <View style={styles.actions}>
        <PrimaryButton label="View 4-week plan" onPress={() => router.push("/corrective-plan")} />
        <PrimaryButton label="Go to progress" variant="secondary" onPress={() => router.push("/progress")} />
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  subhead: {
    ...typography.body,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: "600",
  },
  cardText: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "600",
  },
  actions: {
    gap: spacing.sm,
  },
});

export default FullReportScreen;
