import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { colors, spacing, typography } from "@/constants/theme";

const PaywallScreen = () => {
  const router = useRouter();

  return (
    <ScreenLayout>
      <Text style={typography.title}>Upgrade to AlignAI Premium</Text>
      <Text style={styles.subhead}>Unlock the full report, muscle diagram, and 4-week plan.</Text>
      <SectionCard>
        <Text style={styles.cardTitle}>Monthly</Text>
        <Text style={styles.cardText}>Full access billed monthly.</Text>
        <PrimaryButton label="Choose monthly" onPress={() => router.push("/full-report")} />
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>Yearly</Text>
        <Text style={styles.cardText}>Save with a yearly subscription.</Text>
        <PrimaryButton label="Choose yearly" onPress={() => router.push("/full-report")} />
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>Lifetime</Text>
        <Text style={styles.cardText}>One-time unlock for life.</Text>
        <PrimaryButton label="Choose lifetime" onPress={() => router.push("/full-report")} />
      </SectionCard>
      <View style={styles.footer}>
        <PrimaryButton label="Not now" variant="ghost" onPress={() => router.push("/results-preview")} />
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
  footer: {
    paddingTop: spacing.sm,
  },
});

export default PaywallScreen;
