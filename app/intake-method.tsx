import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ScreenLayout } from "@/components/ScreenLayout";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SectionCard } from "@/components/SectionCard";
import { colors, typography } from "@/constants/theme";

const IntakeMethodScreen = () => {
  const router = useRouter();

  return (
    <ScreenLayout>
      <Text style={typography.title}>Choose your intake path</Text>
      <Text style={styles.subhead}>
        Questions are the primary signal. Photos are optional and only refine confidence.
      </Text>
      <SectionCard>
        <Text style={styles.cardTitle}>Recommended: Questions</Text>
        <Text style={styles.cardText}>Answer a short, adaptive series of questions.</Text>
        <PrimaryButton label="Start questions" onPress={() => router.push("/intake-chat")} />
      </SectionCard>
      <SectionCard>
        <Text style={styles.cardTitle}>Optional: Add photos</Text>
        <Text style={styles.cardText}>
          You can add photos later to refine confidence. Photo analysis is optional and not required.
        </Text>
        <PrimaryButton label="Skip for now" variant="secondary" onPress={() => router.push("/intake-chat")} />
      </SectionCard>
      <View style={styles.footer}>
        <Text style={styles.footerText}>You can change this in Settings any time.</Text>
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
    paddingTop: 8,
  },
  footerText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
});

export default IntakeMethodScreen;
