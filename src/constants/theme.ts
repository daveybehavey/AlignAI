export const colors = {
  background: "#0B1215",
  surface: "#121C21",
  card: "#162228",
  textPrimary: "#E6F1F4",
  textSecondary: "#A6B7BE",
  accent: "#4CC9F0",
  accentMuted: "#2C879F",
  warning: "#F4A261",
  success: "#2A9D8F",
};

export const spacing = {
  xs: 6,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
};

export const typography = {
  title: {
    fontSize: 26,
    fontWeight: "700" as const,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: colors.textPrimary,
  },
  body: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 21,
  },
};
