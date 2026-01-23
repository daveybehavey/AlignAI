import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { colors, spacing, typography } from "@/constants/theme";
import { useScoredResults } from "@/state/IntakeContext";

const ResultsPreviewScreen = () => {
  const router = useRouter();
  const results = useScoredResults();
  const preview = results.slice(0, 3);

  return (
    <ScreenLayout>
      <Text style={typography.title}>Your top patterns</Text>
      <Text style={styles.subhead}>These are educational insights based on your answers.</Text>
      {preview.map((pattern) => (
        <SectionCard key={pattern.id}>
          <Text style={styles.cardTitle}>{pattern.label}</Text>
          <Text style={styles.cardText}>{pattern.summary}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{pattern.confidence.toUpperCase()} confidence</Text>
          </View>
        </SectionCard>
      ))}
      <SectionCard>
        <Text style={styles.cardTitle}>Unlock the full report</Text>
        <Text style={styles.cardText}>
          See muscle-level highlights, detailed explanations, and your 4-week corrective plan.
        </Text>
        <PrimaryButton label="View premium options" onPress={() => router.push("/paywall")} />
      </SectionCard>
      <View style={styles.actions}>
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

export default ResultsPreviewScreen;
