import ThemedText from "@/components/ThemedText";
import { useThemeColor } from "@/hooks/useThemeColor";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ParametrePage() {
  const [diametre, setDiametre] = useState("31.5");
  const [longueur, setLongueur] = useState("33.0");

  const [resPlein, setResPlein] = useState("10.0");
  const [resVide, setResVide] = useState("36.0");

  const palete = useThemeColor();

  const puitFetch = () => {
    fetch(`http://192.168.43.43/setValue?d=${diametre}&h=${longueur}`).catch(
      (r) => Alert.alert(String(r))
    );
  };
  const distanceFetch = () => {
    fetch(
      `http://192.168.43.43/setDistance?plein=${resPlein}&vide=${resVide}`
    ).catch((r) => Alert.alert(String(r)));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <ThemedText variant="subtitle1" color="green">
          Valeur du Puit
        </ThemedText>
        <ThemedText variant="body4" color="grayMedium">
          Diametre exacte du Puit
        </ThemedText>
        <TextInput
          keyboardType="number-pad"
          placeholder="Diametre en cm"
          value={diametre}
          onChangeText={setDiametre}
        />
        <ThemedText variant="body4" color="grayMedium">
          Hauteur du puit
        </ThemedText>
        <TextInput
          keyboardType="number-pad"
          placeholder="Hauteur en cm"
          value={longueur}
          onChangeText={setLongueur}
        />
        <Pressable
          onPress={puitFetch}
          style={[styles.btnConfig, { backgroundColor: palete.tint }]}
        >
          <ThemedText color="grayWhite">Enregistrer</ThemedText>
        </Pressable>
      </View>

      <View>
        <ThemedText variant="subtitle1" color="green">
          Algorithme
        </ThemedText>
        <ThemedText variant="body4" color="grayMedium">
          Distance où le pompe à eau doit s'activer
        </ThemedText>
        <TextInput
          keyboardType="number-pad"
          placeholder="Valeur en cm"
          value={resVide}
          onChangeText={setResVide}
        />
        <ThemedText variant="body4" color="grayMedium">
          Distance à remplir mesurer depuis le capteur
        </ThemedText>
        <TextInput
          keyboardType="number-pad"
          placeholder="Valeur en cm"
          value={resPlein}
          onChangeText={setResPlein}
        />
        <Pressable
          onPress={distanceFetch}
          style={[styles.btnConfig, { backgroundColor: palete.tint }]}
        >
          <ThemedText color="grayWhite">Enregistrer</ThemedText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 20,
  },
  btnConfig: {
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
});
