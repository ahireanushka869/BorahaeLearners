import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Result() {
  const { score } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Your Score: {score}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/lesson")}
      >
        <Text style={styles.buttonText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 24, marginBottom: 20 },
  button: { backgroundColor: "purple", padding: 15, borderRadius: 10 },
  buttonText: { color: "#fff" },
});
