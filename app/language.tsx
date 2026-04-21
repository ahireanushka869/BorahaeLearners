import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Language() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Language</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/home")}>
        <Text style={styles.text}>Continue to home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
  button: { padding: 15, backgroundColor: "#eee", borderRadius: 12 },
  text: { color: "#5c3d2e", fontWeight: "600" },
});
