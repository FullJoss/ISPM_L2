import { useThemeColor } from "@/hooks/useThemeColor";
import { Pressable, StyleSheet, View } from "react-native";
import ThemedText from "./ThemedText";

type Props = {
  str1: string;
  str2: string;
  handle1?: any;
  handle2?: any;
  isLeft: boolean;
};

export default function DoubleBtn({
  str1,
  handle1,
  str2,
  handle2,
  isLeft,
}: Props) {
  const theme = useThemeColor();

  return (
    <View style={styles.container}>
      <Pressable
        onPress={handle1}
        style={[
          styles.btn,
          { backgroundColor: isLeft ? theme.tint : theme.grayLight },
        ]}
      >
        <ThemedText color={isLeft ? "grayWhite" : "grayMedium"}>
          {str1}
        </ThemedText>
      </Pressable>
      <Pressable
        onPress={handle2}
        style={[
          styles.btn,
          { backgroundColor: isLeft ? theme.grayLight : theme.tint },
        ]}
      >
        <ThemedText color={isLeft ? "grayMedium" : "grayWhite"}>
          {str2}
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: "hidden",
    flexDirection: "row",
    width: "100%",
  },
  btn: {
    flex: 1 / 2,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
