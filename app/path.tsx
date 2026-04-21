import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Path() {
  const router = useRouter();

  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const load = async () => {
      const data = await AsyncStorage.getItem("progress");
      if (data) {
        const p = JSON.parse(data);
        setXp(p.xp || 0);
        setLevel(p.level || 1);
        setStreak(p.streak || 0);
      }
    };
    load();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💜 Your Progress 💜</Text>

      <Text style={styles.text}>⭐ XP: {xp}</Text>
      <Text style={styles.text}>🏆 Level: {level}</Text>
      <Text style={styles.text}>🔥 Streak: {streak}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/lesson")}
      >
        <Text style={styles.buttonText}>Start Lesson</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7B2CBF",
    justifyContent: "center",
    alignItems: "center",
  },
  title: { color: "white", fontSize: 24, marginBottom: 20 },
  text: { color: "white", fontSize: 18, marginBottom: 10 },
  button: {
    backgroundColor: "#E0AAFF",
    padding: 15,
    borderRadius: 25,
    marginTop: 20,
  },
  buttonText: { color: "#7B2CBF", fontWeight: "bold" },
});
