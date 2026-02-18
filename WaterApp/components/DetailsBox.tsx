import { useThemeColor } from "@/hooks/useThemeColor";
import { Link } from "expo-router";
import { Alert, Pressable, StyleSheet, Switch, View } from "react-native";
import DoubleBtn from "./DoubleBtn";
import ProgressBar from "./ProgressBar";
import ThemedText from "./ThemedText";

type Props = {
  isManuel: boolean;
  puitState: boolean;
  resValue: number;
  engineRun: boolean;
  vitesse: string;
  volume: number;
  timeRun: number;
};

export default function DetailsBox({
  isManuel,
  puitState,
  resValue,
  engineRun,
  vitesse,
  volume,
  timeRun,
}: Props) {
  const palete = useThemeColor();

  const fetchtEngineOff = () => {
    fetch("http://192.168.43.43/engineoff").catch((r) => {
      Alert.alert(String(r));
    });
  };

  const fetchtEngineOn = () => {
    fetch("http://192.168.43.43/engineon").catch((r) => {
      Alert.alert(String(r));
    });
  };

  const fetchAuto = () => {
    fetch("http://192.168.43.43/auto").catch((r) => {
      Alert.alert(String(r));
    });
    // setIsManuel(false);
  };

  const fetchManual = () => {
    fetch("http://192.168.43.43/manual").catch((r) => {
      Alert.alert(String(r));
    });
    // setIsManuel(true);
  };

  return (
    <View style={styles.container}>
      <View
        style={[styles.headMiniBar, { backgroundColor: palete.grayMedium }]}
      ></View>
      <ThemedText variant="headline" color="green">
        Niveaux d'eau
      </ThemedText>
      <ThemedText variant="body4" color="grayMedium">
        Réservoir : {resValue}%
      </ThemedText>
      <ProgressBar value={resValue} />
      <View style={styles.puitContainer}>
        <ThemedText variant="body4" color="grayMedium">
          Puit : {puitState ? "Dispo" : "Vide"}
        </ThemedText>
        <Switch value={puitState} />
      </View>
      <ThemedText variant="headline" color="green">
        Mode d'utilisation
      </ThemedText>

      <View style={{ gap: 5 }}>
        <ThemedText variant="body4" color="grayMedium">
          {isManuel
            ? "Vous choisissez quand activer et désactiver le moteur"
            : "L'activation et desactivation du moteur est geré par un algorithme"}
        </ThemedText>

        <DoubleBtn
          str1="Auto"
          str2="Manuel"
          handle1={fetchAuto}
          handle2={fetchManual}
          isLeft={!isManuel}
        />
      </View>

      <View style={{ gap: 20 }}>
        <View>
          <ThemedText variant="body4" color="grayMedium">
            Temps de fonctionnement : {timeRun} mn
          </ThemedText>
          <ThemedText variant="body4" color="grayMedium">
            Vitesse de drainnage : {vitesse} L/s
          </ThemedText>
          <ThemedText variant="body4" color="grayMedium">
            Quantité restant : {volume} Litre
          </ThemedText>
        </View>

        <Link
          href={"/parametre"}
          style={[styles.btn, { backgroundColor: palete.tint }]}
          asChild
        >
          <Pressable>
            <ThemedText variant="subtitle3" color="grayWhite">
              Configurer
            </ThemedText>
          </Pressable>
        </Link>
      </View>

      <View style={styles.row}>
        <ThemedText variant="headline" color="green">
          Moteur :
        </ThemedText>

        <ThemedText
          style={{
            backgroundColor: "#fa933eff",
            paddingHorizontal: 8,

            borderRadius: 8,
            width: 100,
            textAlign: "center",
          }}
          variant="body4"
          color="grayWhite"
        >
          {engineRun ? "Activé" : "Désactivé"}
        </ThemedText>
      </View>

      {isManuel && (
        <DoubleBtn
          str1="Activer"
          str2="Désactiver"
          handle1={fetchtEngineOn}
          handle2={fetchtEngineOff}
          isLeft={engineRun}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 8,
    paddingHorizontal: 10,
  },
  headMiniBar: {
    flexDirection: "row",
    width: 100,
    borderRadius: 12,
    alignSelf: "center",
    justifyContent: "center",
    marginVertical: 8,
    height: 4,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },

  puitContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  btn: {
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
});
