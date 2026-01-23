import { StyleSheet, Text, View } from "react-native";
import { ScreenLayout } from "@/components/ScreenLayout";
import { SectionCard } from "@/components/SectionCard";
import { colors, typography } from "@/constants/theme";

const SettingsScreen = () => {
  return (
    <ScreenLayout>
      <Text style={typography.title}>Settings & legal</Text>
      <Text style={styles.subhead}>Manage your account, privacy, and app preferences.</Text>
      <SectionCard>
        <Text style={styles.cardTitle}>Account</Text>
        <Text style={styles.cardText}>Subscription, purchases, and devices (RevenueCat placeholder).</Text>
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>Data & privacy</Text>
        <Text style={styles.cardText}>Control photo usage and data export settings.</Text>
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>Legal</Text>
        <Text style={styles.cardText}>Terms of service • Privacy policy • Educational disclaimer</Text>
      </SectionCard>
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
});

export default SettingsScreen;
