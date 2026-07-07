import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Welcome() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hey... Borahae Learners...!💜</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/userinfo")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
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
  text: {
    color: "white",
    fontSize: 26,
    marginBottom: 30,
  },
  button: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: "#7B2CBF",
    fontWeight: "bold",
  },
});
