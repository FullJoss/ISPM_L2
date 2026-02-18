import { useThemeColor } from "@/hooks/useThemeColor";
import React, { useEffect, useRef, useState } from "react";
import { Animated, PanResponder, StyleSheet } from "react-native";

type Props = {
  children: React.ReactNode;
  setVisibleBox: any;
};

export default function SwipeDownDismiss({ children, setVisibleBox }: Props) {
  const theme = useThemeColor();
  const ty = useRef(new Animated.Value(1000)).current;
  const [top, setTop] = useState(130);

  const animAppear = () => {
    setVisibleBox(true);
    Animated.timing(ty, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  useEffect(animAppear, []);

  const animHide = () => {
    Animated.timing(ty, {
      toValue: 700,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: (_evt, gestureState) =>
        Math.abs(gestureState.dy) > Math.abs(gestureState.dx),
      onMoveShouldSetPanResponder: (_evt, gestureState) =>
        Math.abs(gestureState.dy) > 5,
      onPanResponderMove: (_evt, gestureState) => {
        if (top + gestureState.dy > 50) {
          ty.setValue(gestureState.dy);
          setTop(top + gestureState.dy);
        }
      },
      onPanResponderRelease: (_evt, gestureState) => {
        if (gestureState.dy > 150 || gestureState.vy > 2.5) {
          setVisibleBox(false);
          // Imperiale descente hors de l'écran
          Animated.timing(ty, {
            toValue: 1000,
            duration: 300,
            useNativeDriver: true,
          }).start(animHide);
        } else {
          // Retour en position
          if (gestureState.dy > 0) {
            Animated.timing(ty, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }).start();
          }
        }
      },
    })
  ).current;

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.container,
        {
          backgroundColor: theme.grayWhite,
          transform: [{ translateY: ty }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
    top: 130,
    bottom: -130,
    left: 0,
    right: 0,
    zIndex: 1,
  },
});
