import { StyleSheet, Text } from "react-native";
import { useRouter } from "expo-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { colors, spacing, typography } from "@/constants/theme";
import { correctivePlan } from "@/logic/plan";

const CorrectivePlanScreen = () => {
  const router = useRouter();

  return (
    <ScreenLayout>
      <Text style={typography.title}>4-week corrective plan</Text>
      <Text style={styles.subhead}>A structured progression aligned to your top patterns.</Text>
      {correctivePlan.map((week) => (
        <SectionCard key={week.week}>
          <Text style={styles.cardTitle}>{`Week ${week.week}: ${week.focus}`}</Text>
          {week.sessions.map((session) => (
            <Text key={session} style={styles.cardText}>
              • {session}
            </Text>
          ))}
        </SectionCard>
      ))}
      <PrimaryButton label="Log progress" onPress={() => router.push("/progress")} />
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
  footer: {
    marginTop: spacing.sm,
  },
});

export default CorrectivePlanScreen;
