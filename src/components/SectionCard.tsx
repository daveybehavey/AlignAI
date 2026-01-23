import { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";
import { colors, spacing } from "@/constants/theme";

export const SectionCard = ({ children }: PropsWithChildren) => {
  return <View style={styles.card}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: spacing.md,
    gap: spacing.sm,
  },
});
