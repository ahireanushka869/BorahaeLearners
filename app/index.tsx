import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FloatingHearts from "@/components/FloatingHearts";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#240046", "#5a189a", "#9d4edd"]} style={styles.gradient}>
      <FloatingHearts />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>A dreamy purple-language journey</Text>
          <Text style={styles.title}>Hi, Borahae Learners</Text>
          <Text style={styles.subtitle}>
            Start with your details, choose your language, then move into live
            translation chat or a structured course path.
          </Text>

          <TouchableOpacity style={styles.button} onPress={() => router.push("/onboarding")}>
            <Text style={styles.buttonText}>Let&apos;s get started</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safeArea: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: 30,
    padding: 28,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    shadowColor: "#10002b",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 10,
  },
  eyebrow: {
    color: "#e0aaff",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.7,
    textTransform: "uppercase",
    marginBottom: 12,
  },
  title: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "800",
    lineHeight: 40,
    marginBottom: 14,
  },
  subtitle: {
    color: "#f1e6ff",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 28,
  },
  button: {
    backgroundColor: "#f0d3ff",
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "#4a0d67",
    fontSize: 16,
    fontWeight: "800",
  },
});
