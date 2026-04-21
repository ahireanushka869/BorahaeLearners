import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Dashboard() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💜 Dashboard 💜</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/path")}
      >
        <Text style={styles.buttonText}>Go to Learning Path</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/")}>
        <Text style={styles.buttonText}>Back to Home</Text>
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
  title: {
    fontSize: 26,
    color: "white",
    marginBottom: 20,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#E0AAFF",
    padding: 15,
    borderRadius: 25,
    margin: 10,
  },
  buttonText: {
    color: "#7B2CBF",
    fontWeight: "bold",
  },
});
