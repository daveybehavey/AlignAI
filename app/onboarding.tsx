import { Text, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { colors, spacing, typography } from "@/constants/theme";

const OnboardingScreen = () => {
  const router = useRouter();

  return (
    <ScreenLayout>
      <Text style={typography.title}>Welcome to AlignAI</Text>
      <Text style={styles.subhead}>
        AlignAI helps you understand posture and movement imbalances using guided questions and optional photos.
      </Text>
      <SectionCard>
        <Text style={styles.cardTitle}>Important disclaimer</Text>
        <Text style={styles.cardText}>
          AlignAI provides educational insights only and does not diagnose medical conditions. If you have
          significant pain or recent injury, seek care from a qualified professional.
        </Text>
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>How it works</Text>
        <Text style={styles.cardText}>
          Answer adaptive questions, optionally add posture photos, and receive a confidence-based summary and
          corrective plan.
        </Text>
      </SectionCard>
      <View style={styles.actions}>
        <PrimaryButton label="Continue" onPress={() => router.push("/intake-method")} />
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
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
});

export default OnboardingScreen;
