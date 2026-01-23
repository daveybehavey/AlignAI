import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { colors, spacing, typography } from "@/constants/theme";

const ProgressScreen = () => {
  const router = useRouter();

  return (
    <ScreenLayout>
      <Text style={typography.title}>Progress & re-checks</Text>
      <Text style={styles.subhead}>Track how you feel and repeat the intake for updated insights.</Text>
      <SectionCard>
        <Text style={styles.cardTitle}>Latest check-in</Text>
        <Text style={styles.cardText}>No check-ins logged yet. Start your first re-check.</Text>
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>Re-check reminders</Text>
        <Text style={styles.cardText}>Set a weekly reminder to re-answer questions and monitor changes.</Text>
        <PrimaryButton label="Set reminder" variant="secondary" onPress={() => {}} />
      </SectionCard>
      <View style={styles.actions}>
        <PrimaryButton label="Start re-check" onPress={() => router.push("/intake-chat")} />
        <PrimaryButton label="Go to settings" variant="ghost" onPress={() => router.push("/settings")} />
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
  actions: {
    gap: spacing.sm,
  },
});

export default ProgressScreen;
