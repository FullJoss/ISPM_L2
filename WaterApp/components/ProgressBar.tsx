import { useThemeColor } from "@/hooks/useThemeColor";
import { StyleSheet, View, ViewStyle } from "react-native";
import ThemedText from "./ThemedText";

type Props = {
  style?: ViewStyle;
  value: number;
  title?: string;
};

export default function ProgressBar({ value }: Props) {
  const palete = useThemeColor();

  return (
    <View style={[{ backgroundColor: palete.grayLight }, styles.container]}>
      <View
        style={{ backgroundColor: palete.tint, width: `${value}%`, height: 4 }}
      ></View>
    </View>
  );
}

type Props2 = {
  style?: ViewStyle;
  value: string | number;
  title?: string;
  unit: string;
};

export function ProgressBarRounded({ value, title, style, unit }: Props2) {
  const theme = useThemeColor();
  return (
    <View style={[styles.containerRounded, style, { borderColor: theme.tint }]}>
      <View style={{ flexDirection: "row", alignItems: "baseline" }}>
        <ThemedText variant="subtitle1">{String(value)}</ThemedText>
        <ThemedText variant="body3">{unit}</ThemedText>
      </View>
      <ThemedText variant="body4" color="grayMedium">
        {title}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 8,
    borderRadius: 8,
    width: "100%",
    overflow: "hidden",
    justifyContent: "center",
  },
  containerRounded: {
    borderRadius: 60,
    width: 120,
    height: 120,
    justifyContent: "center",
    alignItems: "center",

    borderWidth: 5,
  },
});
