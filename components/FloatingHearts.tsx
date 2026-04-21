import React, { useEffect, useMemo } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");
const HEART_COUNT = Array.from({ length: 14 }, (_, index) => index);

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

export default function FloatingHearts() {
  return (
    <View style={styles.container}>
      {HEART_COUNT.map((heart) => (
        <SingleHeart key={heart} />
      ))}
    </View>
  );
}

function SingleHeart() {
  const config = useMemo(
    () => ({
      startX: randomBetween(-20, width),
      startY: height + randomBetween(30, 220),
      driftX: randomBetween(-22, 22),
      duration: randomBetween(5200, 9800),
      delay: randomBetween(0, 2200),
      scale: randomBetween(0.7, 1.35),
    }),
    [],
  );

  const y = useSharedValue(config.startY);
  const x = useSharedValue(config.startX);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(config.scale);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: y.value },
      { translateX: x.value },
      { scale: scale.value },
    ],
  }));

  useEffect(() => {
    y.value = withDelay(
      config.delay,
      withRepeat(withTiming(-120, { duration: config.duration }), -1, false),
    );

    x.value = withDelay(
      config.delay,
      withRepeat(
        withSequence(
          withTiming(config.startX + config.driftX, { duration: config.duration / 2 }),
          withTiming(config.startX, { duration: config.duration / 2 }),
        ),
        -1,
        false,
      ),
    );

    opacity.value = withDelay(
      config.delay,
      withRepeat(
        withSequence(
          withTiming(0.75, { duration: 900 }),
          withTiming(0.45, { duration: Math.max(1200, config.duration - 1600) }),
          withTiming(0, { duration: 700 }),
        ),
        -1,
        false,
      ),
    );

    return () => {
      cancelAnimation(x);
      cancelAnimation(y);
      cancelAnimation(opacity);
      cancelAnimation(scale);
    };
  }, [config, opacity, scale, x, y]);

  return <Animated.Text style={[styles.heart, animatedStyle]}>{"\uD83D\uDC9C"}</Animated.Text>;
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: "none",
  },
  heart: {
    position: "absolute",
    fontSize: 28,
  },
});
