import { StyleSheet, View } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import { colors } from "@/constants/theme";
import { BodySide, MuscleHighlight, bodyRegionShapes, involvementColors } from "@/logic/bodyDiagram";

interface BodyDiagramProps {
  side: BodySide;
  highlights: MuscleHighlight[];
}

export const BodyDiagram = ({ side, highlights }: BodyDiagramProps) => {
  const shapes = bodyRegionShapes.filter((shape) => shape.side === side);
  return (
    <View style={styles.container}>
      <Svg width={180} height={220} viewBox="0 0 160 200">
        <Rect x={68} y={8} width={24} height={24} rx={12} fill={colors.surface} />
        <Rect x={60} y={32} width={40} height={70} rx={16} fill={colors.surface} />
        <Rect x={45} y={40} width={18} height={70} rx={8} fill={colors.surface} />
        <Rect x={97} y={40} width={18} height={70} rx={8} fill={colors.surface} />
        <Rect x={58} y={102} width={16} height={85} rx={8} fill={colors.surface} />
        <Rect x={86} y={102} width={16} height={85} rx={8} fill={colors.surface} />
        {shapes.map((shape) => {
          const highlight = highlights.find((item) => item.id === shape.id && item.side === side);
          if (!highlight) {
            return null;
          }
          return (
            <Path
              key={`${shape.side}-${shape.id}`}
              d={shape.path}
              fill={involvementColors[highlight.involvement]}
              opacity={0.85}
            />
          );
        })}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
    borderRadius: 24,
    paddingVertical: 16,
  },
});
