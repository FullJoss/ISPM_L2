import DetailsBox from "@/components/DetailsBox";
import HeadLogo from "@/components/HeadLogo";
import { ProgressBarRounded } from "@/components/ProgressBar";
import SwipeDownDismiss from "@/components/SwipeDownDismiss";
import ThemedText from "@/components/ThemedText";
import { useThemeColor } from "@/hooks/useThemeColor";
import { useEffect, useRef, useState } from "react";
import { Animated, Image, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const theme = useThemeColor();

  const translateY = useRef(new Animated.Value(0)).current;
  const opacityBackImage = useRef(new Animated.Value(1)).current;
  const [visibleBox, setVisibleBox] = useState(false);
  const [resValue, setResValue] = useState(0);
  const [puitState, setPuitState] = useState(false);
  const [isManuel, setIsManuel] = useState(false);
  const [engineRun, setEngineRun] = useState(false);

  const [vitesse, setVitesse] = useState("0");
  const [litre, setLitre] = useState(0);

  const [timeRun, setTimeRun] = useState(0);

  const backToHome = (visible: boolean) => {
    if (visible) {
      Animated.timing(translateY, {
        toValue: 100,
        duration: 250,
        useNativeDriver: true,
      }).start();
      setVisibleBox(visible);
      Animated.timing(opacityBackImage, {
        toValue: 0.2,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
      Animated.timing(opacityBackImage, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start(() => setVisibleBox(visible));
    }
  };

  useEffect(() => {
    const cycleFetch = setInterval(() => {
      fetch("http://192.168.43.43/getValue")
        .then((data) => data.text())
        .then((data) => {
          const res = data.split(":");

          const newdist = parseFloat(res.at(2) ?? "0");

          const v = newdist - resValue;
          setVitesse(v.toFixed(2));

          setResValue(parseFloat(res.at(0) ?? "0"));
          setPuitState(res.at(1) == "1");
          setLitre(newdist);
          setIsManuel(res.at(3) == "1");
          setEngineRun(res.at(4) == "1");
          setTimeRun(parseFloat(res.at(5) ?? "0"));
        });
    }, 100);

    return () => {
      clearInterval(cycleFetch);
    };
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: "black" }]}>
      {visibleBox && (
        <SwipeDownDismiss setVisibleBox={backToHome}>
          <DetailsBox
            resValue={resValue}
            puitState={puitState}
            isManuel={isManuel}
            engineRun={engineRun}
            vitesse={vitesse}
            volume={litre}
            timeRun={timeRun}
          />
        </SwipeDownDismiss>
      )}
      <Animated.View
        style={[
          styles.imgBackContainer,
          { opacity: opacityBackImage, transform: [{ translateY }] },
        ]}
      >
        <Image
          source={require("@/assets/images/back.png")}
          style={styles.imgBackground}
        />
      </Animated.View>

      {/* Visible */}
      <HeadLogo />

      <Animated.View
        style={[styles.rowProgress, { opacity: opacityBackImage }]}
      >
        <ProgressBarRounded
          style={{ backgroundColor: theme.grayWhite }}
          value={resValue}
          title={"Réservoir"}
          unit="%"
        />
        <ProgressBarRounded
          style={{ backgroundColor: theme.grayWhite }}
          value={puitState ? "Dispo" : "Vide"}
          title="Puit"
          unit=""
        />
      </Animated.View>

      <View style={styles.footer}>
        <Pressable
          onPress={() => backToHome(true)}
          android_ripple={{
            color: theme["grayLight"],
            borderless: false,
          }}
          style={[styles.btnDetails, { backgroundColor: theme.tint }]}
        >
          <ThemedText color="grayWhite">Details</ThemedText>
        </Pressable>
        <ThemedText
          color="grayWhite"
          variant="body4"
          style={{ textAlign: "center" }}
        >
          Connecter vous au wifi WATER PUMP pour controler la pompe à eau depuis
          cette application
        </ThemedText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    padding: 15,
  },
  imgBackContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  imgBackground: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  btnDetails: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  footer: {
    gap: 12,
  },
  rowProgress: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
});
