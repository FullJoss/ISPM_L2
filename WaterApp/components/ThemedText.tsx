import { Colors } from "@/constantes/colors";
import { useThemeColor } from "@/hooks/useThemeColor";
import { StyleSheet, Text, TextProps, TextStyle } from "react-native";

type Props = TextProps & {
  style?: TextStyle;
  color?: keyof (typeof Colors)["light"];
  variant?: keyof typeof styles;
};

export default function ThemedText({ style, color, variant, ...rest }: Props) {
  const theme = useThemeColor();

  return (
    <Text
      style={[
        style,
        styles[variant ?? "body3"],
        { color: theme[color ?? "tint"] },
      ]}
      {...rest}
    ></Text>
  );
}

const styles = StyleSheet.create({
  body1: {
    fontSize: 20,
  },
  body2: {
    fontSize: 18,
  },
  body3: {
    fontSize: 16,
  },
  body4: {
    fontSize: 13,
  },
  headline: {
    fontSize: 20,
    fontWeight: "bold",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
  },
  subtitle1: {
    fontSize: 22,
    fontWeight: "bold",
  },

  subtitle2: {
    fontSize: 18,
    fontWeight: "bold",
  },

  subtitle3: {
    fontSize: 14,
    fontWeight: "bold",
  },
});
