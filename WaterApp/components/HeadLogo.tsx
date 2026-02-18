import { Image, StyleSheet, View } from "react-native";
import ThemedText from "./ThemedText";

export default function HeadLogo() {
  return (
    <View style={styles.header}>
      <View>
        <ThemedText variant="headline" color="grayWhite">
          Water APP
        </ThemedText>
        <ThemedText color="grayLight" variant="body4">
          Projet Water pump 2.0
        </ThemedText>
      </View>
      <Image
        source={require("@/assets/images/logo.png")}
        style={styles.imgLogo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  imgLogo: {
    width: 55,
    height: 55,
  },
});
